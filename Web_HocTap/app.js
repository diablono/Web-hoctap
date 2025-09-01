// /app.js
// Frontend: UI + Auth + Firestore CRUD (realtime)

import {
  auth,
  db,
  onUserChanged,
  loginWithEmail,
  signupWithEmail,
  logout,
} from "./js/firebase.js";

import {
  collection, addDoc, doc, updateDoc, deleteDoc,
  query, where, orderBy, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

// ---------- State ----------
let items = [];
let unsub = null;
let theme = loadTheme();

// ✅ NEW: chặn mở dialog khi đang xử lý auth hoặc đã đăng nhập
let authBusy = false;

// ---------- Boot ----------
window.addEventListener("DOMContentLoaded", () => {
  console.log("[KhoHocTap] app.js loaded");

  const els = collectEls();
  wireTopbar(els);
  wireAuthDialogs(els);
  wireEditor(els);
  wirePlayer(els);

  // Mobile drawer & FAB (KHÔNG ảnh hưởng desktop)
  wireMobileUX(els);

  applyTheme(theme);
  restoreLangUI();

  // Auth state -> UI + subscribe data
  onUserChanged((user) => {
    setAuthUI(els, user);

    // ✅ CLOSE HARD khi đã đăng nhập/đăng ký xong
    if (user) {
      ensureDialogClose(els.loginDialog);
      ensureDialogClose(els.signupDialog);
      if (els.loginError)  { els.loginError.hidden  = true; els.loginError.textContent  = ""; }
      if (els.signupError) { els.signupError.hidden = true; els.signupError.textContent = ""; }
    }

    if (typeof unsub === "function") { unsub(); unsub = null; }
    if (user) {
      unsub = subscribeMyItems(user.uid, els);
    } else {
      items = [];
      renderAll(els, items);
    }
  });

  // Search
  els.search?.addEventListener("input", () => applySearch(els));
  els.clearSearch?.addEventListener("click", () => {
    if (!els.search) return;
    els.search.value = "";
    applySearch(els);
  });
});

// ---------- DOM helpers ----------
function q(id){ return document.getElementById(id); }
function collectEls(){
  const els = {
    // Topbar
    search: q("search"),
    clearSearch: q("clear-search"),
    toggleTheme: q("toggle-theme"),
    addBtn: q("btn-add"),
    loginBtn: q("btn-login"),
    // Lists
    videoList: q("video-list"),
    videoEmpty: q("video-empty"),
    docList: q("doc-list"),
    docEmpty: q("doc-empty"),
    // Editor
    dialog: q("edit-dialog"),
    form: q("edit-form"),
    dialogTitle: q("dialog-title"),
    type: q("type"),
    title: q("title"),
    url: q("url"),
    tags: q("tags"),
    editingId: q("editing-id"),
    cardTpl: document.getElementById("card-template"),
    // Player
    playerDialog: q("player-dialog"),
    playerClose: q("player-close"),
    playerTitle: q("player-title"),
    videoPlayer: q("video-player"),
    // Auth dialogs
    loginDialog: q("login-dialog"),
    loginForm: q("login-form"),
    loginEmail: q("login-email"),
    loginPassword: q("login-password"),
    loginError: q("login-error"),
    loginToSignup: q("login-to-signup"),
    signupDialog: q("signup-dialog"),
    signupForm: q("signup-form"),
    signupEmail: q("signup-email"),
    signupPassword: q("signup-password"),
    signupPassword2: q("signup-password2"),
    signupError: q("signup-error"),
    signupToLogin: q("signup-to-login"),
    // Mobile-specific
    sidebar: document.querySelector(".sidebar"),
    btnOpenSidebar: q("btn-open-sidebar"),
    fab: q("fab-upload"),
  };

  Object.entries(els).forEach(([k,v])=>{
    if (!v) console.warn("[KhoHocTap] Missing element:", k);
  });
  return els;
}

// ---------- Theme ----------
function loadTheme(){ return localStorage.getItem("theme") || "dark"; }
function applyTheme(mode){
  document.documentElement.classList.toggle("light", mode === "light");
  localStorage.setItem("theme", mode);
}

// ---------- Wire topbar ----------
function wireTopbar(els){
  els.toggleTheme?.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme(theme);
  });

  els.addBtn?.addEventListener("click", () => openEditor(els));

  // ✅ GẮN HANDLER CỐ ĐỊNH CHO NÚT ĐĂNG NHẬP/ĐĂNG XUẤT
  els.loginBtn?.addEventListener("click", async () => {
    try {
      if (auth.currentUser) {
        await logout();
        // ✅ đảm bảo đóng mọi dialog nếu còn mở
        ensureDialogClose(els.loginDialog);
        ensureDialogClose(els.signupDialog);
      } else {
        openLogin(els);
      }
    } catch (e) {
      console.error("loginBtn click error:", e);
    }
  });
}

// ---------- Auth UI & dialogs ----------
function setAuthUI(els, user){
  if (!els.loginBtn) return;
  // Chỉ cập nhật nhãn/ trạng thái; KHÔNG đè onclick (đã gắn cố định ở wireTopbar)
  if (user) {
    els.loginBtn.textContent = user.email || "Đăng xuất";
    els.loginBtn.dataset.state = "logged-in";
  } else {
    els.loginBtn.textContent = "Đăng nhập";
    els.loginBtn.dataset.state = "logged-out";
  }
}

function ensureDialogOpen(dlg){
  if (!dlg) return;
  if (typeof dlg.showModal === "function") dlg.showModal();
  else {
    // Fallback nếu trình duyệt không hỗ trợ <dialog>
    dlg.setAttribute("open", "");
    dlg.style.display = "block";
  }
}
function ensureDialogClose(dlg){
  if (!dlg) return;
  try {
    if (typeof dlg.close === "function") dlg.close();
    else {
      dlg.removeAttribute("open");
      dlg.style.display = "none";
    }
  } catch {}
}

function wireAuthDialogs(els){
  // Chuyển Login -> Signup
  els.loginToSignup?.addEventListener("click", (e) => {
    e.preventDefault();
    // ✅ Guard: đã đăng nhập hoặc đang bận -> không chuyển
    if (auth.currentUser || authBusy) return;
    ensureDialogClose(els.loginDialog);
    openSignup(els);
  });

  // Chuyển Signup -> Login
  els.signupToLogin?.addEventListener("click", (e) => {
    e.preventDefault();
    // ✅ Guard
    if (auth.currentUser || authBusy) return;
    ensureDialogClose(els.signupDialog);
    openLogin(els);
  });

  // Submit Login
  els.loginForm?.addEventListener("submit", async (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    if (authBusy) return;      // ✅ Guard
    authBusy = true;           // ✅ Mark busy

    const email = els.loginEmail?.value.trim() || "";
    const pwd   = els.loginPassword?.value || "";
    try {
      await loginWithEmail(email, pwd);
      ensureDialogClose(els.loginDialog);
      if (els.loginError) { els.loginError.hidden = true; els.loginError.textContent = ""; }
    } catch (err) {
      if (els.loginError) {
        els.loginError.textContent = err?.message || "Không đăng nhập được.";
        els.loginError.hidden = false;
      }
      console.error("login error:", err);
    } finally {
      // Nới lỏng sau 1 tick để tránh double-open trên mobile
      setTimeout(()=> { authBusy = false; }, 0);
    }
  });

  // Submit Signup
  els.signupForm?.addEventListener("submit", async (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    if (authBusy) return;      // ✅ Guard
    authBusy = true;           // ✅ Mark busy

    const email = els.signupEmail?.value.trim() || "";
    const p1 = els.signupPassword?.value || "";
    const p2 = els.signupPassword2?.value || "";
    if (p1 !== p2) {
      if (els.signupError) { els.signupError.textContent = "Mật khẩu nhập lại không khớp."; els.signupError.hidden = false; }
      authBusy = false;
      return;
    }
    try {
      await signupWithEmail(email, p1);
      ensureDialogClose(els.signupDialog);
      if (els.signupError) { els.signupError.hidden = true; els.signupError.textContent = ""; }
    } catch (err) {
      if (els.signupError) {
        els.signupError.textContent = err?.message || "Không tạo được tài khoản.";
        els.signupError.hidden = false;
      }
      console.error("signup error:", err);
    } finally {
      setTimeout(()=> { authBusy = false; }, 0);
    }
  });
}

function openLogin(els){
  // ✅ Guard: không mở nếu đã đăng nhập hoặc đang bận
  if (auth.currentUser || authBusy) return;

  if (!els.loginDialog) return;
  if (els.loginError) { els.loginError.hidden = true; els.loginError.textContent = ""; }
  els.loginEmail && (els.loginEmail.value = "");
  els.loginPassword && (els.loginPassword.value = "");
  ensureDialogOpen(els.loginDialog);
  // focus trường đầu tiên
  setTimeout(()=> els.loginEmail?.focus(), 0);
}
function openSignup(els){
  // ✅ Guard: không mở nếu đã đăng nhập hoặc đang bận
  if (auth.currentUser || authBusy) return;

  if (!els.signupDialog) return;
  if (els.signupError) { els.signupError.hidden = true; els.signupError.textContent = ""; }
  els.signupEmail && (els.signupEmail.value = "");
  els.signupPassword && (els.signupPassword.value = "");
  els.signupPassword2 && (els.signupPassword2.value = "");
  ensureDialogOpen(els.signupDialog);
  setTimeout(()=> els.signupEmail?.focus(), 0);
}

// ---------- Editor ----------
function wireEditor(els){
  els.form?.addEventListener("submit", async (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    const payload = {
      id:   els.editingId.value || undefined,
      type: els.type.value,
      title: (els.title.value || "").trim(),
      url:   (els.url.value || "").trim(),
      tags:  parseTags(els.tags.value),
    };
    if (!payload.title || !payload.url) return;
    await upsertItem(payload);
    ensureDialogClose(els.dialog);
  });
}

function openEditor(els, item){
  if (item) {
    els.dialogTitle.textContent = "Sửa mục";
    els.editingId.value = item.id;
    els.type.value = item.type;
    els.title.value = item.title || "";
    els.url.value = item.url || "";
    els.tags.value = (item.tags || []).join(" ");
  } else {
    els.dialogTitle.textContent = "Thêm mục";
    els.editingId.value = "";
    els.type.value = "video";
    els.title.value = "";
    els.url.value = "";
    els.tags.value = "";
  }
  ensureDialogOpen(els.dialog);
  // focus ô tiêu đề khi mở trên mobile để gõ nhanh
  setTimeout(()=> els.title?.focus(), 0);
}

// ---------- Player ----------
function wirePlayer(els){
  els.playerClose?.addEventListener("click", () => closePlayer(els));
  els.playerDialog?.addEventListener("close", () => closePlayer(els));
}
function openPlayer(els, item){
  els.playerTitle.textContent = item.title || "Xem";
  const isYT = /youtu\.be|youtube\.com/i.test(item.url || "");
  if (isYT) { window.open(item.url, "_blank", "noopener"); return; }
  els.videoPlayer.src = item.url || "";
  ensureDialogOpen(els.playerDialog);
}
function closePlayer(els){
  try { els.videoPlayer.pause?.(); } catch {}
  els.videoPlayer.removeAttribute("src");
  ensureDialogClose(els.playerDialog);
}

// ---------- Render ----------
function renderAll(els, data){
  const videos = data.filter(i => i.type === "video");
  const docs = data.filter(i => i.type === "doc");
  renderList(els, els.videoList, els.videoEmpty, videos, true);
  renderList(els, els.docList, els.docEmpty, docs, false);
}
function renderList(els, container, emptyEl, arr, isVideo){
  if (!container || !emptyEl) return;
  container.innerHTML = "";
  emptyEl.hidden = arr.length !== 0;

  const tpl = els.cardTpl?.content?.firstElementChild;
  if (!tpl) return;

  arr.forEach(item => {
    const node = tpl.cloneNode(true);
    node.querySelector("[data-type]").textContent = isVideo ? "VIDEO" : "TÀI LIỆU";
    node.querySelector("[data-title]").textContent = item.title || "(Không có tiêu đề)";
    node.querySelector("[data-date]").textContent = fmtDate(item.updatedAt || item.createdAt);
    node.querySelector("[data-tags]").innerHTML = (item.tags || []).map(tag => `<code>${tag}</code>`).join(" ");

    const openA = node.querySelector("[data-open]");
    const playBtn = node.querySelector("[data-play]");
    const editBtn = node.querySelector("[data-edit]");
    const delBtn = node.querySelector("[data-delete]");

    if (openA) openA.href = item.url || "#";
    if (isVideo && playBtn) {
      playBtn.hidden = false;
      playBtn.addEventListener("click", () => openPlayer(els, item));
    }
    editBtn?.addEventListener("click", () => openEditor(els, item));
    delBtn?.addEventListener("click", async () => {
      if (!confirm("Xoá mục này?")) return;
      await deleteItem(item.id);
    });

    container.appendChild(node);
  });
}

// ---------- Search ----------
function applySearch(els){
  const q = els.search?.value?.trim() || "";
  const filtered = items.filter(i => matchQuery(i, q));
  const videos = filtered.filter(i => i.type === "video");
  const docs   = filtered.filter(i => i.type === "doc");
  renderList(els, els.videoList, els.videoEmpty, videos, true);
  renderList(els, els.docList, els.docEmpty, docs, false);
}
function parseTags(s){
  return (s || "")
    .split(/\s+/).map(t => t.trim()).filter(Boolean)
    .map(t => (t.startsWith("#") ? t.toLowerCase() : `#${t.toLowerCase()}`));
}
function matchQuery(item, q){
  if (!q) return true;
  const hay = `${item.title || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
  return hay.includes(q.toLowerCase());
}
function fmtDate(ts){
  try {
    if (!ts) return "";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString("vi-VN", { year: "numeric", month: "short", day: "2-digit" });
  } catch { return ""; }
}

// ---------- Firestore ----------
const COL = "items";

function subscribeMyItems(uid, els){
  const qy = query(
    collection(db, COL),
    where("ownerId", "==", uid),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(qy, (snap) => {
    items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (els.search?.value?.trim()) applySearch(els);
    else renderAll(els, items);
  }, (err)=> console.error("onSnapshot error:", err));
}
async function addItem({ type, title, url, tags }){
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Bạn cần đăng nhập.");
  await addDoc(collection(db, COL), {
    ownerId: uid,
    type, title, url, tags: tags || [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
async function updateItem(id, { type, title, url, tags }){
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Bạn cần đăng nhập.");
  await updateDoc(doc(db, COL, id), {
    type, title, url, tags: tags || [],
    updatedAt: serverTimestamp(),
  });
}
async function deleteItem(id){
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Bạn cần đăng nhập.");
  await deleteDoc(doc(db, COL, id));
}
async function upsertItem(payload){
  if (payload.id) {
    await updateItem(payload.id, {
      type: payload.type,
      title: payload.title,
      url: payload.url,
      tags: payload.tags
    });
  } else {
    await addItem({
      type: payload.type,
      title: payload.title,
      url: payload.url,
      tags: payload.tags
    });
  }
}

// ---------- Lang UI ----------
function restoreLangUI(){
  const savedLang = localStorage.getItem("preferredLang");
  if (savedLang) {
    document.getElementById("lang-group")?.setAttribute("open", "");
    const active = document.querySelector(`.submenu a[data-lang="${savedLang}"]`);
    active?.classList.add("active");
  }
  document.querySelectorAll(".submenu a").forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".submenu a").forEach(x => x.classList.remove("active"));
      a.classList.add("active");
      localStorage.setItem("preferredLang", a.dataset.lang);
    });
  });
}

// ---------- Mobile UX (drawer + FAB) ----------
function wireMobileUX(els){
  // Mở drawer
  els.btnOpenSidebar?.addEventListener("click", (e) => {
    e.stopPropagation();
    els.sidebar?.classList.add("open");
  });

  // Không đóng khi click bên trong sidebar
  els.sidebar?.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Click ra ngoài để đóng
  document.addEventListener("click", () => {
    if (els.sidebar?.classList.contains("open")) els.sidebar.classList.remove("open");
  });

  // ESC để đóng
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.sidebar?.classList.contains("open")) {
      els.sidebar.classList.remove("open");
    }
  });

  // FAB: mở dialog Thêm mục (thân thiện mobile)
  els.fab?.addEventListener("click", (e) => {
    e.preventDefault();
    openEditor(els);
  });
}
