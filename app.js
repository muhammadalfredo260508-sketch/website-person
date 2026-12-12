// ==========================================
// DATA RIWAYAT PENDIDIKAN (GUNAKAN FOTO ANDA)
// ==========================================
const EDUCATION_DATA = [
  {
    id: "kuliah",
    level: "kuliah",
    badge: "S1 INFORMATIKA • KAMPUS",
    title: "Universitas Gunadarma",
    period: "2026 – Sekarang",
    address: "Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
    image: "assets/gunadarma.jpeg",
    note: "Menempuh pendidikan S1 Informatika dengan fokus pengembangan web modern, algoritma, dan aplikasi interaktif."
  },
  {
    id: "sma",
    level: "sma",
    badge: "SMA • LULUSAN 2024",
    title: "SMA Perguruan Rakyat 1 Jakarta",
    period: "Lulusan 2024",
    address: "Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640",
    image: "assets/smaypr.jpeg",
    note: "Menyelesaikan pendidikan menengah atas di Jakarta Selatan."
  },
  {
    id: "smp",
    level: "smp",
    badge: "SMP • LULUSAN 2023",
    title: "SMP Negeri 254 Jakarta",
    period: "Lulusan 2023",
    address: "Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/smpn254.jpeg",
    note: "Menempuh pendidikan menengah pertama di kawasan Jagakarsa, Jakarta Selatan."
  },
  {
    id: "sd",
    level: "sd",
    badge: "SD • LULUSAN 2020",
    title: "SDN Jagakarsa 05 Pagi",
    period: "Lulusan 2020",
    address: "Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/sdn05.jpeg",
    note: "Pendidikan dasar di SDN Jagakarsa 05 Pagi, Jakarta Selatan."
  }
];

// ==========================================
// OPSIONAL: KONEKSI SUPABASE ONLINE LEADERBOARD
// ==========================================
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

// ==========================================
// HELPER GOOGLE MAPS
// ==========================================
function getGoogleMapsSearchUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || "")}`;
}

function getGoogleMapsDirectionsUrl(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address || "")}`;
}

(function injectMapsLinkStyles() {
  if (document.getElementById("alfredo-maps-style")) return;
  const style = document.createElement("style");
  style.id = "alfredo-maps-style";
  style.textContent = `
    .edu-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-top: 10px;
    }
    .btn-maps-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 10px;
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      color: #fff;
      background: linear-gradient(135deg, #2b8a57, #1f6b43);
      border: 1px solid rgba(134, 239, 172, 0.28);
      transition: transform 0.15s ease, filter 0.15s ease;
    }
    .btn-maps-link:hover {
      transform: translateY(-1px);
      filter: brightness(1.08);
    }
    .btn-maps-link.secondary-map {
      background: rgba(38, 28, 46, 0.92);
      color: #ffd6e7;
      border-color: rgba(255, 158, 198, 0.28);
    }
  `;
  document.head.appendChild(style);
})();

// ==========================================
// EFEK SUARA KOTO SEDERHANA (AMAN & REUSABLE)
// ==========================================
let soundEnabled = true;
let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playKotoTone(freq = 587.33, duration = 0.16) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Abaikan jika browser memblokir audio
  }
}

const btnSound = document.getElementById("btn-sound");
if (btnSound) {
  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? "♪ Suara: ON" : "♪ Suara: OFF";
    if (soundEnabled) playKotoTone(659.25);
  });
}

// ==========================================
// ANIMASI KELOPAK SAKURA DI CANVAS
// ==========================================
(function initSakura() {
  const canvas = document.getElementById("sakura-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let petals = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetals() {
    const count = Math.min(36, Math.floor(window.innerWidth / 40));
    petals = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 4 + Math.random() * 5,
      vx: -0.6 - Math.random() * 0.8,
      vy: 0.7 + Math.random() * 1.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of petals) {
      p.x += p.vx + Math.sin(p.y * 0.015) * 0.4;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > canvas.height + 12) {
        p.y = -12;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -12) p.x = canvas.width + 12;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = "rgba(255, 158, 198, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }

  resize();
  createPetals();
  tick();
  window.addEventListener("resize", () => {
    resize();
    createPetals();
  });
})();

// ==========================================
// SCROLL REVEAL & INTERAKSI STATISTIK
// ==========================================
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.05 }
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    observer.observe(el);
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("visible");
    }
  });
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

const statDetail = document.getElementById("stat-detail");
document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("click", () => {
    playKotoTone(523.25);
    document.querySelectorAll(".stat-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    if (statDetail && card.dataset.info) statDetail.textContent = card.dataset.info;
  });
});

// ==========================================
// MODAL PROFIL MEISHI
// ==========================================
const profileModal = document.getElementById("profile-modal");
function openProfileModal() {
  if (!profileModal) return;
  playKotoTone(783.99);
  profileModal.classList.add("open");
  profileModal.setAttribute("aria-hidden", "false");
}
function closeProfileModal() {
  if (!profileModal) return;
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-open-profile")?.addEventListener("click", openProfileModal);
document.getElementById("btn-modal-id")?.addEventListener("click", openProfileModal);
const profileCardTrigger = document.getElementById("open-profile-from-card");
profileCardTrigger?.addEventListener("click", openProfileModal);
profileCardTrigger?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openProfileModal();
  }
});

profileModal?.querySelectorAll("[data-close-modal='true']").forEach((el) => {
  el.addEventListener("click", closeProfileModal);
});

// ==========================================
// RENDER & FILTER RIWAYAT PENDIDIKAN
// ==========================================
const eduGrid = document.getElementById("edu-grid");
const eduModal = document.getElementById("edu-modal");
const eduModalImg = document.getElementById("edu-modal-img");
const eduModalPeriod = document.getElementById("edu-modal-period");
const eduModalTitle = document.getElementById("edu-modal-title");
const eduModalAddress = document.getElementById("edu-modal-address");
const eduModalNote = document.getElementById("edu-modal-note");
const copyFeedback = document.getElementById("copy-feedback");
let activeAddressToCopy = "";

function renderEducation(filter = "all") {
  if (!eduGrid) return;
  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  eduGrid.innerHTML = list
    .map(
      (item) => `
      <article class="edu-card">
        <div class="edu-thumb">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" />
        </div>
        <div class="edu-body">
          <span class="edu-year">${escapeHtml(item.badge)} • ${escapeHtml(item.period)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="edu-addr">${escapeHtml(item.address)}</p>
          <div class="edu-actions">
            <button class="btn-secondary sm" type="button" data-edu-id="${escapeHtml(item.id)}">
              Detail &amp; Salin Alamat
            </button>
            <a
              class="btn-maps-link"
              href="${getGoogleMapsSearchUrl(item.address)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 Google Maps
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  eduGrid.querySelectorAll("[data-edu-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.eduId);
      if (!target || !eduModal) return;
      playKotoTone(587.33);
      activeAddressToCopy = target.address;
      if (copyFeedback) copyFeedback.textContent = "";
      if (eduModalImg) {
        eduModalImg.src = target.image;
        eduModalImg.alt = target.title;
      }
      if (eduModalPeriod) eduModalPeriod.textContent = `${target.badge} (${target.period})`;
      if (eduModalTitle) eduModalTitle.textContent = target.title;
      if (eduModalAddress) eduModalAddress.textContent = target.address;
      if (eduModalNote) eduModalNote.textContent = target.note;

      let modalMapsWrap = eduModal.querySelector(".edu-modal-maps-actions");
      if (!modalMapsWrap) {
        modalMapsWrap = document.createElement("div");
        modalMapsWrap.className = "edu-modal-maps-actions edu-actions";
        const anchorTarget = eduModalAddress?.parentElement || eduModal.querySelector(".modal-body") || eduModal;
        anchorTarget.appendChild(modalMapsWrap);
      }
      modalMapsWrap.innerHTML = `
        <a
          class="btn-maps-link"
          href="${getGoogleMapsSearchUrl(target.address)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          📍 Buka di Google Maps
        </a>
        <a
          class="btn-maps-link secondary-map"
          href="${getGoogleMapsDirectionsUrl(target.address)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          🧭 Petunjuk Arah
        </a>
      `;

      eduModal.classList.add("open");
      eduModal.setAttribute("aria-hidden", "false");
    });
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    playKotoTone(493.88);
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderEducation(btn.dataset.filter || "all");
  });
});

function closeEduModal() {
  if (!eduModal) return;
  eduModal.classList.remove("open");
  eduModal.setAttribute("aria-hidden", "true");
}

eduModal?.querySelectorAll("[data-close-edu='true']").forEach((el) => {
  el.addEventListener("click", closeEduModal);
});

document.getElementById("btn-copy-address")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeAddressToCopy);
    if (copyFeedback) copyFeedback.textContent = "Alamat berhasil disalin!";
  } catch {
    if (copyFeedback) copyFeedback.textContent = "Gagal menyalin otomatis.";
  }
});

renderEducation("all");

// ==========================================
// LEADERBOARD (LOCAL STORAGE + OPSIONAL SUPABASE)
// ==========================================
const STORAGE_KEY = "alfredo_dojo_scores_v2";
const GAME_LABELS = {
  sakura: "Sakura Slash (Poin)",
  reflex: "Daruma Reflex (Poin Kecepatan)",
  memory: "Kanji Code Match (Poin)",
  torii: "Torii Catch (Poin)",
  shinobi: "Shinobi Sequence (Poin)"
};

const DEFAULT_SCORES = {
  sakura: [
    { name: "AlfredoSan", score: 140 },
    { name: "Kenji_JP", score: 95 },
    { name: "RikaChan", score: 70 }
  ],
  reflex: [
    { name: "AlfredoSan", score: 420 },
    { name: "TakumiDev", score: 360 },
    { name: "Sora_99", score: 290 }
  ],
  memory: [
    { name: "AlfredoSan", score: 130 },
    { name: "HanaCode", score: 100 },
    { name: "Yuta_08", score: 80 }
  ],
  torii: [
    { name: "AlfredoSan", score: 160 },
    { name: "Kenji_JP", score: 120 },
    { name: "RikaChan", score: 85 }
  ],
  shinobi: [
    { name: "AlfredoSan", score: 150 },
    { name: "TakumiDev", score: 110 },
    { name: "Sora_99", score: 75 }
  ]
};

let currentGame = "sakura";
let lbList = document.getElementById("leaderboard-list");
let lbGameLabel = document.getElementById("lb-game-label");
let personalBestEl = document.getElementById("personal-best");
let playerNameInput = document.getElementById("player-name");
let lbStatus = document.getElementById("lb-status");

function cloneDefaultScores() {
  return {
    sakura: [...DEFAULT_SCORES.sakura],
    reflex: [...DEFAULT_SCORES.reflex],
    memory: [...DEFAULT_SCORES.memory],
    torii: [...DEFAULT_SCORES.torii],
    shinobi: [...DEFAULT_SCORES.shinobi]
  };
}

function loadLocalScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaultScores();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return cloneDefaultScores();
    const base = cloneDefaultScores();
    Object.keys(base).forEach((k) => {
      if (Array.isArray(parsed[k])) base[k] = parsed[k];
    });
    return base;
  } catch {
    return cloneDefaultScores();
  }
}

let scoresStore = loadLocalScores();

function saveLocalScores() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scoresStore));
  } catch {
    // Abaikan jika storage penuh atau diblokir
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

async function fetchLeaderboard(game) {
  if (!lbList) return;
  if (lbGameLabel) lbGameLabel.textContent = `Game: ${GAME_LABELS[game] || game}`;
  let rows = [...(scoresStore[game] || [])];

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?game=eq.${encodeURIComponent(game)}&select=player_name,score&order=score.desc&limit=8`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`
          }
        }
      );
      if (res.ok) {
        const remote = await res.json();
        if (Array.isArray(remote)) {
          rows = remote.map((r) => ({ name: r.player_name, score: Number(r.score) || 0 }));
          if (lbStatus) lbStatus.textContent = "● ONLINE SYNC ACTIVE";
        }
      }
    } catch {
      if (lbStatus) lbStatus.textContent = "● LOCAL FALLBACK";
    }
  }

  rows.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  const top = rows.slice(0, 8);
  const currentPlayer = ((playerNameInput && playerNameInput.value) || "Player").trim();
  const mine = top.find((r) => String(r.name).toLowerCase() === currentPlayer.toLowerCase());
  if (personalBestEl) personalBestEl.textContent = mine ? Number(mine.score) || 0 : 0;

  lbList.innerHTML = top
    .map(
      (r, idx) => `
      <li class="dojo-lb-item">
        <span>#${idx + 1} <strong>${escapeHtml(String(r.name || "Player"))}</strong></span>
        <span>${Number(r.score) || 0} pts</span>
      </li>
    `
    )
    .join("");
}

async function submitScore(game, score) {
  const numericScore = Number(score) || 0;
  if (numericScore <= 0) return;
  const name = ((playerNameInput && playerNameInput.value) || "Player").trim() || "Player";
  scoresStore[game] = scoresStore[game] || [];
  scoresStore[game].push({ name, score: numericScore });
  scoresStore[game].sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  scoresStore[game] = scoresStore[game].slice(0, 15);
  saveLocalScores();

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ game, player_name: name, score: numericScore })
      });
    } catch {
      // Abaikan jika offline; skor lokal tetap tersimpan
    }
  }

  await fetchLeaderboard(game);
}

// ==========================================
// INJEKSI CSS & UI LENGKAP UNTUK 5 MINI-GAMES
// ==========================================
function injectDojoStyles() {
  if (document.getElementById("alfredo-dojo-ui-style")) return;
  const style = document.createElement("style");
  style.id = "alfredo-dojo-ui-style";
  style.textContent = `
    .dojo-shell {
      width: 100%;
      max-width: 1120px;
      margin: 18px auto;
      padding: 18px;
      border-radius: 20px;
      background: rgba(24, 17, 27, 0.88);
      border: 1px solid rgba(255, 138, 184, 0.22);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
      color: #f8eef4;
      box-sizing: border-box;
    }
    .dojo-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 16px;
    }
    .dojo-tab-btn {
      appearance: none;
      border: 1px solid rgba(255, 158, 198, 0.25);
      background: rgba(38, 26, 42, 0.9);
      color: #f5dce8;
      padding: 10px 16px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.92rem;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
    }
    .dojo-tab-btn:hover {
      transform: translateY(-1px);
      border-color: rgba(255, 138, 184, 0.6);
    }
    .dojo-tab-btn.active {
      background: linear-gradient(135deg, #ff6fa5, #e24b85);
      color: #fff;
      border-color: transparent;
      box-shadow: 0 6px 18px rgba(255, 111, 165, 0.35);
    }
    .dojo-grid-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.65fr) minmax(270px, 1fr);
      gap: 18px;
      align-items: start;
    }
    @media (max-width: 860px) {
      .dojo-grid-layout {
        grid-template-columns: 1fr;
      }
    }
    .dojo-game-panel {
      display: none;
      background: rgba(19, 13, 22, 0.92);
      border: 1px solid rgba(255, 158, 198, 0.16);
      border-radius: 16px;
      padding: 16px;
    }
    .dojo-game-panel.active {
      display: block;
    }
    .dojo-hud {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: rgba(34, 24, 38, 0.92);
      border: 1px solid rgba(255, 158, 198, 0.14);
      padding: 12px 16px;
      border-radius: 14px;
      margin-bottom: 12px;
    }
    .dojo-stats-inline {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 0.95rem;
    }
    .dojo-start-btn {
      appearance: none;
      border: none;
      background: linear-gradient(135deg, #ff79ac, #e04882);
      color: #fff;
      font-weight: 700;
      padding: 9px 20px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(255, 111, 165, 0.3);
    }
    .dojo-start-btn:hover {
      filter: brightness(1.06);
    }
    .dojo-desc {
      margin: 0 0 12px;
      font-size: 0.9rem;
      color: #d6c2ce;
    }
    .dojo-arena {
      position: relative;
      width: 100%;
      height: 320px;
      border-radius: 16px;
      border: 1px dashed rgba(255, 158, 198, 0.28);
      background: radial-gradient(circle at top, rgba(255, 122, 173, 0.12), rgba(16, 11, 19, 0.96));
      overflow: hidden;
      user-select: none;
    }
    .target-item {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(45, 29, 52, 0.85);
      color: #fff;
      font-size: 1.45rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
      transition: transform 0.1s ease;
    }
    .target-item:active {
      transform: translate(-50%, -50%) scale(0.88);
    }
    .daruma-pad {
      width: 100%;
      height: 260px;
      border-radius: 16px;
      border: 2px solid rgba(255, 158, 198, 0.25);
      background: linear-gradient(145deg, #2b1a2f, #19101d);
      color: #ffeaf3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 1.15rem;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.12s ease, transform 0.1s ease, border-color 0.12s ease;
      user-select: none;
    }
    .daruma-pad.ready {
      background: linear-gradient(145deg, #ffd166, #f4a226);
      color: #1f1306;
      border-color: #fff3b0;
      box-shadow: 0 0 28px rgba(255, 209, 102, 0.45);
    }
    .memory-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 500px) {
      .memory-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .memory-card {
      height: 76px;
      border-radius: 12px;
      border: 1px solid rgba(255, 158, 198, 0.24);
      background: rgba(36, 24, 41, 0.92);
      color: #ff9ec6;
      font-size: 1.35rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.14s ease, background 0.2s ease, border-color 0.2s ease;
    }
    .memory-card.revealed,
    .memory-card.matched {
      background: rgba(255, 121, 172, 0.22);
      border-color: #ff88b8;
      color: #fff;
    }
    .memory-card.matched {
      background: rgba(74, 222, 128, 0.2);
      border-color: #4ade80;
    }
    .torii-basket {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      padding: 8px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, #ff5e62, #ff9966);
      color: #fff;
      font-weight: 700;
      font-size: 0.95rem;
      box-shadow: 0 8px 20px rgba(255, 94, 98, 0.4);
      pointer-events: none;
    }
    .shinobi-pad-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 10px;
    }
    .shinobi-btn {
      height: 92px;
      border-radius: 14px;
      border: 1px solid rgba(255, 158, 198, 0.24);
      background: rgba(35, 23, 40, 0.92);
      color: #fff;
      font-size: 1.25rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.15s ease, box-shadow 0.15s ease;
    }
    .shinobi-btn.flash {
      background: linear-gradient(135deg, #ff79ac, #ffd166);
      color: #1a101d;
      transform: scale(0.98);
      box-shadow: 0 0 22px rgba(255, 158, 198, 0.55);
    }
    .dojo-lb-card {
      background: rgba(19, 13, 22, 0.92);
      border: 1px solid rgba(255, 158, 198, 0.16);
      border-radius: 16px;
      padding: 16px;
    }
    .dojo-lb-list {
      list-style: none;
      padding: 0;
      margin: 12px 0 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .dojo-lb-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 9px 12px;
      border-radius: 10px;
      background: rgba(35, 24, 40, 0.85);
      font-size: 0.9rem;
    }
    .dojo-player-input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 8px;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 158, 198, 0.25);
      background: rgba(31, 21, 36, 0.95);
      color: #fff;
      font-size: 0.9rem;
    }
  `;
  document.head.appendChild(style);
}

function buildDojoGamesUI() {
  injectDojoStyles();

  let host =
    document.getElementById("dojo-games") ||
    document.querySelector("[data-dojo-games]") ||
    document.querySelector("#games .container") ||
    document.querySelector(".games-section");

  if (!host) {
    host = document.createElement("section");
    host.id = "dojo-games";
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(host, footer);
    } else {
      document.body.appendChild(host);
    }
  }

  host.innerHTML = `
    <div class="dojo-shell">
      <div class="dojo-tabs" role="tablist" aria-label="Pilih Mini Game">
        <button type="button" class="dojo-tab-btn active" data-game="sakura">1. Sakura Slash</button>
        <button type="button" class="dojo-tab-btn" data-game="reflex">2. Daruma Reflex</button>
        <button type="button" class="dojo-tab-btn" data-game="memory">3. Kanji Code Match</button>
        <button type="button" class="dojo-tab-btn" data-game="torii">4. Torii Catch</button>
        <button type="button" class="dojo-tab-btn" data-game="shinobi">5. Shinobi Sequence</button>
      </div>

      <div class="dojo-grid-layout">
        <div>
          <!-- GAME 1: SAKURA SLASH -->
          <div id="game-sakura" class="dojo-game-panel active">
            <div class="dojo-hud">
              <div class="dojo-stats-inline">
                <span>Skor: <strong id="sakura-score">0</strong></span>
                <span>Waktu: <strong id="sakura-time">20</strong>s</span>
              </div>
              <button type="button" id="btn-start-sakura" class="dojo-start-btn">Mulai</button>
            </div>
            <p class="dojo-desc">Klik kelopak Sakura (🌸 +10) dan bintang (★ +25) sebelum hilang. Hindari bom (💣 -15)!</p>
            <div id="sakura-arena" class="dojo-arena"></div>
          </div>

          <!-- GAME 2: DARUMA REFLEX -->
          <div id="game-reflex" class="dojo-game-panel">
            <div class="dojo-hud">
              <div class="dojo-stats-inline">
                <span>Ronde: <strong id="reflex-round">0/5</strong></span>
                <span>Rata-rata: <strong id="reflex-avg">-</strong> ms</span>
              </div>
              <button type="button" id="btn-start-reflex" class="dojo-start-btn">Mulai</button>
            </div>
            <p class="dojo-desc">Tunggu panel berubah menjadi warna EMAS, lalu klik secepat mungkin selama 5 ronde!</p>
            <button type="button" id="daruma-pad" class="daruma-pad">
              <span id="daruma-text">Klik "Mulai" untuk menguji refleks</span>
            </button>
          </div>

          <!-- GAME 3: KANJI CODE MATCH -->
          <div id="game-memory" class="dojo-game-panel">
            <div class="dojo-hud">
              <div class="dojo-stats-inline">
                <span>Pasangan: <strong id="memory-pairs">0/6</strong></span>
                <span>Langkah: <strong id="memory-moves">0</strong></span>
              </div>
              <button type="button" id="btn-start-memory" class="dojo-start-btn">Acak Ulang</button>
            </div>
            <p class="dojo-desc">Cocokkan 6 pasang simbol Kanji &amp; Kode seefisien mungkin untuk skor tertinggi.</p>
            <div id="memory-grid" class="memory-grid"></div>
          </div>

          <!-- GAME 4: TORII CATCH -->
          <div id="game-torii" class="dojo-game-panel">
            <div class="dojo-hud">
              <div class="dojo-stats-inline">
                <span>Skor: <strong id="torii-score">0</strong></span>
                <span>Waktu: <strong id="torii-time">20</strong>s</span>
              </div>
              <button type="button" id="btn-start-torii" class="dojo-start-btn">Mulai</button>
            </div>
            <p class="dojo-desc">Gerakkan kursor/jari di dalam arena untuk menangkap Lampion (🏮 +15) &amp; Onigiri (🍙 +10), hindari Oni (👹 -15)!</p>
            <div id="torii-arena" class="dojo-arena">
              <div id="torii-basket" class="torii-basket">⛩️ Keranjang</div>
            </div>
          </div>

          <!-- GAME 5: SHINOBI SEQUENCE -->
          <div id="game-shinobi" class="dojo-game-panel">
            <div class="dojo-hud">
              <div class="dojo-stats-inline">
                <span>Skor: <strong id="shinobi-score">0</strong></span>
                <span>Level: <strong id="shinobi-level">0</strong></span>
              </div>
              <button type="button" id="btn-start-shinobi" class="dojo-start-btn">Mulai</button>
            </div>
            <p id="shinobi-status" class="dojo-desc">Perhatikan urutan segel yang menyala, lalu ulangi dengan urutan yang sama!</p>
            <div id="shinobi-pad-grid" class="shinobi-pad-grid">
              <button type="button" class="shinobi-btn" data-pad="0">🔥 Hi (Api)</button>
              <button type="button" class="shinobi-btn" data-pad="1">💧 Mizu (Air)</button>
              <button type="button" class="shinobi-btn" data-pad="2">⚡ Kaminari (Petir)</button>
              <button type="button" class="shinobi-btn" data-pad="3">🍃 Kaze (Angin)</button>
            </div>
          </div>
        </div>

        <!-- SIDEBAR LEADERBOARD -->
        <aside class="dojo-lb-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong id="lb-game-label">Game: Sakura Slash (Poin)</strong>
            <span id="lb-status" style="font-size:0.75rem;color:#ff9ec6;">● LOCAL</span>
          </div>
          <div style="margin-top:8px;font-size:0.88rem;color:#e4d2dc;">
            Rekor Pribadi: <strong id="personal-best">0</strong> pts
          </div>
          <input
            type="text"
            id="player-name"
            class="dojo-player-input"
            placeholder="Nama pemain (opsional)"
            maxlength="20"
          />
          <ul id="leaderboard-list" class="dojo-lb-list"></ul>
        </aside>
      </div>
    </div>
  `;

  lbList = document.getElementById("leaderboard-list");
  lbGameLabel = document.getElementById("lb-game-label");
  personalBestEl = document.getElementById("personal-best");
  playerNameInput = document.getElementById("player-name");
  lbStatus = document.getElementById("lb-status");

  playerNameInput?.addEventListener("input", () => fetchLeaderboard(currentGame));

  document.querySelectorAll(".dojo-tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextGame = tab.dataset.game;
      if (!nextGame) return;
      playKotoTone(587.33);
      document.querySelectorAll(".dojo-tab-btn").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".dojo-game-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      currentGame = nextGame;
      document.getElementById(`game-${currentGame}`)?.classList.add("active");
      fetchLeaderboard(currentGame);
    });
  });
}

buildDojoGamesUI();

// ==========================================
// GAME 1: SAKURA SLASH
// ==========================================
const sakuraArena = document.getElementById("sakura-arena");
const sakuraScoreEl = document.getElementById("sakura-score");
const sakuraTimeEl = document.getElementById("sakura-time");
let sakuraTimer = null;
let spawnTimer = null;
let sakuraTimeouts = [];
let sakuraScore = 0;
let sakuraActive = false;

function stopSakuraTimers() {
  clearInterval(sakuraTimer);
  clearInterval(spawnTimer);
  sakuraTimer = null;
  spawnTimer = null;
  sakuraTimeouts.forEach((id) => clearTimeout(id));
  sakuraTimeouts = [];
}

document.getElementById("btn-start-sakura")?.addEventListener("click", () => {
  if (!sakuraArena) return;
  stopSakuraTimers();
  sakuraArena.innerHTML = "";
  sakuraScore = 0;
  sakuraActive = true;
  let timeLeft = 20;
  if (sakuraScoreEl) sakuraScoreEl.textContent = "0";
  if (sakuraTimeEl) sakuraTimeEl.textContent = "20";
  playKotoTone(659.25);

  spawnTimer = setInterval(() => {
    if (!sakuraActive || !sakuraArena) return;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "target-item";
    const roll = Math.random();
    let symbol = "🌸";
    let pts = 10;
    if (roll > 0.78) {
      symbol = "★";
      pts = 25;
    } else if (roll < 0.22) {
      symbol = "💣";
      pts = -15;
    }
    el.textContent = symbol;
    el.style.left = `${10 + Math.random() * 80}%`;
    el.style.top = `${14 + Math.random() * 72}%`;

    el.addEventListener("click", () => {
      if (!sakuraActive) return;
      sakuraScore = Math.max(0, sakuraScore + pts);
      if (sakuraScoreEl) sakuraScoreEl.textContent = String(sakuraScore);
      playKotoTone(pts > 0 ? 783.99 : 220);
      el.remove();
    });

    sakuraArena.appendChild(el);
    const removeId = setTimeout(() => el.remove(), 1350);
    sakuraTimeouts.push(removeId);
  }, 520);

  sakuraTimer = setInterval(async () => {
    timeLeft -= 1;
    if (sakuraTimeEl) sakuraTimeEl.textContent = String(Math.max(0, timeLeft));
    if (timeLeft <= 0) {
      sakuraActive = false;
      stopSakuraTimers();
      sakuraArena.innerHTML = `<div style="padding:28px;text-align:center;">Selesai! Skor akhir: <strong>${sakuraScore}</strong></div>`;
      await submitScore("sakura", sakuraScore);
    }
  }, 1000);
});

// ==========================================
// GAME 2: DARUMA REFLEX
// ==========================================
const darumaPad = document.getElementById("daruma-pad");
const darumaText = document.getElementById("daruma-text");
const reflexRoundEl = document.getElementById("reflex-round");
const reflexAvgEl = document.getElementById("reflex-avg");

let reflexActive = false;
let darumaReady = false;
let signalTime = 0;
let reflexRound = 0;
let times = [];
let waitTimeout = null;

function scheduleDarumaRound() {
  clearTimeout(waitTimeout);
  darumaReady = false;
  darumaPad?.classList.remove("ready");
  if (darumaText) darumaText.textContent = "Tunggu warna EMAS...";
  const delay = 900 + Math.random() * 1600;
  waitTimeout = setTimeout(() => {
    if (!reflexActive) return;
    darumaReady = true;
    signalTime = performance.now();
    darumaPad?.classList.add("ready");
    if (darumaText) darumaText.textContent = "KLIK SEKARANG! (金)";
    playKotoTone(880, 0.1);
  }, delay);
}

document.getElementById("btn-start-reflex")?.addEventListener("click", () => {
  clearTimeout(waitTimeout);
  reflexActive = true;
  reflexRound = 0;
  times = [];
  if (reflexRoundEl) reflexRoundEl.textContent = "0/5";
  if (reflexAvgEl) reflexAvgEl.textContent = "-";
  playKotoTone(587.33, 0.12);
  scheduleDarumaRound();
});

darumaPad?.addEventListener("click", async () => {
  if (!reflexActive) return;
  if (!darumaReady) {
    playKotoTone(220, 0.12);
    if (darumaText) darumaText.textContent = "Terlalu cepat! Mengulang ronde...";
    scheduleDarumaRound();
    return;
  }
  darumaReady = false;
  darumaPad.classList.remove("ready");
  const ms = Math.max(1, Math.round(performance.now() - signalTime));
  times.push(ms);
  reflexRound += 1;
  if (reflexRoundEl) reflexRoundEl.textContent = `${reflexRound}/5`;
  const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
  if (reflexAvgEl) reflexAvgEl.textContent = String(avg);
  playKotoTone(659.25);

  if (reflexRound >= 5) {
    reflexActive = false;
    clearTimeout(waitTimeout);
    if (darumaText) darumaText.textContent = `Selesai! Rata-rata ${avg} ms`;
    const score = Math.max(20, Math.round(60000 / Math.max(120, avg)));
    await submitScore("reflex", score);
  } else {
    scheduleDarumaRound();
  }
});

// ==========================================
// GAME 3: KANJI CODE MATCH
// ==========================================
const memoryGrid = document.getElementById("memory-grid");
const memoryPairsEl = document.getElementById("memory-pairs");
const memoryMovesEl = document.getElementById("memory-moves");
const SYMBOLS = ["侍", "桜", "雷", "{ }", "</>", "AI"];
let flipped = [];
let matchedCount = 0;
let moves = 0;
let memoryLock = false;
let memoryResetTimeout = null;

function initMemoryGame() {
  if (!memoryGrid) return;
  clearTimeout(memoryResetTimeout);
  const deck = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
  flipped = [];
  matchedCount = 0;
  moves = 0;
  memoryLock = false;
  if (memoryPairsEl) memoryPairsEl.textContent = "0/6";
  if (memoryMovesEl) memoryMovesEl.textContent = "0";
  memoryGrid.innerHTML = "";

  deck.forEach((sym) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.textContent = "？";
    card.dataset.sym = sym;

    card.addEventListener("click", async () => {
      if (
        memoryLock ||
        card.classList.contains("revealed") ||
        card.classList.contains("matched") ||
        flipped.length >= 2
      ) return;

      card.classList.add("revealed");
      card.textContent = sym;
      flipped.push(card);
      playKotoTone(587.33, 0.1);

      if (flipped.length === 2) {
        memoryLock = true;
        moves += 1;
        if (memoryMovesEl) memoryMovesEl.textContent = String(moves);
        const [a, b] = flipped;
        if (a.dataset.sym === b.dataset.sym) {
          a.classList.add("matched");
          b.classList.add("matched");
          matchedCount += 1;
          if (memoryPairsEl) memoryPairsEl.textContent = `${matchedCount}/6`;
          flipped = [];
          memoryLock = false;

          if (matchedCount === SYMBOLS.length) {
            const score = Math.max(30, 240 - moves * 10);
            playKotoTone(880, 0.22);
            await submitScore("memory", score);
          }
        } else {
          memoryResetTimeout = setTimeout(() => {
            a.classList.remove("revealed");
            b.classList.remove("revealed");
            a.textContent = "？";
            b.textContent = "？";
            flipped = [];
            memoryLock = false;
          }, 550);
        }
      }
    });

    memoryGrid.appendChild(card);
  });
}

document.getElementById("btn-start-memory")?.addEventListener("click", () => {
  playKotoTone(659.25, 0.12);
  initMemoryGame();
});

// ==========================================
// GAME 4: TORII CATCH
// ==========================================
const toriiArena = document.getElementById("torii-arena");
const toriiBasket = document.getElementById("torii-basket");
const toriiScoreEl = document.getElementById("torii-score");
const toriiTimeEl = document.getElementById("torii-time");
let toriiTimer = null;
let toriiDropInterval = null;
let toriiActive = false;
let toriiScore = 0;
let basketPercent = 50;

function setBasketPosition(pct) {
  basketPercent = Math.max(12, Math.min(88, pct));
  if (toriiBasket) {
    toriiBasket.style.left = `${basketPercent}%`;
  }
}

function updateBasketFromClientX(clientX) {
  if (!toriiArena) return;
  const rect = toriiArena.getBoundingClientRect();
  if (!rect.width) return;
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setBasketPosition(pct);
}

toriiArena?.addEventListener("mousemove", (e) => {
  updateBasketFromClientX(e.clientX);
});

toriiArena?.addEventListener("touchmove", (e) => {
  if (e.touches && e.touches[0]) {
    updateBasketFromClientX(e.touches[0].clientX);
  }
}, { passive: true });

function stopToriiLoops() {
  clearInterval(toriiTimer);
  clearInterval(toriiDropInterval);
  toriiTimer = null;
  toriiDropInterval = null;
  toriiArena?.querySelectorAll(".torii-falling").forEach((n) => n.remove());
}

document.getElementById("btn-start-torii")?.addEventListener("click", () => {
  if (!toriiArena) return;
  stopToriiLoops();
  toriiScore = 0;
  toriiActive = true;
  let timeLeft = 20;
  setBasketPosition(50);
  if (toriiScoreEl) toriiScoreEl.textContent = "0";
  if (toriiTimeEl) toriiTimeEl.textContent = "20";
  playKotoTone(659.25, 0.14);

  toriiDropInterval = setInterval(() => {
    if (!toriiActive || !toriiArena) return;
    const item = document.createElement("div");
    item.className = "torii-falling";
    const roll = Math.random();
    let icon = "🏮";
    let pts = 15;
    if (roll < 0.25) {
      icon = "👹";
      pts = -15;
    } else if (roll < 0.55) {
      icon = "🍙";
      pts = 10;
    }
    item.textContent = icon;
    item.style.position = "absolute";
    item.style.left = `${10 + Math.random() * 80}%`;
    item.style.top = "8px";
    item.style.transform = "translateX(-50%)";
    item.style.fontSize = "1.4rem";
    item.style.pointerEvents = "none";
    toriiArena.appendChild(item);

    let yPx = 8;
    const fallStep = setInterval(() => {
      if (!toriiActive || !toriiArena.contains(item)) {
        clearInterval(fallStep);
        item.remove();
        return;
      }
      yPx += 6;
      item.style.top = `${yPx}px`;

      const arenaH = toriiArena.clientHeight || 320;
      const itemLeftPct = parseFloat(item.style.left) || 50;
      if (yPx >= arenaH - 54 && yPx <= arenaH - 18) {
        if (Math.abs(itemLeftPct - basketPercent) <= 13) {
          toriiScore = Math.max(0, toriiScore + pts);
          if (toriiScoreEl) toriiScoreEl.textContent = String(toriiScore);
          playKotoTone(pts > 0 ? 783.99 : 220, 0.1);
          clearInterval(fallStep);
          item.remove();
          return;
        }
      }

      if (yPx > arenaH + 16) {
        clearInterval(fallStep);
        item.remove();
      }
    }, 30);
  }, 620);

  toriiTimer = setInterval(async () => {
    timeLeft -= 1;
    if (toriiTimeEl) toriiTimeEl.textContent = String(Math.max(0, timeLeft));
    if (timeLeft <= 0) {
      toriiActive = false;
      stopToriiLoops();
      await submitScore("torii", toriiScore);
    }
  }, 1000);
});

// ==========================================
// GAME 5: SHINOBI SEQUENCE
// ==========================================
const shinobiScoreEl = document.getElementById("shinobi-score");
const shinobiLevelEl = document.getElementById("shinobi-level");
const shinobiStatusEl = document.getElementById("shinobi-status");
const shinobiButtons = Array.from(document.querySelectorAll(".shinobi-btn"));

let shinobiSequence = [];
let shinobiPlayerStep = 0;
let shinobiScore = 0;
let shinobiShowing = false;
let shinobiPlaying = false;
let shinobiTimeouts = [];

function clearShinobiTimeouts() {
  shinobiTimeouts.forEach((id) => clearTimeout(id));
  shinobiTimeouts = [];
}

function flashShinobiPad(idx, freq = 659.25) {
  const btn = shinobiButtons[idx];
  if (!btn) return;
  btn.classList.add("flash");
  playKotoTone(freq, 0.16);
  const id = setTimeout(() => btn.classList.remove("flash"), 280);
  shinobiTimeouts.push(id);
}

function playShinobiSequence() {
  shinobiShowing = true;
  shinobiPlayerStep = 0;
  if (shinobiStatusEl) shinobiStatusEl.textContent = "Perhatikan urutan segel...";
  const freqs = [523.25, 587.33, 659.25, 783.99];

  shinobiSequence.forEach((padIdx, i) => {
    const t = setTimeout(() => {
      flashShinobiPad(padIdx, freqs[padIdx] || 659.25);
      if (i === shinobiSequence.length - 1) {
        const doneId = setTimeout(() => {
          shinobiShowing = false;
          if (shinobiStatusEl) shinobiStatusEl.textContent = "Giliranmu! Ulangi urutannya.";
        }, 340);
        shinobiTimeouts.push(doneId);
      }
    }, (i + 1) * 580);
    shinobiTimeouts.push(t);
  });
}

function startShinobiRound() {
  shinobiSequence.push(Math.floor(Math.random() * 4));
  if (shinobiLevelEl) shinobiLevelEl.textContent = String(shinobiSequence.length);
  playShinobiSequence();
}

document.getElementById("btn-start-shinobi")?.addEventListener("click", () => {
  clearShinobiTimeouts();
  shinobiSequence = [];
  shinobiPlayerStep = 0;
  shinobiScore = 0;
  shinobiPlaying = true;
  if (shinobiScoreEl) shinobiScoreEl.textContent = "0";
  if (shinobiLevelEl) shinobiLevelEl.textContent = "0";
  startShinobiRound();
});

shinobiButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (!shinobiPlaying || shinobiShowing) return;
    const padIdx = Number(btn.dataset.pad);
    const freqs = [523.25, 587.33, 659.25, 783.99];
    flashShinobiPad(padIdx, freqs[padIdx] || 659.25);

    if (padIdx !== shinobiSequence[shinobiPlayerStep]) {
      shinobiPlaying = false;
      clearShinobiTimeouts();
      playKotoTone(196, 0.25);
      if (shinobiStatusEl) {
        shinobiStatusEl.textContent = `Salah urutan! Permainan selesai dengan skor ${shinobiScore}.`;
      }
      await submitScore("shinobi", shinobiScore);
      return;
    }

    shinobiPlayerStep += 1;
    if (shinobiPlayerStep >= shinobiSequence.length) {
      shinobiScore += shinobiSequence.length * 15;
      if (shinobiScoreEl) shinobiScoreEl.textContent = String(shinobiScore);
      const nextId = setTimeout(() => {
        if (shinobiPlaying) startShinobiRound();
      }, 450);
      shinobiTimeouts.push(nextId);
    }
  });
});

initMemoryGame();
fetchLeaderboard(currentGame);