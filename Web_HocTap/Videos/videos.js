/* Videos – IndexedDB + Upload/Link + Search + Delete-Mode (.show-delete)
   + Thumbnails + Theater Docked (autoplay YouTube, Title + Notes, Recommendations)
*/
(function () {
  function toggleNoScroll(lock){
    document.documentElement.classList.toggle('no-scroll', !!lock);
    document.body.classList.toggle('no-scroll', !!lock);
  }

  "use strict";
  const $ = (s) => document.querySelector(s);

  /* =========================
   * THEME
   * ========================= */
  (function restoreTheme() {
    const saved = localStorage.getItem("theme") || "dark";
    if (saved === "light") document.documentElement.classList.add("light");
  })();
  $("#toggle-theme")?.addEventListener("click", () => {
    const toLight = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", toLight);
    localStorage.setItem("theme", toLight ? "light" : "dark");
    setTopbarHeightVar(); // cập nhật lại khi topbar có thể đổi chiều cao
  });

  // đo chiều cao topbar -> biến CSS để dialog né topbar
  function setTopbarHeightVar(){
    const tb = document.querySelector('.topbar');
    const h = tb ? tb.offsetHeight : 56;
    document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }
  setTopbarHeightVar();
  window.addEventListener('resize', setTopbarHeightVar);

  /* =========================
   * AUTH (đơn giản)
   * ========================= */
  const loginBtn = $("#btn-login");
  const loginDialog = $("#login-dialog");
  const signupDialog = $("#signup-dialog");
  const loginError = $("#login-error");
  const signupError = $("#signup-error");
  const AUTH_KEY = "studyLibrary.auth";
  const USERS_KEY = "studyLibrary.users";

  function emailShort(e) {
    if (!e) return "";
    const [n, d] = e.split("@");
    return n && n.length > 12 ? `${n.slice(0, 12)}…${d ? "@" + d : ""}` : e;
  }
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); }
    catch { return {}; }
  }
  function setUsers(m) { localStorage.setItem(USERS_KEY, JSON.stringify(m)); }
  async function hashPassword(p) {
    const enc = new TextEncoder().encode(p);
    const buf = await crypto.subtle.digest("SHA-256", enc);
    const b = new Uint8Array(buf);
    let s = ""; for (const x of b) s += String.fromCharCode(x);
    return btoa(s);
  }
  function loadAuth() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); }
    catch { return null; }
  }
  function saveAuth(a) {
    a ? localStorage.setItem(AUTH_KEY, JSON.stringify(a))
      : localStorage.removeItem(AUTH_KEY);
  }
  function nowISO() { return new Date().toISOString(); }
  function updateAuthUI() {
    const auth = loadAuth();
    if (auth?.email) {
      loginBtn.textContent = `Đăng xuất (${emailShort(auth.email)})`;
      loginBtn.dataset.state = "in";
    } else {
      loginBtn.textContent = "Đăng nhập";
      loginBtn.dataset.state = "out";
    }
  }
  updateAuthUI();

  loginBtn?.addEventListener("click", () => {
    if (loginBtn.dataset.state === "in") {
      if (confirm("Đăng xuất?")) { saveAuth(null); updateAuthUI(); }
    } else {
      loginError.hidden = true; loginError.textContent = "";
      loginDialog?.showModal();
    }
  });
  $("#login-to-signup")?.addEventListener("click", (e) => {
    e.preventDefault(); loginDialog?.close(); signupDialog?.showModal();
  });
  $("#signup-to-login")?.addEventListener("click", (e) => {
    e.preventDefault(); signupDialog?.close(); loginDialog?.showModal();
  });
  $("#login-form")?.addEventListener("submit", async (e) => {
    if (e.submitter?.value === "cancel") return;
    e.preventDefault();
    const email = $("#login-email").value.trim();
    const pwd = $("#login-password").value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      loginError.textContent = "Email không hợp lệ."; loginError.hidden = false; return;
    }
    if (pwd.length < 6) {
      loginError.textContent = "Mật khẩu tối thiểu 6 ký tự."; loginError.hidden = false; return;
    }
    const users = getUsers(); const rec = users[email.toLowerCase()];
    if (!rec || (await hashPassword(pwd)) !== rec.passHash) {
      loginError.textContent = "Sai email hoặc mật khẩu."; loginError.hidden = false; return;
    }
    saveAuth({ email, loginAt: nowISO() }); loginDialog.close(); updateAuthUI();
  });
  $("#signup-form")?.addEventListener("submit", async (e) => {
    if (e.submitter?.value === "cancel") return;
    e.preventDefault();
    const email = $("#signup-email").value.trim();
    const p1 = $("#signup-password").value;
    const p2 = $("#signup-password2").value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      signupError.textContent = "Email không hợp lệ."; signupError.hidden = false; return;
    }
    if (p1.length < 6) {
      signupError.textContent = "Mật khẩu tối thiểu 6 ký tự."; signupError.hidden = false; return;
    }
    if (p1 !== p2) {
      signupError.textContent = "Hai mật khẩu không trùng."; signupError.hidden = false; return;
    }
    const users = getUsers(); const key = email.toLowerCase();
    if (users[key]) { signupError.textContent = "Email đã tồn tại."; signupError.hidden = false; return; }
    users[key] = { email, passHash: await hashPassword(p1), createdAt: nowISO() };
    setUsers(users); saveAuth({ email, loginAt: nowISO() });
    signupDialog.close(); updateAuthUI();
  });

  $("#btn-star")?.addEventListener("click", () => alert("⭐ Yêu thích! (demo)"));

  /* =========================
   * IndexedDB
   * ========================= */
  const DB_NAME = "videosDB.v1";
  const ST_VIDEOS = "videos";
  let db;

  function openDB() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(ST_VIDEOS)) {
          const s = db.createObjectStore(ST_VIDEOS, { keyPath: "id" });
          s.createIndex("createdAt", "createdAt");
          s.createIndex("title", "title");
          // thumb & note nằm ngay trong object
        }
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  const tx = (names, mode = "readonly") => db.transaction(names, mode);
  const pify = (req) => new Promise((res, rej) => {
    req.onsuccess = () => res(req.result); req.onerror = () => rej(req.error);
  });
  const done = (t) => new Promise((res, rej) => {
    t.oncomplete = res; t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
  });
  const uid = () => Math.random().toString(36).slice(2, 10);

  /* =========================
   * DOM refs
   * ========================= */
  const nodes = {
    grid: $("#vid-grid"),
    empty: $("#vid-empty"),
    count: $("#vid-count"),
    drop: $("#vid-dropzone"),
    fileInput: $("#vid-file-input"),
    openAdd: $("#vid-open-add"),
    cardTpl: $("#vid-card-template"),
    toggleDelete: $("#btn-toggle-delete"),

    search: $("#vid-search"),
    clearSearch: $("#vid-clear-search"),

    editDialog: $("#vid-edit-dialog"),
    editForm: $("#vid-edit-form"),
    dialogTitle: $("#vid-dialog-title"),
    title: $("#vid-title"),
    url: $("#vid-url"),
    tags: $("#vid-tags"),
    editingId: $("#vid-editing-id"),

    // theater
    theaterDialog: $('#vid-theater-dialog'),
    theaterPlayer: $('#theater-player'),
    theaterList:   $('#theater-list'),
    theaterTitle:  $('#theater-title'),
    theaterNote:   $('#theater-note'),
    noteStatus:    $('#note-status'),
  };

  /* =========================
   * State & helpers
   * ========================= */
  let deleteMode = false;
  let noteTimer = null;
  let currentObjectURL = null; // revoke khi đổi video
  let currentVideo = null;

  function parseTags(s) {
    return (s || "")
      .split(/\s+/).map((t) => t.trim()).filter(Boolean)
      .map((t) => (t.startsWith("#") ? t : "#" + t));
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("vi-VN", { year: "numeric", month: "short", day: "2-digit" });
  }

  // URL helpers
  function isYouTube(u){ return /(youtube\.com|youtu\.be|m\.youtube\.com)/i.test(u||''); }
  function youTubeId(u){
    try{
      const url = new URL(u);
      if (url.hostname.includes('youtu.be')) return url.pathname.slice(1);
      const shorts = url.pathname.match(/\/shorts\/([^/?#]+)/);
      if (shorts) return shorts[1];
      if (url.searchParams.get('v')) return url.searchParams.get('v');
      const embed = url.pathname.match(/\/embed\/([^/?#]+)/);
      if (embed) return embed[1];
    }catch{}
    return null;
  }
  function ytEmbed(u, { autoplay = true, mute = true } = {}) {
    const id = youTubeId(u);
    if (!id) return null;
    const qs = new URLSearchParams({
      autoplay: autoplay ? 1 : 0,
      mute: mute ? 1 : 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1
    });
    return `https://www.youtube.com/embed/${id}?${qs.toString()}`;
  }
  function isVimeo(u){ return /vimeo\.com/i.test(u||''); }
  function vimeoEmbed(u){
    try{ const url = new URL(u); const m = url.pathname.match(/\/(\d+)/); return m ? `https://player.vimeo.com/video/${m[1]}` : null; }
    catch{ return null; }
  }

  function normalizeDirectVideoURL(u){
    if (!u) return u;
    try{
      const url = new URL(u);
      if (url.hostname.includes('drive.google.com')){
        const m = url.pathname.match(/\/file\/d\/([^/]+)\//);
        if (m) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
      }
    }catch{}
    return u;
  }

  function youTubeThumb(u) {
    const id = youTubeId(u);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }

  async function grabFrameFromBlob(blob, atSec = 1) {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;
      video.src = URL.createObjectURL(blob);
      const cleanup = () => URL.revokeObjectURL(video.src);

      video.addEventListener("loadeddata", () => {
        const to = Math.min(atSec, video.duration || atSec);
        const onSeeked = () => {
          try {
            const canvas = document.createElement("canvas");
            const w = video.videoWidth || 640;
            const h = video.videoHeight || 360;
            const maxW = 640;
            const scale = Math.min(1, maxW / w);
            canvas.width = Math.floor(w * scale);
            canvas.height = Math.floor(h * scale);
            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const dataURL = canvas.toDataURL("image/jpeg", 0.8);
            cleanup(); resolve(dataURL);
          } catch (err) { cleanup(); reject(err); }
        };
        video.currentTime = to || 0;
        video.addEventListener("seeked", onSeeked, { once: true });
      }, { once: true });

      video.addEventListener("error", () => { cleanup(); reject(new Error("load video error")); }, { once: true });
    });
  }

  async function saveThumb(id, thumb) {
    const t = tx([ST_VIDEOS], "readwrite");
    const s = t.objectStore(ST_VIDEOS);
    const cur = await pify(s.get(id));
    if (!cur) return;
    cur.thumb = thumb;
    cur.updatedAt = nowISO();
    s.put(cur);
    await done(t);
  }
  async function ensureThumb(v) {
    if (v.thumb) return v.thumb;

    if (v.type === "file" && v.blob) {
      try {
        const dataURL = await grabFrameFromBlob(v.blob, 1);
        await saveThumb(v.id, dataURL);
        return dataURL;
      } catch { return null; }
    }
    if (v.type === "url" && v.url) {
      if (isYouTube(v.url)) {
        const img = youTubeThumb(v.url);
        if (img) { await saveThumb(v.id, img); return img; }
      }
    }
    return null;
  }

  /* =========================
   * CRUD
   * ========================= */
  async function getById(id) {
    const t = tx([ST_VIDEOS]);
    return await pify(t.objectStore(ST_VIDEOS).get(id));
  }
  async function listAll() {
    const t = tx([ST_VIDEOS]);
    const s = t.objectStore(ST_VIDEOS);
    const arr = await pify(s.getAll());
    return arr.sort((a, b) =>
      (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt)
    );
  }
  async function addFiles(fileList) {
    const t = tx([ST_VIDEOS], "readwrite");
    const s = t.objectStore(ST_VIDEOS);
    const ids = [];
    for (const f of fileList) {
      const rec = {
        id: uid(),
        title: f.name.replace(/\.(mp4|webm)$/i, ""),
        type: "file",
        tags: [],
        createdAt: nowISO(),
        updatedAt: nowISO(),
        size: f.size,
        mime: f.type || "video/mp4",
        blob: f,
        thumb: null,
        note: ""
      };
      s.put(rec); ids.push(rec.id);
    }
    await done(t);

    // tạo thumbnail async
    for (const id of ids) {
      const v = await getById(id);
      if (v?.blob) {
        try { const dataURL = await grabFrameFromBlob(v.blob, 1); await saveThumb(v.id, dataURL); }
        catch {}
      }
    }
    await render();
  }
  async function upsertLink(payload) {
    const t = tx([ST_VIDEOS], "readwrite");
    const s = t.objectStore(ST_VIDEOS);
    let id;
    if (payload.id) {
      const cur = await pify(s.get(payload.id));
      const next = { ...cur, ...payload, updatedAt: nowISO(), type: "url" };
      s.put(next); id = payload.id;
    } else {
      id = uid();
      s.put({
        ...payload,
        id, createdAt: nowISO(), updatedAt: nowISO(),
        type: "url", thumb: null, note: ""
      });
    }
    await done(t);

    // nếu YouTube -> lưu thumb nhanh
    const v = await getById(id);
    if (v?.url && isYouTube(v.url)) {
      const img = youTubeThumb(v.url);
      if (img) await saveThumb(id, img);
    }
    await render();
  }
  async function deleteVideo(id) {
    if (!confirm("Xoá video này?")) return;
    const t = tx([ST_VIDEOS], "readwrite");
    t.objectStore(ST_VIDEOS).delete(id);
    await done(t);
    await render();
  }
  async function saveNote(id, noteText){
    const t = tx([ST_VIDEOS], 'readwrite');
    const s = t.objectStore(ST_VIDEOS);
    const cur = await pify(s.get(id));
    if (!cur) return;
    cur.note = noteText || '';
    cur.updatedAt = nowISO();
    s.put(cur);
    await done(t);
  }

  /* =========================
   * RENDER GRID
   * ========================= */
  async function render() {
    const all = await listAll();
    const q = (nodes.search?.value || "").trim().toLowerCase();
    const filtered = !q ? all : all.filter((v) => {
      const hay = `${v.title} ${(v.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    nodes.grid.innerHTML = "";
    nodes.empty.hidden = filtered.length > 0;
    nodes.count.textContent = `${filtered.length} video`;

    for (const v of filtered) {
      const thumbUrl = await ensureThumb(v).catch(() => null);

      const card = nodes.cardTpl.content.firstElementChild.cloneNode(true);
      card.dataset.id = v.id;
      card.__video = v;

      card.querySelector("[data-title]").textContent = v.title;
      const meta = card.querySelector("[data-meta]");
      const tagsText = (v.tags || []).join(" ");
      meta.textContent = `${fmtDate(v.updatedAt || v.createdAt)}${tagsText ? " • " + tagsText : ""}`;

      const thumbBox = card.querySelector(".vid-thumb");
      if (thumbUrl) { thumbBox.style.backgroundImage = `url("${thumbUrl}")`; }
      else { thumbBox.style.backgroundImage = ""; }

      // delete-mode hiển thị nút
      card.classList.toggle("show-delete", deleteMode);

      // dragstart (tuỳ dùng để reorder)
      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "video", id: v.id }));
      });

      nodes.grid.appendChild(card);
    }
  }

  /* =========================
   * EVENT DELEGATION (Delete + Play)
   * ========================= */
  nodes.grid?.addEventListener("click", async (e) => {
    // XÓA
    const del = e.target.closest("[data-delete], .btn-del");
    if (del) {
      e.preventDefault(); e.stopPropagation();
      const card = del.closest("[data-id]");
      const id = card?.dataset.id;
      if (id) deleteVideo(id);
      return;
    }

    // PLAY -> mở theater
    const play = e.target.closest("[data-play]");
    if (play) {
      e.preventDefault(); e.stopPropagation();
      const card = play.closest("[data-id]");
      const v = card?.__video;
      if (v) openTheater(v);
      return;
    }
  });

  /* =========================
   * TOGGLE DELETE MODE
   * ========================= */
  nodes.toggleDelete?.addEventListener("click", () => {
    deleteMode = !deleteMode;
    nodes.toggleDelete.classList.toggle("active", deleteMode);
    document.querySelectorAll("#vid-grid .vid-card")
      .forEach((card) => card.classList.toggle("show-delete", deleteMode));
  });

  /* =========================
   * ADD LINK DIALOG
   * ========================= */
  nodes.openAdd?.addEventListener("click", () => {
    nodes.editingId.value = "";
    nodes.dialogTitle.textContent = "Thêm video";
    nodes.title.value = "";
    nodes.url.value = "";
    nodes.tags.value = "";
    nodes.editDialog?.showModal();
  });
  nodes.editForm?.addEventListener("submit", async (e) => {
    if (e.submitter?.value === "cancel") return;
    e.preventDefault();
    const id = nodes.editingId.value || undefined;
    const title = nodes.title.value.trim();
    const url = nodes.url.value.trim();
    const tags = parseTags(nodes.tags.value);
    if (!title) return;
    if (!url) { alert("Hãy nhập liên kết video hoặc dùng nút Tải lên."); return; }
    await upsertLink({ id, title, url, tags, type: "url" });
    nodes.editDialog?.close();
  });

  /* =========================
   * UPLOAD & DRAGDROP
   * ========================= */
  nodes.fileInput?.addEventListener("change", async (e) => {
    const fs = e.target.files;
    if (fs?.length) await addFiles(fs);
    e.target.value = "";
  });
  ["dragenter", "dragover"].forEach((evt) => {
    nodes.drop?.addEventListener(evt, (e) => { e.preventDefault(); nodes.drop.classList.add("dragover"); });
  });
  ["dragleave", "drop"].forEach((evt) => {
    nodes.drop?.addEventListener(evt, (e) => { if (evt !== "drop") nodes.drop.classList.remove("dragover"); });
  });
  nodes.drop?.addEventListener("drop", async (e) => {
    e.preventDefault(); nodes.drop.classList.remove("dragover");
    if (e.dataTransfer?.files?.length) { await addFiles(e.dataTransfer.files); return; }
    const text = e.dataTransfer.getData("text/plain");
    if (text && /^https?:\/\//i.test(text)) {
      nodes.editingId.value = "";
      nodes.dialogTitle.textContent = "Thêm video";
      nodes.title.value = text;
      nodes.url.value = text;
      nodes.tags.value = "";
      nodes.editDialog?.showModal();
    }
  });

  /* =========================
   * SEARCH
   * ========================= */
  function applySearch() { render(); }
  nodes.search?.addEventListener("input", applySearch);
  nodes.clearSearch?.addEventListener("click", () => { nodes.search.value = ""; applySearch(); });

  /* =========================
   * THEATER (docked)
   * ========================= */
  function clearTheaterPlayer(){
    // revoke objectURL cũ (nếu có)
    if (currentObjectURL){
      try { URL.revokeObjectURL(currentObjectURL); } catch {}
      currentObjectURL = null;
    }
    nodes.theaterPlayer.innerHTML = '';
  }

  async function buildRecommendations(video){
    // Lấy tất cả, loại trừ current, chấm điểm đơn giản theo số cuối/tên
    const all = await listAll();
    const others = all.filter(v => v.id !== video.id);

    const baseTokens = tokenize(video.title);
    const baseNum = extractNumberTrail(video.title);

    const scored = [];
    for (const v of others){
      const tks = tokenize(v.title);
      const num = extractNumberTrail(v.title);
      let score = jaccard(baseTokens, tks);
      if (baseNum != null && num != null){
        const diff = Math.abs(baseNum - num);
        score += Math.max(0, 1 - Math.min(diff, 5) / 5); // gần số → điểm cao
      }
      const thumb = await ensureThumb(v).catch(()=>null);
      scored.push({ v, s: score, t: tks, thumb });
    }
    scored.sort((a,b)=> b.s - a.s || (b.v.updatedAt||b.v.createdAt).localeCompare(a.v.updatedAt||a.v.createdAt));
    return scored.slice(0, 30); // tối đa 30 gợi ý
  }

  function tokenize(title){
    return (title||'').toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu,' ').split(/\s+/).filter(Boolean);
  }
  function jaccard(a,b){
    const A = new Set(a), B = new Set(b);
    const inter = [...A].filter(x=>B.has(x)).length;
    const uni = new Set([...A, ...B]).size || 1;
    return inter/uni;
  }
  function extractNumberTrail(title){
    const m = (title||'').match(/(\d+)\s*$/);
    return m ? parseInt(m[1],10) : null;
  }

  async function loadIntoTheater(video){
    currentVideo = video;
    clearTheaterPlayer();

    // --- Player ---
    if (video.type === 'file' && video.blob){
      const url = URL.createObjectURL(video.blob);
      currentObjectURL = url;
      const el = document.createElement('video');
      el.controls = true; el.playsInline = true; el.src = url;
      nodes.theaterPlayer.appendChild(el);
      el.play().catch(()=>{});
    } else if (video.type === 'url' && video.url){
      const u = video.url.trim();
      if (isYouTube(u)){
        const src = ytEmbed(u, { autoplay: true, mute: true });
        if (src){
          const el = document.createElement('iframe');
          el.src = src; el.allowFullscreen = true;
          el.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
          el.referrerPolicy = 'origin-when-cross-origin';
          nodes.theaterPlayer.appendChild(el);
        }
      } else if (isVimeo(u)){
        const src = vimeoEmbed(u);
        if (src){
          const el = document.createElement('iframe');
          el.src = src; el.allowFullscreen = true;
          el.setAttribute('allow','autoplay; fullscreen; picture-in-picture');
          el.referrerPolicy = 'origin-when-cross-origin';
          nodes.theaterPlayer.appendChild(el);
        }
      } else {
        const direct = normalizeDirectVideoURL(u);
        const el = document.createElement('video');
        el.controls = true; el.playsInline = true; el.preload = 'metadata'; el.src = direct;
        nodes.theaterPlayer.appendChild(el);
      }
    } else {
      const p = document.createElement('p');
      p.textContent = 'Không thể phát video này.'; p.style.color = 'var(--muted)';
      nodes.theaterPlayer.appendChild(p);
    }

    // --- Tiêu đề & Ghi chú ---
    nodes.theaterTitle.textContent = video.title || 'Video';
    nodes.theaterNote.value = video.note || '';
    nodes.noteStatus.textContent = '';
    nodes.theaterNote.oninput = ()=>{
      nodes.noteStatus.textContent = 'Đang lưu…';
      clearTimeout(noteTimer);
      const text = nodes.theaterNote.value;
      const vid = currentVideo?.id;
      noteTimer = setTimeout(async ()=>{
        if (!vid) return;
        await saveNote(vid, text);
        if (currentVideo && currentVideo.id === vid){
          nodes.noteStatus.textContent = 'Đã lưu';
        }
      }, 400);
    };

    // --- Danh sách gợi ý ---
    const recs = await buildRecommendations(video);
    nodes.theaterList.innerHTML = '';
    for (const { v, thumb } of recs){
      const item = document.createElement('div');
      item.className = 'theater-item';
      item.dataset.id = v.id;
      if (v.id === video.id) item.classList.add('active');

      const th = document.createElement('div');
      th.className = 'theater-thumb';
      if (thumb) th.style.backgroundImage = `url("${thumb}")`;

      const meta = document.createElement('div'); meta.className = 'theater-meta';
      const title = document.createElement('p'); title.className = 'theater-title'; title.textContent = v.title;
      const sub = document.createElement('div'); sub.className = 'theater-sub';
      const num = extractNumberTrail(v.title);
      sub.textContent = `${fmtDate(v.updatedAt||v.createdAt)}${num!=null ? ` • #${num}`:''}`;

      meta.appendChild(title); meta.appendChild(sub);
      item.appendChild(th); item.appendChild(meta);
      nodes.theaterList.appendChild(item);
    }
  }

  async function openTheater(video){
    await loadIntoTheater(video);
    nodes.theaterDialog.showModal();
  }

  nodes.theaterDialog.addEventListener('close', () => { clearTheaterPlayer(); });
  nodes.theaterDialog.addEventListener('cancel', () => { clearTheaterPlayer(); });

  // click gợi ý -> phát video đó
  nodes.theaterList.addEventListener('click', async (e)=>{
    const item = e.target.closest('.theater-item');
    if (!item) return;
    const id = item.dataset.id;
    const v = await getById(id);
    if (v){
      await loadIntoTheater(v);
    }
  });

  /* =========================
   * BOOT
   * ========================= */
  openDB()
    .then(async (d) => { db = d; await render(); })
    .catch((err) => {
      console.error("IndexedDB open error:", err);
      nodes.grid.innerHTML = "";
      nodes.empty.hidden = false;
      nodes.count.textContent = "0 video";
    });
})();

  // Lock body scroll when theater dialog opens/closes
  (function(){
    const dlg = document.getElementById('vid-theater-dialog');
    if (!dlg) return;
    dlg.addEventListener('close', ()=> toggleNoScroll(false));
    dlg.addEventListener('cancel', ()=> toggleNoScroll(false));
    // If dialog already open somehow, enforce lock
    if (dlg.open) toggleNoScroll(true);
  })();

  // ===== Live URL Preview (YouTube thumbnail) =====
  (function(){
    const urlInput = document.getElementById('vid-url');
    const titleInput = document.getElementById('vid-title');
    const box = document.getElementById('url-preview');
    const img = document.getElementById('url-preview-img');
    const provider = document.getElementById('url-preview-provider');
    const title = document.getElementById('url-preview-title');
    if(!urlInput || !box) return;

    function youTubeId(u){
      try{
        const s = u.trim();
        const m = s.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
        return m ? m[1] : null;
      }catch{return null;}
    }
    function update(){
      const u = urlInput.value.trim();
      const id = youTubeId(u);
      if (id){
        img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        provider.textContent = "YouTube";
        title.textContent = titleInput.value || "(chưa có tiêu đề)";
        box.hidden = false;
      }else{
        box.hidden = true;
      }
    }
    urlInput.addEventListener('input', update);
    titleInput?.addEventListener('input', update);
    update();
  })();

  // ===== Unmute overlay for YouTube player =====
  (function(){
    const dlg = document.getElementById('vid-theater-dialog');
    const playerBox = document.getElementById('theater-player');
    const unmuteBtn = document.getElementById('unmute-btn');

    function isYouTubeIframe(el){
      return el && el.tagName === 'IFRAME' && /youtube\.com\/embed\//.test(el.src);
    }

    function currentIframe(){
      return playerBox?.querySelector('iframe');
    }

    // Show the unmute button when a YouTube iframe is loaded (we start muted for reliable autoplay)
    const observer = new MutationObserver(() => {
      const ifr = currentIframe();
      if (isYouTubeIframe(ifr)){
        unmuteBtn.hidden = false;
      } else {
        unmuteBtn.hidden = true;
      }
    });
    if (playerBox) observer.observe(playerBox, { childList:true });

    function ytCommand(iframe, command, args=""){
      try{
        iframe.contentWindow.postMessage(JSON.stringify({
          event: "command",
          func: command,
          args: Array.isArray(args) ? args : [args]
        }), "*");
      }catch(e){ /* noop */ }
    }

    unmuteBtn?.addEventListener('click', () => {
      const ifr = currentIframe();
      if (!ifr) return;
      // Unmute and ensure playback with volume
      ytCommand(ifr, "unMute");
      ytCommand(ifr, "setVolume", 100);
      ytCommand(ifr, "playVideo");
      unmuteBtn.hidden = true;
    });

    // Also hide button when dialog closes
    dlg?.addEventListener('close', () => { unmuteBtn.hidden = true; });
  })();
