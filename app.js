/* app.js - Logika Utama PharmaCare (Aman tanpa error jika localStorage mati) */

const LOGO_SVG = `
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-label="Logo PharmaCare">
  <!-- Buku Terbuka -->
  <path d="M8 20 C8 16, 22 14, 32 20 C42 14, 56 16, 56 20 L56 48 C56 48, 42 44, 32 50 C22 44, 8 48, 8 48 Z" fill="#C4161C" stroke="#8E0E14" stroke-width="2"/>
  <path d="M12 22 C12 20, 23 18, 32 23 L32 46 C23 41, 12 44, 12 44 Z" fill="#FFFFFF"/>
  <path d="M52 22 C52 20, 41 18, 32 23 L32 46 C41 41, 52 44, 52 44 Z" fill="#FFF1F0"/>
  <!-- Kapsul Obat -->
  <g transform="rotate(-35 32 24)">
    <rect x="19" y="16" width="26" height="12" rx="6" fill="#FFFFFF" stroke="#8E0E14" stroke-width="2"/>
    <path d="M32 16 L39 16 A6 6 0 0 1 39 28 L32 28 Z" fill="#C4161C"/>
  </g>
</svg>`;

/* Safe localStorage Wrapper */
const SafeStore = {
  get(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* Abaikan jika diblokir */ }
  }
};

/* Escape HTML untuk keamanan dasar */
function esc(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

/* Tema & Ukuran Teks */
function initPreferences() {
  const savedTheme = SafeStore.get("pc_theme", null);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  const fontSize = SafeStore.get("pc_font", "normal");
  document.documentElement.setAttribute("data-font-size", fontSize);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  SafeStore.set("pc_theme", next);
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = next === "dark" ? "☀️ Terang" : "🌙 Gelap";
}

function cycleFontSize() {
  const order = ["normal", "large", "xlarge"];
  const cur = document.documentElement.getAttribute("data-font-size") || "normal";
  const next = order[(order.indexOf(cur) + 1) % order.length];
  document.documentElement.setAttribute("data-font-size", next);
  SafeStore.set("pc_font", next);
  const labels = { normal: "A", large: "A+", xlarge: "A++" };
  const btn = document.getElementById("fontBtn");
  if (btn) btn.textContent = labels[next];
}

/* Navbar (untuk halaman non-beranda) */
function renderNavbar(activePage) {
  const holder = document.getElementById("navbar-holder");
  if (!holder) return;
  const theme = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️ Terang" : "🌙 Gelap";
  const fontLabels = { normal: "A", large: "A+", xlarge: "A++" };
  const font = fontLabels[document.documentElement.getAttribute("data-font-size") || "normal"];

  holder.innerHTML = `
    <nav class="navbar no-print" aria-label="Navigasi Utama">
      <div class="navbar-inner">
        <a href="index.html" class="brand">
          <span style="width:32px;height:32px;display:inline-flex;">${LOGO_SVG}</span>
          <span>PharmaCare</span>
        </a>
        <div class="nav-links">
          <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Beranda</a>
          <a href="index.html?all=1" class="${activePage === 'all' ? 'active' : ''}">Semua Keluhan</a>
          <a href="p3k.html" class="${activePage === 'p3k' ? 'active' : ''}">Panduan P3K</a>
          <a href="quiz.html" class="${activePage === 'quiz' ? 'active' : ''}">Kuis P3K</a>
          <a href="favorit.html" class="${activePage === 'fav' ? 'active' : ''}">Favorit</a>
        </div>
        <div class="nav-controls">
          <button type="button" class="ctrl-btn" id="fontBtn" title="Ubah ukuran teks" onclick="cycleFontSize()">${font}</button>
          <button type="button" class="ctrl-btn" id="themeBtn" title="Ganti tema" onclick="toggleTheme()">${theme}</button>
        </div>
      </div>
    </nav>
  `;
}

/* Tombol Darurat Melayang & Modal */
function renderEmergencyFab() {
  if (document.getElementById("fab-emergency-btn")) return;
  const fab = document.createElement("button");
  fab.id = "fab-emergency-btn";
  fab.className = "fab-emergency no-print";
  fab.innerHTML = "🚨 Darurat 112/119";
  fab.onclick = () => document.getElementById("emergency-modal").classList.add("open");
  document.body.appendChild(fab);

  const modal = document.createElement("div");
  modal.id = "emergency-modal";
  modal.className = "modal-backdrop no-print";
  modal.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="emTitle">
      <h3 id="emTitle">🚨 Bantuan Darurat</h3>
      <p style="margin-top:0.5rem;">Segera <strong>beritahu guru, petugas UKS, atau orang dewasa</strong> di dekatmu jika kondisi terlihat parah atau memburuk.</p>
      <div class="emergency-actions">
        <a href="tel:112" class="btn btn-primary" style="flex:1;justify-content:center;">📞 Hubungi 112</a>
        <a href="tel:119" class="btn btn-secondary" style="flex:1;justify-content:center;">🚑 Hubungi 119</a>
      </div>
      <button type="button" class="btn btn-outline" style="width:100%;margin-top:0.75rem;justify-content:center;" onclick="document.getElementById('emergency-modal').classList.remove('open')">Tutup</button>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.body.appendChild(modal);
}

/* Favorit & Baru Dilihat */
function getFavorites() { return SafeStore.get("pc_favs", []); }
function isFavorite(id) { return getFavorites().includes(id); }
function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) favs = favs.filter(x => x !== id);
  else favs.push(id);
  SafeStore.set("pc_favs", favs);
  return favs.includes(id);
}

function addRecentlyViewed(id) {
  let list = SafeStore.get("pc_recent", []).filter(x => x !== id);
  list.unshift(id);
  if (list.length > 5) list = list.slice(0, 5);
  SafeStore.set("pc_recent", list);
}

/* Riwayat Pencarian */
function getSearchHistory() { return SafeStore.get("pc_history", []); }
function addSearchHistory(term) {
  const clean = term.trim();
  if (!clean) return;
  let hist = getSearchHistory().filter(x => x.toLowerCase() !== clean.toLowerCase());
  hist.unshift(clean);
  if (hist.length > 8) hist = hist.slice(0, 8);
  SafeStore.set("pc_history", hist);
}
function removeSearchHistory(term) {
  SafeStore.set("pc_history", getSearchHistory().filter(x => x !== term));
}
function clearSearchHistory() {
  SafeStore.set("pc_history", []);
}

/* Pencarian Keluhan & Sinonim */
function searchKeluhan(query) {
  const q = query.trim().toLowerCase();
  if (!q) return KELUHAN_DATA;
  return KELUHAN_DATA.filter(item => {
    if (item.nama.toLowerCase().includes(q)) return true;
    if (item.kategori.toLowerCase().includes(q)) return true;
    return item.keyword.some(k => k.toLowerCase().includes(q));
  });
}

/* Init global */
initPreferences();
document.addEventListener("DOMContentLoaded", renderEmergencyFab);
