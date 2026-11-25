const STORAGE_KEY = "startech_pretotype_reponses";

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
    intention: String(data.get("intention") || ""),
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
  const headers = ["date", "profil", "intention", "commentaire"];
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
  a.download = "pretotype-sondage.local.csv";
  a.click();
  URL.revokeObjectURL(url);
});
