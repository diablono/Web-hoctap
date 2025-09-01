// /js/firebase.js
// Firebase qua CDN ESM: Auth + Firestore (memory-only cache) + Analytics (nếu hỗ trợ)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  setPersistence,
  browserLocalPersistence,
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";
import {
  initializeFirestore,
  memoryLocalCache, // ✅ chỉ dùng cache bộ nhớ (không IndexedDB)
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";
import {
  getAnalytics,
  isSupported as analyticsSupported,
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-analytics.js";

// === Cấu hình dự án của bạn ===
const firebaseConfig = {
  apiKey: "AIzaSyDDBRttn992TonAxcNF9aveuYKbv3bD-mI",
  authDomain: "web-hoctap-c8cf3.firebaseapp.com",
  projectId: "web-hoctap-c8cf3",
  storageBucket: "web-hoctap-c8cf3.firebasestorage.app",
  messagingSenderId: "90923990002",
  appId: "1:90923990002:web:17befb29195091dd3fc96b",
  measurementId: "G-HZCYSLX4QZ",
};

// === Khởi tạo ===
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// ✅ Firestore: KHÔNG lưu cục bộ → dùng memoryLocalCache() (tắt hoàn toàn IndexedDB)
export const db = initializeFirestore(app, {
  localCache: memoryLocalCache(),
});

// Giữ phiên đăng nhập trên trình duyệt (localStorage cho Auth)
setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.warn("Auth persistence:", err?.code || err);
});

// Analytics (tùy môi trường; không bắt buộc)
analyticsSupported()
  .then((ok) => {
    if (ok && (location.protocol === "https:" || location.hostname === "localhost")) {
      getAnalytics(app);
    }
  })
  .catch(() => { /* bỏ qua nếu không hỗ trợ */ });

// === Hàm tiện ích Auth ===
export const onUserChanged = (cb) => onAuthStateChanged(auth, cb);

export const loginWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password).then((r) => r.user);

export const signupWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password).then((r) => r.user);

export const logout = () => signOut(auth);
