const STORAGE_KEY = "startech_velo_pretotype_v2";

// --- 1. Simulateur interactif du bloc feu stop + clignotants ---
const leftEl = document.getElementById("turn-left");
const rightEl = document.getElementById("turn-right");
const stopEl = document.getElementById("stop-light");
const stopLabel = document.getElementById("stop-label");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const btnBrake = document.getElementById("btn-brake");

let activeBlink = null;
let blinkTimer = null;
let blinkOn = false;

function stopBlinking() {
  if (blinkTimer) clearInterval(blinkTimer);
  blinkTimer = null;
  activeBlink = null;
  blinkOn = false;
  leftEl?.classList.remove("active");
  rightEl?.classList.remove("active");
  btnLeft?.classList.remove("on");
  btnRight?.classList.remove("on");
}

function toggleBlink(side) {
  if (activeBlink === side) {
    stopBlinking();
    return;
  }
  stopBlinking();
  activeBlink = side;
  const target = side === "left" ? leftEl : rightEl;
  const btn = side === "left" ? btnLeft : btnRight;
  btn?.classList.add("on");
  blinkOn = true;
  target?.classList.add("active");
  blinkTimer = setInterval(() => {
    blinkOn = !blinkOn;
    target?.classList.toggle("active", blinkOn);
  }, 420);
}

btnLeft?.addEventListener("click", () => toggleBlink("left"));
btnRight?.addEventListener("click", () => toggleBlink("right"));
btnBrake?.addEventListener("click", () => {
  const braking = stopEl?.classList.toggle("braking");
  btnBrake.classList.toggle("on", Boolean(braking));
  if (stopLabel) stopLabel.textContent = braking ? "FREINAGE !" : "POSITION";
});

// --- 2. Formulaire sondage prétotype (stockage local uniquement) ---
const form = document.getElementById("pretotype-form");
const statusEl = document.getElementById("form-status");
const exportBtn = document.getElementById("export-csv");

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const entries = loadEntries();
  entries.push({
    date: new Date().toISOString(),
    profil: String(data.get("profil") || ""),
    version: String(data.get("version") || ""),
    prix_max: String(data.get("prix_max") || ""),
    commentaire: String(data.get("commentaire") || "").replace(/\r?\n/g, " "),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  form.reset();
  if (statusEl) {
    statusEl.textContent = `Essai enregistré localement (${entries.length} réponse(s) au total).`;
  }
});

exportBtn?.addEventListener("click", () => {
  const entries = loadEntries();
  if (!entries.length) {
    if (statusEl) statusEl.textContent = "Aucune réponse enregistrée pour le moment.";
    return;
  }
  const headers = ["date", "profil", "version", "prix_max", "commentaire"];
  const rows = [
    headers.join(";"),
    ...entries.map((row) =>
      headers.map((h) => `"${String(row[h] || "").replace(/"/g, '""')}"`).join(";")
    ),
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pretotype-velo-sondage.local.csv";
  a.click();
  URL.revokeObjectURL(url);
});
