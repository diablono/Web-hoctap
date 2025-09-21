
const PRACTICE_SETS = [
  {
    id: "n5-daily-vocab",
    title: "Từ vựng N5 - Sinh hoạt hằng ngày",
    level: "N5",
    skill: "Từ vựng",
    duration: 15,
    description:
      "Ôn tập các từ vựng nền tảng liên quan tới sinh hoạt và di chuyển hàng ngày. Phù hợp để làm nóng trước khi vào bài luyện dài.",
    tags: ["hiragana", "sinh hoạt", "cơ bản"],
    updatedAt: "2024-05-12",
    resource: {
      url: "https://www.jlpt.jp/e/samples/samplequestions.html",
      label: "Câu hỏi mẫu JLPT"
    },
    questions: [
      {
        prompt: "Từ “えき” (駅) có nghĩa là gì?",
        options: [
          { text: "Trường học", correct: false },
          { text: "Nhà ga", correct: true },
          { text: "Bệnh viện", correct: false },
          { text: "Cửa hàng", correct: false }
        ],
        hint: "Gặp nhiều trong câu “えきにいきます”.",
        explanation: "えき (駅) nghĩa là nhà ga tàu điện."
      },
      {
        prompt: "Chọn đáp án đúng cho từ “みず” (水).",
        options: [
          { text: "Lửa", correct: false },
          { text: "Cây", correct: false },
          { text: "Nước", correct: true },
          { text: "Gỗ", correct: false }
        ],
        explanation: "みず (水) là nước."
      },
      {
        prompt: "“きょう” (今日) được dùng để chỉ gì?",
        options: [
          { text: "Hôm qua", correct: false },
          { text: "Hôm nay", correct: true },
          { text: "Ngày mai", correct: false },
          { text: "Tuần sau", correct: false }
        ],
        explanation: "今日 (きょう) nghĩa là hôm nay."
      },
      {
        prompt: "Từ “いく” thuộc loại động từ nào?",
        options: [
          { text: "Đi", correct: true },
          { text: "Đến", correct: false },
          { text: "Ở", correct: false },
          { text: "Ngủ", correct: false }
        ],
        explanation: "いく (行く) nghĩa là đi, hướng xa người nói."
      },
      {
        prompt: "“たべもの” có nghĩa là gì?",
        options: [
          { text: "Đồ uống", correct: false },
          { text: "Thức ăn", correct: true },
          { text: "Đồ dùng học tập", correct: false },
          { text: "Đồ ăn nhanh", correct: false }
        ],
        explanation: "たべもの (食べ物) là thức ăn, đối nghịch với “のみもの” (đồ uống)."
      }
    ]
  },
  {
    id: "n4-grammar-connect",
    title: "Ngữ pháp N4 - Liên kết và diễn đạt",
    level: "N4",
    skill: "Ngữ pháp",
    duration: 20,
    description:
      "Làm quen các mẫu liên kết, nghĩa nhấn mạnh và các dạng chia động từ quan trọng trong JLPT N4.",
    tags: ["liên từ", "mệnh đề phụ", "chia động từ"],
    updatedAt: "2024-04-20",
    resource: {
      url: "https://www.jlpt.jp/e/samples/n4/index.html",
      label: "N4 Sample"
    },
    questions: [
      {
        prompt: "……雨が降っても、試合は行います。Hãy chọn từ phù hợp vào chỗ trống.",
        options: [
          { text: "たとえ", correct: true },
          { text: "しかも", correct: false },
          { text: "それに", correct: false },
          { text: "ところが", correct: false }
        ],
        explanation: "たとえ … ても biểu đạt “dẫu cho”.",
        hint: "Mẫu câu nhấn mạnh “dù”."
      },
      {
        prompt: "明日までに宿題を（  ）なければなりません。",
        options: [
          { text: "終わら", correct: false },
          { text: "終わり", correct: false },
          { text: "終わる", correct: false },
          { text: "終わらせ", correct: true }
        ],
        explanation: "“〜なければなりません” cần động từ dạng sai-khiến (使役)."
      },
      {
        prompt: "テレビを見ながら（  ）。",
        options: [
          { text: "ご飯を食べます", correct: true },
          { text: "ご飯を食べました", correct: false },
          { text: "ご飯を食べたい", correct: false },
          { text: "ご飯を食べさせます", correct: false }
        ],
        explanation: "Với “〜ながら” diễn đạt hai hành động đồng thời, dùng dạng động từ masu.",
        hint: "Diễn đạt hai hành động cùng lúc."
      },
      {
        prompt: "日本語が（  ）ように、毎日ラジオを聞いています。",
        options: [
          { text: "話せる", correct: true },
          { text: "話そう", correct: false },
          { text: "話した", correct: false },
          { text: "話します", correct: false }
        ],
        explanation: "〜ように + động từ khả năng (〜せる) diễn tả “để có thể”."
      },
      {
        prompt: "先生は学生に宿題を（  ）。",
        options: [
          { text: "させます", correct: true },
          { text: "されます", correct: false },
          { text: "させられます", correct: false },
          { text: "します", correct: false }
        ],
        explanation: "Động từ sai khiến “させる” được dùng khi chủ động (giáo viên) bắt đối tượng (học sinh) làm.",
        hint: "Sai khiến – cho làm gì."
      }
    ]
  },
  {
    id: "n3-reading-email",
    title: "Đọc hiểu N3 - Email công việc",
    level: "N3",
    skill: "Đọc hiểu",
    duration: 25,
    description:
      "Luyện đọc email công việc ngắn, phân tích yêu cầu để trả lời đúng đắn. Tập trung vào chi tiết nhỏ như thời gian, người nhận.",
    tags: ["business", "email", "đọc nhanh"],
    updatedAt: "2024-06-02",
    resource: {
      url: "https://www.jlpt.jp/e/samples/n3/index.html",
      label: "N3 Sample"
    },
    questions: [
      {
        context:
`件名: 今週の打ち合わせについて

田中さん
いつもお世話になっております。佐藤です。
今週金曜日の打ち合わせですが、午後2時からに変更させていただけますか。
場所は本社3階の会議室Bです。資料は事前にメールでお送りします。
ご確認をお願いいたします。

佐藤`,
        prompt: "Email trên muốn thay đổi điều gì?",
        options: [
          { text: "Người tham gia cuộc họp", correct: false },
          { text: "Thời gian cuộc họp", correct: true },
          { text: "Phòng họp", correct: false },
          { text: "Tài liệu phải in", correct: false }
        ],
        explanation: "Email ghi rõ “今週金曜日の打ち合わせですが、午後2時からに変更させていただけますか”。",
        hint: "Tập trung vào dòng thông báo thay đổi."
      },
      {
        context:
`件名: 今週の打ち合わせについて

田中さん
いつもお世話になっております。佐藤です。
今週金曜日の打ち合わせですが、午後2時からに変更させていただけますか。
場所は本社3階の会議室Bです。資料は事前にメールでお送りします。
ご確認をお願いいたします。

佐藤`,
        prompt: "Theo email, tài liệu được gửi bằng cách nào?",
        options: [
          { text: "In sẵn và mang tới", correct: false },
          { text: "Gửi bằng email trước cuộc họp", correct: true },
          { text: "Tải từ USB", correct: false },
          { text: "Phát cho mỗi người trước phòng họp", correct: false }
        ],
        explanation: "Email nói “資料は事前にメールでお送りします”."
      },
      {
        prompt: "Nhờ đọc email này, điều gì cần làm tiếp theo?",
        options: [
          { text: "Xác nhận lại thời gian mới", correct: true },
          { text: "Gửi tài liệu bằng email", correct: false },
          { text: "Đề xuất phòng họp khác", correct: false },
          { text: "Chuẩn bị USB có tài liệu", correct: false }
        ],
        explanation: "Cuối email có câu “ご確認をお願いいたします” – cần phản hồi xác nhận."
      }
    ]
  },
  {
    id: "n2-listening-strategy",
    title: "Nghe hiểu N2 - Chiến lược mua hàng",
    level: "N2",
    skill: "Nghe hiểu",
    duration: 30,
    description:
      "Tình huống đối thoại giữa nhân viên và khách hàng, đòi hỏi nghe ý chính và chi tiết so sánh. Có kèm đoạn ghi chép tóm tắt.",
    tags: ["hội thoại", "giảm giá", "đường lược"],
    updatedAt: "2024-03-28",
    resource: {
      url: "https://www.jlpt.jp/e/samples/n2/index.html",
      label: "N2 Sample"
    },
    questions: [
      {
        context:
`（店員）こちらのコーヒーメーカーは今週だけ20%オフになります。
（客）そうですか。前に見たモデルとどう違いますか。
（店員）水のタンクが大きくなって、保温機能が追加されました。その代わり少し音が大きいです。`,
        prompt: "Sản phẩm mới khác mẫu cũ ở điểm nào?",
        options: [
          { text: "Giá thấp hơn 50%", correct: false },
          { text: "Bể đựng nước to hơn và có chức năng giữ ấm", correct: true },
          { text: "Chạy yên tĩnh hơn", correct: false },
          { text: "Bị lược bớt chương trình pha", correct: false }
        ],
        explanation: "Nhân viên nói rõ: “水のタンクが大きくなって、保温機能が追加されました。その代わり少し音が大きいです”."
      },
      {
        context:
`（客）ほかにおすすめはありますか。
（店員）来月新しいモデルが出ますが、価格が今より1万円ほど高くなります。
（客）そうですか。`,
        prompt: "Người bán gợi ý điều gì?",
        options: [
          { text: "Chờ mẫu mới vì rẻ hơn", correct: false },
          { text: "Mua ngay vì tuần này đang giảm giá", correct: true },
          { text: "Chọn mô hình cũ vì bền hơn", correct: false },
          { text: "Mua cả hai mẫu để so sánh", correct: false }
        ],
        explanation: "Tuần này được giảm 20%, trong khi máy mới tháng sau tăng giá.",
        hint: "Xem điểm nhấn về giá."
      },
      {
        prompt: "Khách hàng có lo lắng gì?",
        options: [
          { text: "Tiếng ồn khi máy hoạt động", correct: true },
          { text: "Tốc độ pha quá chậm", correct: false },
          { text: "Khả năng kết nối ứng dụng", correct: false },
          { text: "Bình đun không thể rời", correct: false }
        ],
        explanation: "Khách hỏi “前に見たモデルとどう違いますか” và nhân viên nói nhược điểm âm thanh to hơn."
      }
    ]
  }
];

const state = {
  set: null,
  sequence: [],
  index: 0,
  answers: [],
  currentOptions: []
};

const els = {
  search: document.getElementById("jp-search"),
  clearSearch: document.getElementById("jp-clear-search"),
  filterLevel: document.getElementById("filter-level"),
  filterSkill: document.getElementById("filter-skill"),
  filterTime: document.getElementById("filter-time"),
  filterCount: document.getElementById("filter-count"),
  grid: document.getElementById("practice-grid"),
  empty: document.getElementById("practice-empty"),
  cardTpl: document.getElementById("practice-card-template"),
  randomBtn: document.getElementById("btn-random-set"),
  statSets: document.getElementById("stat-sets"),
  statQuestions: document.getElementById("stat-questions"),
  statLevels: document.getElementById("stat-levels"),
  loginBtn: document.getElementById("btn-login"),
  loginDialog: document.getElementById("login-dialog"),
  signupDialog: document.getElementById("signup-dialog"),
  loginForm: document.getElementById("login-form"),
  signupForm: document.getElementById("signup-form"),
  loginEmail: document.getElementById("login-email"),
  loginPassword: document.getElementById("login-password"),
  signupEmail: document.getElementById("signup-email"),
  signupPassword: document.getElementById("signup-password"),
  signupPassword2: document.getElementById("signup-password2"),
  loginError: document.getElementById("login-error"),
  signupError: document.getElementById("signup-error"),
  loginToSignup: document.getElementById("login-to-signup"),
  signupToLogin: document.getElementById("signup-to-login"),
  toggleTheme: document.getElementById("toggle-theme"),
  sessionDialog: document.getElementById("session-dialog"),
  sessionLevel: document.getElementById("session-level"),
  sessionTitle: document.getElementById("session-title"),
  sessionClose: document.getElementById("session-close"),
  sessionBody: document.getElementById("session-body"),
  sessionSummary: document.getElementById("session-summary"),
  sessionContext: document.getElementById("session-context"),
  sessionQuestion: document.getElementById("session-question"),
  sessionOptions: document.getElementById("session-options"),
  sessionHint: document.getElementById("session-hint"),
  sessionResult: document.getElementById("session-result"),
  sessionExplanation: document.getElementById("session-explanation"),
  sessionAudio: document.getElementById("session-audio"),
  sessionCheck: document.getElementById("session-check"),
  sessionNext: document.getElementById("session-next"),
  sessionRestart: document.getElementById("session-restart"),
  sessionProgressBar: document.getElementById("session-progress-bar"),
  sessionProgressLabel: document.getElementById("session-progress-label")
};

let filteredSets = [...PRACTICE_SETS];

init();

function init() {
  restoreTheme();
  els.toggleTheme?.addEventListener("click", toggleTheme);

  setupAuth();
  setupFilters();
  setupSearch();
  setupRandomButton();
  setupSession();
  updateStats();
  applyFilters();
}

function restoreTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.classList.toggle("light", saved === "light");
}

function toggleTheme() {
  const toLight = !document.documentElement.classList.contains("light");
  document.documentElement.classList.toggle("light", toLight);
  localStorage.setItem("theme", toLight ? "light" : "dark");
}

/* ========================
 * Filters & search
 * ======================== */
function setupFilters() {
  els.filterLevel?.addEventListener("change", applyFilters);
  els.filterSkill?.addEventListener("change", applyFilters);
  els.filterTime?.addEventListener("change", applyFilters);
}

function setupSearch() {
  els.clearSearch?.addEventListener("click", () => {
    if (els.search) {
      els.search.value = "";
      applyFilters();
    }
  });
  els.search?.addEventListener("input", applyFilters);
}

function setupRandomButton() {
  els.randomBtn?.addEventListener("click", () => {
    if (!filteredSets.length) return;
    const random = filteredSets[Math.floor(Math.random() * filteredSets.length)];
    if (random) startSession(random.id);
  });
}

function applyFilters() {
  const query = (els.search?.value || "").trim().toLowerCase();
  const lv = els.filterLevel?.value || "all";
  const skill = els.filterSkill?.value || "all";
  const time = els.filterTime?.value || "all";

  filteredSets = PRACTICE_SETS.filter((set) => {
    if (lv !== "all" && set.level !== lv) return false;
    if (skill !== "all" && set.skill !== skill) return false;
    if (time !== "all" && set.duration > Number(time)) return false;

    if (!query) return true;
    const text = [
      set.title,
      set.description,
      set.level,
      set.skill,
      (set.tags || []).join(" "),
      (set.questions || [])
        .map((q) => [q.prompt, q.context, ...(q.options || []).map((o) => o.text)].join(" "))
        .join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return text.includes(query);
  });

  renderSets(filteredSets);
  updateFilterCount(filteredSets.length, PRACTICE_SETS.length);
  els.randomBtn && (els.randomBtn.disabled = filteredSets.length === 0);
}

function renderSets(list) {
  if (!els.grid || !els.cardTpl) return;
  els.grid.innerHTML = "";

  const frag = document.createDocumentFragment();
  for (const set of list) {
    const tpl = els.cardTpl.content.cloneNode(true);
    const card = tpl.querySelector(".practice-card");
    if (!card) continue;
    card.dataset.id = set.id;

    const lvl = tpl.querySelector("[data-level]");
    const title = tpl.querySelector("[data-title]");
    const meta = tpl.querySelector("[data-meta]");
    const desc = tpl.querySelector("[data-desc]");
    const tags = tpl.querySelector("[data-tags]");
    const btnStart = tpl.querySelector("[data-start]");
    const resource = tpl.querySelector("[data-resource]");

    if (lvl) lvl.textContent = `JLPT ${set.level}`;
    if (title) title.textContent = set.title;
    if (meta) meta.textContent = formatMeta(set);
    if (desc) desc.textContent = set.description;

    if (tags) {
      tags.innerHTML = "";
      if (set.tags?.length) {
        tags.hidden = false;
        for (const tag of set.tags) {
          const li = document.createElement("li");
          li.textContent = `#${tag}`;
          tags.appendChild(li);
        }
      } else {
        tags.hidden = true;
      }
    }

    if (btnStart) {
      btnStart.addEventListener("click", () => startSession(set.id));
    }

    if (resource) {
      if (set.resource?.url) {
        resource.href = set.resource.url;
        resource.textContent = set.resource.label || "Tài liệu tham khảo";
        resource.hidden = false;
      } else {
        resource.hidden = true;
      }
    }

    frag.appendChild(tpl);
  }

  els.grid.appendChild(frag);
  els.empty && (els.empty.hidden = list.length > 0);
}

function formatMeta(set) {
  const pieces = [set.skill];
  if (set.questions?.length) pieces.push(`${set.questions.length} câu`);
  if (set.duration) pieces.push(`~${set.duration} phút`);
  if (set.updatedAt) pieces.push(`Cập nhật ${formatDate(set.updatedAt)}`);
  return pieces.join(" • ");
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("vi-VN", { month: "2-digit", year: "numeric" }).format(date);
}

function updateFilterCount(count, total) {
  if (!els.filterCount) return;
  const text =
    count === total
      ? `Hiển thị tất cả ${total} bộ đề`
      : `Hiển thị ${count}/${total} bộ đề`;
  els.filterCount.textContent = text;
}

function updateStats() {
  els.statSets && (els.statSets.textContent = String(PRACTICE_SETS.length));
  const totalQ = PRACTICE_SETS.reduce((acc, set) => acc + (set.questions?.length || 0), 0);
  els.statQuestions && (els.statQuestions.textContent = String(totalQ));
  const levelCount = new Set(PRACTICE_SETS.map((set) => set.level)).size;
  els.statLevels && (els.statLevels.textContent = String(levelCount));
}

/* ========================
 * Auth (local demo)
 * ======================== */
const AUTH_KEY = "studyLibrary.auth";
const USERS_KEY = "studyLibrary.users";

function setupAuth() {
  updateAuthUI();

  els.loginBtn?.addEventListener("click", () => {
    const auth = loadAuth();
    if (auth?.email) {
      if (confirm("Đăng xuất khỏi tài khoản hiện tại?")) {
        saveAuth(null);
        updateAuthUI();
      }
      return;
    }
    if (els.loginError) {
      els.loginError.hidden = true;
      els.loginError.textContent = "";
    }
    openDialog(els.loginDialog);
  });

  els.loginToSignup?.addEventListener("click", (e) => {
    e.preventDefault();
    closeDialog(els.loginDialog);
    openDialog(els.signupDialog);
  });

  els.signupToLogin?.addEventListener("click", (e) => {
    e.preventDefault();
    closeDialog(els.signupDialog);
    openDialog(els.loginDialog);
  });

  els.loginForm?.addEventListener("submit", async (e) => {
    if (e.submitter?.value === "cancel") return;
    e.preventDefault();
    const email = els.loginEmail?.value.trim().toLowerCase();
    const pwd = els.loginPassword?.value || "";
    if (!isValidEmail(email)) {
      showError(els.loginError, "Email không hợp lệ.");
      return;
    }
    if (pwd.length < 6) {
      showError(els.loginError, "Mật khẩu tối thiểu 6 ký tự.");
      return;
    }
    const users = loadUsers();
    const rec = users[email];
    if (!rec) {
      showError(els.loginError, "Tài khoản không tồn tại.");
      return;
    }
    const hash = await hashPassword(pwd);
    if (hash !== rec.passHash) {
      showError(els.loginError, "Sai mật khẩu.");
      return;
    }
    saveAuth({ email, loginAt: Date.now() });
    updateAuthUI();
    closeDialog(els.loginDialog);
  });

  els.signupForm?.addEventListener("submit", async (e) => {
    if (e.submitter?.value === "cancel") return;
    e.preventDefault();
    const email = els.signupEmail?.value.trim().toLowerCase();
    const p1 = els.signupPassword?.value || "";
    const p2 = els.signupPassword2?.value || "";
    if (!isValidEmail(email)) {
      showError(els.signupError, "Email không hợp lệ.");
      return;
    }
    if (p1.length < 6) {
      showError(els.signupError, "Mật khẩu tối thiểu 6 ký tự.");
      return;
    }
    if (p1 !== p2) {
      showError(els.signupError, "Hai mật khẩu không trùng khớp.");
      return;
    }
    const users = loadUsers();
    if (users[email]) {
      showError(els.signupError, "Email đã được đăng ký.");
      return;
    }
    users[email] = { email, passHash: await hashPassword(p1), createdAt: Date.now() };
    saveUsers(users);
    saveAuth({ email, loginAt: Date.now() });
    updateAuthUI();
    closeDialog(els.signupDialog);
  });
}

function showError(el, message) {
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsers(map) {
  localStorage.setItem(USERS_KEY, JSON.stringify(map));
}

function loadAuth() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
  } catch {
    return null;
  }
}

function saveAuth(value) {
  if (value) localStorage.setItem(AUTH_KEY, JSON.stringify(value));
  else localStorage.removeItem(AUTH_KEY);
}

function updateAuthUI() {
  const auth = loadAuth();
  if (!els.loginBtn) return;
  if (auth?.email) {
    els.loginBtn.textContent = `Đăng xuất (${emailShort(auth.email)})`;
    els.loginBtn.dataset.state = "in";
  } else {
    els.loginBtn.textContent = "Đăng nhập";
    els.loginBtn.dataset.state = "out";
  }
}

function emailShort(email) {
  if (!email) return "";
  const [name, domain] = email.split("@");
  if (!domain || name.length <= 12) return email;
  return `${name.slice(0, 12)}…@${domain}`;
}

function openDialog(dialog) {
  try {
    dialog?.showModal();
  } catch {
    dialog?.setAttribute("open", "");
    dialog && (dialog.style.display = "block");
  }
}

function closeDialog(dialog) {
  try {
    dialog?.close();
  } catch {
    dialog?.removeAttribute("open");
    dialog && (dialog.style.display = "none");
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(digest);
  let out = "";
  for (const b of bytes) out += String.fromCharCode(b);
  return btoa(out);
}

/* ========================
 * Practice session
 * ======================== */
function setupSession() {
  els.sessionClose?.addEventListener("click", () => {
    closeDialog(els.sessionDialog);
  });

  els.sessionDialog?.addEventListener("close", resetSessionState);

  els.sessionOptions?.addEventListener("change", (e) => {
    if (e.target instanceof HTMLInputElement) {
      if (els.sessionResult) {
        els.sessionResult.hidden = true;
        els.sessionResult.classList.remove("error", "success");
      }
    }
  });

  els.sessionCheck?.addEventListener("click", () => {
    evaluateAnswer();
  });

  els.sessionNext?.addEventListener("click", () => {
    if (!state.set) return;
    const total = state.sequence.length;
    if (state.index >= total - 1) {
      showSummary();
    } else {
      state.index += 1;
      renderCurrentQuestion();
    }
  });

  els.sessionRestart?.addEventListener("click", () => {
    if (!state.set) return;
    startSession(state.set.id);
  });
}

function startSession(setId) {
  const set = PRACTICE_SETS.find((item) => item.id === setId);
  if (!set || !els.sessionDialog) return;

  state.set = set;
  state.sequence = shuffle((set.questions || []).map((q, index) => ({ question: q, index })));
  state.index = 0;
  state.answers = new Array(state.sequence.length).fill(null);
  state.currentOptions = [];

  resetSessionUI();
  renderCurrentQuestion();
  if (els.sessionDialog && !(typeof els.sessionDialog.open === "boolean" && els.sessionDialog.open)) {
    openDialog(els.sessionDialog);
  }
}

function resetSessionState() {
  state.set = null;
  state.sequence = [];
  state.index = 0;
  state.answers = [];
  state.currentOptions = [];
  resetSessionUI();
}

function resetSessionUI() {
  if (!els.sessionBody || !els.sessionSummary) return;
  els.sessionBody.hidden = false;
  els.sessionSummary.hidden = true;
  if (els.sessionHint) {
    els.sessionHint.hidden = true;
    els.sessionHint.textContent = "";
  }
  if (els.sessionResult) {
    els.sessionResult.hidden = true;
    els.sessionResult.textContent = "";
    els.sessionResult.classList.remove("success", "error");
  }
  if (els.sessionExplanation) {
    els.sessionExplanation.hidden = true;
    els.sessionExplanation.textContent = "";
  }
  if (els.sessionContext) {
    els.sessionContext.hidden = true;
    els.sessionContext.textContent = "";
  }
  if (els.sessionOptions) els.sessionOptions.innerHTML = "";
  if (els.sessionAudio) {
    els.sessionAudio.hidden = true;
    els.sessionAudio.innerHTML = "";
  }
  if (els.sessionCheck) {
    els.sessionCheck.hidden = false;
    els.sessionCheck.disabled = false;
  }
  if (els.sessionNext) {
    els.sessionNext.hidden = false;
    els.sessionNext.disabled = true;
    els.sessionNext.textContent = "Câu tiếp";
  }
  if (els.sessionRestart) {
    els.sessionRestart.hidden = true;
  }
  updateProgress(0, state.sequence.length || 0);
}

function renderCurrentQuestion() {
  if (!state.set || !state.sequence.length) return;
  const total = state.sequence.length;
  const current = state.sequence[state.index];
  const question = current.question;

  if (els.sessionLevel) {
    els.sessionLevel.textContent = `JLPT ${state.set.level} • ${state.set.skill}`;
  }
  if (els.sessionTitle) {
    els.sessionTitle.textContent = state.set.title;
  }

  if (els.sessionContext) {
    if (question.context) {
      els.sessionContext.hidden = false;
      els.sessionContext.innerText = question.context;
    } else {
      els.sessionContext.hidden = true;
      els.sessionContext.textContent = "";
    }
  }

  if (els.sessionQuestion) {
    els.sessionQuestion.textContent = question.prompt;
  }

  if (els.sessionAudio) {
    els.sessionAudio.innerHTML = "";
    if (question.audio) {
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.preload = "metadata";
      audio.src = question.audio;
      els.sessionAudio.appendChild(audio);
      els.sessionAudio.hidden = false;
    } else {
      els.sessionAudio.hidden = true;
    }
  }

  if (els.sessionOptions) {
    els.sessionOptions.innerHTML = "";
    state.currentOptions = shuffle((question.options || []).map((opt, idx) => ({ ...opt, originalIndex: idx })));
    state.currentOptions.forEach((opt, idx) => {
      const optionEl = document.createElement("label");
      optionEl.className = "session-option";
      optionEl.setAttribute("role", "listitem");

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "session-choice";
      input.value = String(idx);
      input.required = true;

      const span = document.createElement("span");
      span.className = "session-option__label";
      span.textContent = opt.text;

      optionEl.append(input, span);
      els.sessionOptions.appendChild(optionEl);
    });
  }

  if (els.sessionHint) {
    if (question.hint) {
      els.sessionHint.hidden = false;
      els.sessionHint.textContent = `Gợi ý: ${question.hint}`;
    } else {
      els.sessionHint.hidden = true;
      els.sessionHint.textContent = "";
    }
  }

  if (els.sessionExplanation) {
    els.sessionExplanation.hidden = true;
    els.sessionExplanation.textContent = "";
  }

  if (els.sessionResult) {
    els.sessionResult.hidden = true;
    els.sessionResult.textContent = "";
    els.sessionResult.classList.remove("success", "error");
  }

  if (els.sessionCheck) {
    els.sessionCheck.disabled = false;
  }
  if (els.sessionNext) {
    els.sessionNext.disabled = true;
    els.sessionNext.textContent = state.index === total - 1 ? "Hoàn tất" : "Câu tiếp";
  }
  if (els.sessionRestart) {
    els.sessionRestart.hidden = true;
  }

  updateProgress(state.index, total);
  if (els.sessionProgressLabel) {
    els.sessionProgressLabel.textContent = `${state.index + 1}/${total}`;
  }
}

function evaluateAnswer() {
  if (!els.sessionOptions || !els.sessionResult || !state.currentOptions.length) return;
  const selectedInput = els.sessionOptions.querySelector("input[name='session-choice']:checked");
  if (!selectedInput) {
    showError(els.sessionResult, "Hãy chọn một đáp án trước khi kiểm tra.");
    els.sessionResult.classList.add("error");
    return;
  }

  const idx = Number(selectedInput.value);
  const choice = state.currentOptions[idx];
  const current = state.sequence[state.index];
  const question = current.question;
  const correctOption = state.currentOptions.find((opt) => opt.correct);
  const isCorrect = !!choice?.correct;

  state.answers[state.index] = {
    correct: isCorrect,
    selected: choice || null,
    options: state.currentOptions,
    question
  };

  const optionNodes = els.sessionOptions.querySelectorAll(".session-option");
  optionNodes.forEach((node, optionIndex) => {
    const data = state.currentOptions[optionIndex];
    node.classList.toggle("correct", !!data?.correct);
    node.classList.toggle("wrong", optionIndex === idx && !data?.correct);
    const input = node.querySelector("input");
    if (input) input.disabled = true;
  });

  els.sessionResult.hidden = false;
  els.sessionResult.textContent = isCorrect
    ? "Chính xác! Bạn đã chọn đúng đáp án."
    : correctOption
      ? `Chưa đúng. Đáp án chính xác là “${correctOption.text}”.`
      : "Chưa đúng.";
  els.sessionResult.classList.toggle("success", isCorrect);
  els.sessionResult.classList.toggle("error", !isCorrect);

  if (question.explanation && els.sessionExplanation) {
    els.sessionExplanation.hidden = false;
    els.sessionExplanation.textContent = question.explanation;
  }

  if (els.sessionCheck) els.sessionCheck.disabled = true;
  if (els.sessionNext) {
    els.sessionNext.disabled = false;
    els.sessionNext.textContent = state.index === state.sequence.length - 1 ? "Xem kết quả" : "Câu tiếp";
  }
}

function showSummary() {
  if (!state.set || !els.sessionSummary) return;
  const total = state.sequence.length;
  const correct = state.answers.filter((ans) => ans?.correct).length;
  const percent = total ? Math.round((correct / total) * 100) : 0;

  els.sessionBody && (els.sessionBody.hidden = true);
  els.sessionSummary.hidden = false;
  els.sessionSummary.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = "Kết quả bộ đề";
  const score = document.createElement("p");
  score.className = "session-summary__score";
  score.textContent = `Bạn trả lời đúng ${correct}/${total} câu (${percent}%).`;

  const remark = document.createElement("p");
  remark.className = "session-summary__remark";
  remark.textContent = buildRemark(percent);

  const list = document.createElement("div");
  list.className = "session-summary__list";

  state.sequence.forEach((entry, idx) => {
    const ans = state.answers[idx];
    const item = document.createElement("article");
    item.className = "summary-item" + (ans?.correct ? " correct" : " wrong");

    const header = document.createElement("header");
    const left = document.createElement("span");
    left.textContent = `Câu ${idx + 1}`;
    const right = document.createElement("span");
    right.textContent = ans?.correct ? "✅ Đúng" : "❌ Sai";
    header.append(left, right);

    const qText = document.createElement("p");
    qText.className = "summary-question";
    qText.textContent = entry.question.prompt;

    const yourAnswer = document.createElement("p");
    yourAnswer.className = "summary-answer";
    yourAnswer.textContent = ans?.selected
      ? `Bạn chọn: ${ans.selected.text}`
      : "Bạn chưa chọn đáp án.";

    const correctLine = document.createElement("p");
    correctLine.className = "summary-answer";
    const corrOpt = ans?.options?.find((o) => o.correct);
    if (corrOpt) {
      correctLine.textContent = `Đáp án đúng: ${corrOpt.text}`;
    } else {
      correctLine.textContent = "Đáp án đúng: (không có dữ liệu)";
    }

    item.append(header, qText, yourAnswer, correctLine);

    if (entry.question.explanation) {
      const explain = document.createElement("p");
      explain.className = "summary-explain";
      explain.textContent = entry.question.explanation;
      item.appendChild(explain);
    }

    list.appendChild(item);
  });

  els.sessionSummary.append(title, score, remark, list);

  if (els.sessionCheck) els.sessionCheck.hidden = true;
  if (els.sessionNext) els.sessionNext.hidden = true;
  if (els.sessionRestart) {
    els.sessionRestart.hidden = false;
    els.sessionRestart.disabled = false;
  }

  updateProgress(total, total);
  if (els.sessionProgressLabel) {
    els.sessionProgressLabel.textContent = `${total}/${total}`;
  }
}

function buildRemark(percent) {
  if (percent >= 90) return "Xuất sắc! Bạn nắm rất chắc kiến thức ở cấp độ này.";
  if (percent >= 70) return "Rất tốt, hãy ôn lại những câu sai để đạt điểm tối đa.";
  if (percent >= 50) return "Ổn rồi! Tiếp tục luyện thêm để cải thiện sự chắc chắn.";
  return "Hãy xem lại phần giải thích và luyện thêm để tăng tốc độ ghi nhớ.";
}

function updateProgress(currentIndex, total) {
  if (!els.sessionProgressBar) return;
  const percent = total ? Math.min(100, Math.max(0, Math.round((currentIndex / total) * 100))) : 0;
  els.sessionProgressBar.style.width = `${percent}%`;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
