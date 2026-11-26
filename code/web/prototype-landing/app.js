import { CATALOG, computeConfiguration } from "./config.js";
import { createProductStage } from "./scene3d.js";

const STORAGE_KEY = "startech_velo_pretotype_v2";
const euroFmt = new Intl.NumberFormat("fr-BE", { maximumFractionDigits: 0 });
const decFmt = new Intl.NumberFormat("fr-BE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// --- État global du Studio & Configurateur ---
const appState = {
  modules: new Set(), // État initial : Base seule (49 € TTC)
  braking: false,
  turnSignal: null, // null | "left" | "right"
  exploded: false,
  pouchXray: false,
  lighting: "night", // "night" | "studio"
  motionPaused: false,
  userEditedPriceMax: false,
};

let stageApi = null;

// --- Références DOM ---
const els = {
  canvasHost: document.getElementById("scene-canvas-host"),
  fallbackHost: document.getElementById("scene-fallback-host"),
  renderBadge: document.getElementById("render-mode-badge"),
  activeModulesHud: document.getElementById("active-modules-hud"),
  signalStatusPill: document.getElementById("signal-status-pill"),

  // Contrôles de scène 3D
  btnBrake: document.getElementById("btn-brake"),
  btnLeft: document.getElementById("btn-left"),
  btnRight: document.getElementById("btn-right"),
  btnXray: document.getElementById("btn-xray"),
  btnExplode: document.getElementById("btn-explode"),
  btnLighting: document.getElementById("btn-lighting"),
  btnResetCam: document.getElementById("btn-reset-cam"),
  btnPauseMotion: document.getElementById("btn-pause-motion"),

  // Compteurs temps réel
  tierName: document.getElementById("config-tier-name"),
  bundleBadge: document.getElementById("bundle-badge"),
  priceStruck: document.getElementById("price-struck"),
  totalPrice: document.getElementById("total-price"),
  gpsSubNote: document.getElementById("gps-sub-note"),
  totalWeight: document.getElementById("total-weight"),
  weightSub: document.getElementById("weight-sub"),
  totalAutonomy: document.getElementById("total-autonomy"),
  totalSavings: document.getElementById("total-savings"),
  savingsContext: document.getElementById("savings-context"),

  // Modale fiche technique
  specsDialog: document.getElementById("specs-dialog"),
  openSpecsBtn: document.getElementById("open-specs-btn"),
  specsCloseBtn: document.getElementById("specs-close-btn"),
  specsSummaryList: document.getElementById("specs-summary-list"),
  specsSummaryTotal: document.getElementById("specs-summary-total"),
  specsWeightDetail: document.getElementById("specs-weight-detail"),
  specsPhysicsMetrics: document.getElementById("specs-physics-metrics"),
  specsPhysicsNote: document.getElementById("specs-physics-note"),

  // Formulaire Sondage Vague 2
  form: document.getElementById("pretotype-form"),
  surveySummary: document.getElementById("survey-config-summary"),
  surveyVersion: document.getElementById("survey-version"),
  surveyModulesInput: document.getElementById("survey-modules-hidden"),
  surveyPriceInput: document.getElementById("survey-price-hidden"),
  prixMaxInput: document.getElementById("prix-max"),
  formStatus: document.getElementById("form-status"),
  exportBtn: document.getElementById("export-csv"),
  savedCountBadge: document.getElementById("saved-count-badge"),
};

// --- Annonceur live unique (accessible-error-announcement + live feedback) ---
const politeAnnouncer = document.createElement("div");
politeAnnouncer.setAttribute("aria-live", "polite");
politeAnnouncer.className = "visually-hidden";
document.body.append(politeAnnouncer);

let announceTimer = 0;
let announcedField = null;

function announcePolite(message, delayMs = 200) {
  window.clearTimeout(announceTimer);
  politeAnnouncer.textContent = "";
  announceTimer = window.setTimeout(() => {
    politeAnnouncer.textContent = message;
  }, delayMs);
}

// =============================================================================
// 1. SYNCHRONISATION CONFIGURATEUR ↔ 3D ↔ SONDAGE V2
// =============================================================================
function syncCheckboxesFromState() {
  for (const mod of CATALOG.modules) {
    const input = document.getElementById(mod.inputId);
    if (input) {
      input.checked = appState.modules.has(mod.id);
    }
    const statusText = document.querySelector(`[data-module-state="${mod.id}"]`);
    if (statusText) {
      const on = appState.modules.has(mod.id);
      statusText.textContent = on ? "✓ Monté" : "+ Ajouter";
    }
  }
}

function updateSignalButtonsUi() {
  els.btnBrake?.setAttribute("aria-pressed", String(appState.braking));
  els.btnLeft?.setAttribute("aria-pressed", String(appState.turnSignal === "left"));
  els.btnRight?.setAttribute("aria-pressed", String(appState.turnSignal === "right"));
  els.btnXray?.setAttribute("aria-pressed", String(appState.pouchXray));
  els.btnExplode?.setAttribute("aria-pressed", String(appState.exploded));
  els.btnLighting?.setAttribute("aria-pressed", String(appState.lighting === "studio"));

  if (els.btnLighting) {
    els.btnLighting.textContent =
      appState.lighting === "studio" ? "☀ Studio Clair" : "☾ Studio Nuit";
  }
  if (els.btnExplode) {
    els.btnExplode.textContent = appState.exploded ? "Assemblage compact" : "Vue éclatée";
  }
  if (els.btnPauseMotion) {
    // Pas d'aria-pressed quand le libellé change (motion / WCAG 2.2.2)
    els.btnPauseMotion.textContent = appState.motionPaused ? "▶ Reprendre anim." : "⏸ Pause anim.";
  }

  // Pilule de télémétrie lumineuse sur la scène 3D
  if (els.signalStatusPill) {
    const tokens = [];
    if (appState.braking) tokens.push("FREINAGE STOP");
    else tokens.push("POSITION · 4 LED");
    if (appState.turnSignal === "left") tokens.push("◄ CLIGNO G");
    if (appState.turnSignal === "right") tokens.push("CLIGNO D ►");
    if (appState.pouchXray) tokens.push("VUE INTÉRIEURE");
    if (appState.modules.has("gps")) tokens.push("GNSS ARMÉ");
    els.signalStatusPill.textContent = tokens.join(" · ");
    els.signalStatusPill.dataset.braking = String(appState.braking);
  }
}

function updateSpecsDialogContent(cfg) {
  if (!els.specsSummaryList || !els.specsSummaryTotal) return;
  const rows = [
    `<li><strong>${CATALOG.base.name}</strong> — ${CATALOG.base.priceTtc} € · ${CATALOG.base.weightGrams} g · ${CATALOG.base.autonomyHours} h</li>`,
    ...cfg.activeModules.map(
      (m) =>
        `<li><strong>${m.name}</strong> — +${m.priceTtc} € · +${m.weightGrams} g${
          m.subscriptionNote ? ` <em>(${m.subscriptionNote})</em>` : ""
        }</li>`
    ),
  ];
  els.specsSummaryList.innerHTML = rows.join("");

  const discountHtml =
    cfg.bundleDiscountTtc > 0
      ? ` <span class="badge-discount">Remise Pack Pro -${cfg.bundleDiscountTtc} € incluse</span>`
      : "";
  els.specsSummaryTotal.innerHTML = `Total configuré : <strong>${euroFmt.format(
    cfg.finalPriceTtc
  )} € TTC</strong> · <strong>${cfg.totalWeightGrams} g</strong> à vide · ~${
    cfg.totalAutonomyHours
  } h${discountHtml}`;

  if (els.specsWeightDetail) {
    els.specsWeightDetail.textContent = cfg.loadedWeightGrams
      ? `Masse à vide : ${cfg.totalWeightGrams} g · Masse indicative chargée : ~${cfg.loadedWeightGrams} g (pochette + chambre à air, démonte-pneus & CO2 ~${CATALOG.pouchLoadedExtraGrams} g).`
      : `Masse sur tige de selle : ${cfg.totalWeightGrams} g (sans sacoche).`;
  }

  if (els.specsPhysicsMetrics && els.specsPhysicsNote) {
    const empty = cfg.climbImpactEmpty;
    const loaded = cfg.climbImpactLoaded;
    const amateurExtra = loaded
      ? `Chargé (~${loaded.weightGrams} g) : +${decFmt.format(loaded.amateurSec)} s`
      : `+${decFmt.format(empty.amateurWatts)} W à 160 W (92 kg)`;
    const proExtra = loaded
      ? `Chargé (~${loaded.weightGrams} g) : +${decFmt.format(loaded.proSec)} s`
      : `+${decFmt.format(empty.proWatts)} W à 380 W (71,8 kg)`;

    els.specsPhysicsMetrics.innerHTML = `
      <div class="physics-cell">
        <span class="physics-cell-label">Amateur · 160 W (${cfg.totalWeightGrams} g)</span>
        <strong class="physics-cell-val">+${decFmt.format(empty.amateurSec)} s</strong>
        <span class="physics-cell-sub">${amateurExtra}</span>
      </div>
      <div class="physics-cell">
        <span class="physics-cell-label">Pro UCI · 380 W (${cfg.totalWeightGrams} g)</span>
        <strong class="physics-cell-val">+${decFmt.format(empty.proSec)} s</strong>
        <span class="physics-cell-sub">${proExtra}</span>
      </div>
    `;
    els.specsPhysicsNote.textContent =
      "Sur 10 km plat (0 %), l'écart reste imperceptible (< 0,31 s amateur / < 0,06 s pro pour 225 g). Le collier rigide court (6 cm vs 18 cm) divise par 3 la flexion et par 9 l'inertie de ballottement en danseuse.";
  }
}

function syncSurveyWithConfiguration(cfg) {
  const activeNames = [CATALOG.base.shortName, ...cfg.activeModules.map((m) => m.shortName)];
  if (els.surveySummary) {
    els.surveySummary.innerHTML = `
      <span class="summary-kicker">Configuration 3D pré-remplie</span>
      <strong>${cfg.tierName} · ${euroFmt.format(cfg.finalPriceTtc)} € TTC</strong>
      <span class="summary-meta">${activeNames.join(" + ")} · ${cfg.totalWeightGrams} g · ~${
      cfg.totalAutonomyHours
    } h</span>
    `;
  }

  if (els.surveyModulesInput) {
    els.surveyModulesInput.value = ["base", ...cfg.activeModules.map((m) => m.id)].join(",");
  }
  if (els.surveyPriceInput) {
    els.surveyPriceInput.value = String(cfg.finalPriceTtc);
  }
  if (els.surveyVersion) {
    els.surveyVersion.value = cfg.surveyVersionCode;
  }
  if (els.prixMaxInput && !appState.userEditedPriceMax) {
    els.prixMaxInput.value = String(cfg.finalPriceTtc);
  }
}

function renderApp() {
  // Si les clignotants ou la pochette sont retirés, couper leurs modes exclusifs
  if (!appState.modules.has("clignotants") && appState.turnSignal) {
    appState.turnSignal = null;
  }
  if (!appState.modules.has("pochette") && appState.pouchXray) {
    appState.pouchXray = false;
  }

  syncCheckboxesFromState();
  const cfg = computeConfiguration(appState.modules);

  // Mise à jour des compteurs temps réel
  if (els.tierName) els.tierName.textContent = cfg.tierName;
  if (els.totalPrice) els.totalPrice.textContent = `${euroFmt.format(cfg.finalPriceTtc)} €`;

  if (els.priceStruck) {
    if (cfg.bundleDiscountTtc > 0) {
      els.priceStruck.hidden = false;
      els.priceStruck.textContent = `${euroFmt.format(cfg.aLaCartePriceTtc)} €`;
    } else {
      els.priceStruck.hidden = true;
    }
  }

  if (els.bundleBadge) {
    if (cfg.bundleDiscountTtc > 0) {
      els.bundleBadge.textContent = `Pack Pro Complet · -${cfg.bundleDiscountTtc} € offerts`;
      els.bundleBadge.dataset.state = "bundle";
    } else if (cfg.activeModules.length === 0) {
      els.bundleBadge.textContent = "À partir de 49 € TTC · Base modulaire";
      els.bundleBadge.dataset.state = "base";
    } else {
      const remaining = CATALOG.modules.length - cfg.activeModules.length;
      els.bundleBadge.textContent =
        remaining === 1
          ? "Plus que 1 module pour débloquer -15 € (Pack Pro 139 €)"
          : `${cfg.activeModules.length} module(s) ajouté(s) · À la carte`;
      els.bundleBadge.dataset.state = "custom";
    }
  }

  if (els.gpsSubNote) {
    els.gpsSubNote.hidden = !cfg.hasGps;
  }

  if (els.totalWeight) els.totalWeight.textContent = `${cfg.totalWeightGrams} g`;
  if (els.weightSub) {
    els.weightSub.textContent = cfg.loadedWeightGrams
      ? `à vide · ~${cfg.loadedWeightGrams} g chargé`
      : "sur tige de selle";
  }
  if (els.totalAutonomy) {
    els.totalAutonomy.textContent = cfg.hasAxs
      ? `${cfg.totalAutonomyHours} h (avec secours AXS)`
      : `${cfg.totalAutonomyHours} h`;
  }
  if (els.totalSavings) {
    els.totalSavings.textContent = `-${euroFmt.format(cfg.savingsVsSeparateTtc)} €`;
  }
  if (els.savingsContext) {
    els.savingsContext.textContent = `vs ~${euroFmt.format(cfg.separateEquivalentTtc)} € séparé`;
  }

  // Chips HUD sur la scène 3D (badge synthèse prix + poids en direct toujours visible sur 1 ligne)
  if (els.activeModulesHud) {
    const summaryLabel = `${cfg.shortTierLabel} ${euroFmt.format(cfg.finalPriceTtc)} € · ${
      cfg.totalWeightGrams
    } g`;
    const chips = [
      `<span class="hud-tag hud-tag-summary">${summaryLabel}</span>`,
      ...cfg.activeModules.map(
        (m) => `<span class="hud-tag hud-tag-${m.accentToken}">+ ${m.shortName}</span>`
      ),
    ];
    els.activeModulesHud.innerHTML = chips.join("");
  }

  // Préréglages actifs
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    const presetKey = btn.dataset.preset;
    const preset = CATALOG.presets[presetKey];
    if (!preset) return;
    const matches =
      preset.modules.length === appState.modules.size &&
      preset.modules.every((id) => appState.modules.has(id));
    btn.setAttribute("aria-pressed", String(matches));
  });

  updateSignalButtonsUi();
  updateSpecsDialogContent(cfg);
  syncSurveyWithConfiguration(cfg);

  // Mettre à jour le rendu 3D / 2.5D
  stageApi?.updateState(appState);
}

// =============================================================================
// 2. ÉVÉNEMENTS DU CONFIGURATEUR ET DES CONTRÔLES 3D
// =============================================================================
for (const mod of CATALOG.modules) {
  const checkbox = document.getElementById(mod.inputId);
  checkbox?.addEventListener("change", () => {
    if (checkbox.checked) {
      appState.modules.add(mod.id);
    } else {
      appState.modules.delete(mod.id);
    }
    renderApp();
    const cfg = computeConfiguration(appState.modules);
    announcePolite(
      `${mod.name} ${checkbox.checked ? "ajouté" : "retiré"}. Total ${cfg.finalPriceTtc} euros TTC, ${cfg.totalWeightGrams} grammes.`
    );
  });
}

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = CATALOG.presets[btn.dataset.preset];
    if (!preset) return;
    appState.modules = new Set(preset.modules);
    if (!appState.modules.has("pochette")) appState.pouchXray = false;
    renderApp();
    if (btn.dataset.scrollStudio === "true") {
      document.getElementById("configurateur")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
    const cfg = computeConfiguration(appState.modules);
    announcePolite(`Configuration ${preset.label} chargée : ${cfg.finalPriceTtc} euros TTC.`);
  });
});

els.btnBrake?.addEventListener("click", () => {
  appState.braking = !appState.braking;
  renderApp();
});

function toggleTurn(side) {
  if (!appState.modules.has("clignotants")) {
    appState.modules.add("clignotants");
    announcePolite("Module Clignotants ajouté (+25 €) pour activer le test directionnel.");
  }
  appState.turnSignal = appState.turnSignal === side ? null : side;
  renderApp();
}

els.btnLeft?.addEventListener("click", () => toggleTurn("left"));
els.btnRight?.addEventListener("click", () => toggleTurn("right"));

els.btnXray?.addEventListener("click", () => {
  if (!appState.modules.has("pochette")) {
    appState.modules.add("pochette");
    appState.pouchXray = true;
    announcePolite("Pochette étanche ajoutée (+20 €) en vue intérieure transparente.");
  } else {
    appState.pouchXray = !appState.pouchXray;
  }
  renderApp();
});

els.btnExplode?.addEventListener("click", () => {
  appState.exploded = !appState.exploded;
  renderApp();
});

els.btnLighting?.addEventListener("click", () => {
  appState.lighting = appState.lighting === "night" ? "studio" : "night";
  renderApp();
});

els.btnResetCam?.addEventListener("click", () => {
  stageApi?.resetCamera();
});

els.btnPauseMotion?.addEventListener("click", () => {
  appState.motionPaused = !appState.motionPaused;
  renderApp();
});

// =============================================================================
// 3. MODALE NATIVE <dialog> + TOP-LAYER EXIT FALLBACK (dialog & animate-to-from-top-layer)
// =============================================================================
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  window.getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = window.getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayerDialog(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => window.setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

if (els.specsDialog) {
  // Fallback Invoker Commands (command / commandfor) quand absent
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    els.openSpecsBtn?.addEventListener("click", () => {
      if (!els.specsDialog.open) els.specsDialog.showModal();
    });
  }

  // Fallback light dismiss (closedby="any") quand absent (ex. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    els.specsDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, els.specsDialog);
    });
    els.specsDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, els.specsDialog)) {
        closeTopLayerDialog(els.specsDialog);
      }
    });
  }

  els.specsDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayerDialog(els.specsDialog);
  });

  els.specsCloseBtn?.addEventListener("click", (event) => {
    event.preventDefault();
    closeTopLayerDialog(els.specsDialog);
  });

  els.specsDialog.addEventListener("close", () => {
    // Réinitialiser returnValue (prévention fuite d'état — guide dialog)
    els.specsDialog.returnValue = "";
  });
}

// =============================================================================
// 4. VALIDATION ACCESSIBLE (:user-invalid + ARIA SYNC + FALLBACK)
// =============================================================================
function linkError(el, shown) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
}

function spokenText(node) {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy
    .querySelectorAll('[role="img"][aria-label]')
    .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
  return copy.textContent.replace(/\s+/g, " ").trim();
}

function announceFieldError(el) {
  const errEl = document.getElementById(el.dataset.error || "");
  if (!errEl) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
  announcedField = el;
  announcePolite(label + spokenText(errEl), 450);
}

function setupFormAccessibility(form) {
  if (!form) return;
  const supportsUserInvalid = window.CSS?.supports?.("selector(:user-invalid)") ?? false;
  const dirtyMap = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncField = (el, shouldAnnounce = false) => {
    if (!el.matches?.("input, select, textarea") || el.type === "hidden") return;
    let isInvalid = false;

    if (supportsUserInvalid) {
      isInvalid = el.matches(":user-invalid");
    } else {
      const st = dirtyMap.get(el);
      isInvalid = Boolean(st?.hasInteracted && st?.hasBlurred && !el.validity.valid);
      el.classList.toggle("user-invalid-fallback", isInvalid);
      el.classList.toggle("user-valid-fallback", Boolean(st?.hasBlurred && el.validity.valid));
    }

    if (isInvalid) {
      if (shouldAnnounce && !announced.has(el)) {
        announceFieldError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        window.clearTimeout(announceTimer);
        politeAnnouncer.textContent = "";
      }
    }
  };

  form.querySelectorAll("input, select, textarea").forEach((el) => {
    if (el.type !== "hidden") el.setAttribute("aria-invalid", "false");
  });

  form.addEventListener(
    "blur",
    (e) => {
      const st = dirtyMap.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirtyMap.set(e.target, st);
      syncField(e.target, true);
    },
    true
  );

  form.addEventListener("input", (e) => {
    const st = dirtyMap.get(e.target) || { hasInteracted: false, hasBlurred: false };
    st.hasInteracted = true;
    dirtyMap.set(e.target, st);
    if (e.target.hasAttribute("aria-invalid")) syncField(e.target, false);
  });

  form.addEventListener(
    "change",
    (e) => {
      const st = dirtyMap.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyMap.set(e.target, st);
      syncField(e.target, true);
    },
    true
  );

  form.addEventListener(
    "invalid",
    (e) => {
      dirtyMap.set(e.target, { hasInteracted: true, hasBlurred: true });
      announced.add(e.target);
      syncField(e.target, false);
    },
    true
  );

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      [...form.elements].forEach((el) => {
        dirtyMap.delete(el);
        el.classList?.remove("user-invalid-fallback", "user-valid-fallback");
        syncField(el, false);
      });
    });
  });
}

// =============================================================================
// 5. SONDAGE PRÉTOTYPE VAGUE 2 (localStorage + Export .local.csv)
// =============================================================================
function loadEntries() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function updateSavedCount() {
  const count = loadEntries().length;
  if (els.savedCountBadge) {
    els.savedCountBadge.textContent =
      count === 0 ? "Aucun essai local" : `${count} essai(s) enregistré(s) localement`;
  }
}

els.prixMaxInput?.addEventListener("input", () => {
  appState.userEditedPriceMax = true;
});

els.form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!els.form.checkValidity()) {
    els.form.reportValidity();
    const firstInvalid = els.form.querySelector(":invalid");
    firstInvalid?.focus();
    return;
  }

  const data = new FormData(els.form);
  const cfg = computeConfiguration(appState.modules);
  const entries = loadEntries();

  entries.push({
    date: new Date().toISOString(),
    profil: String(data.get("profil") || ""),
    version: String(data.get("version") || cfg.surveyVersionCode),
    modules_configures: ["base", ...cfg.activeModules.map((m) => m.id)].join("+"),
    prix_configure_ttc: String(cfg.finalPriceTtc),
    poids_configure_g: String(cfg.totalWeightGrams),
    prix_max: String(data.get("prix_max") || ""),
    commentaire: String(data.get("commentaire") || "").replace(/\r?\n/g, " "),
  });

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  appState.userEditedPriceMax = false;
  els.form.reset();
  renderApp();
  updateSavedCount();

  if (els.formStatus) {
    els.formStatus.textContent = `✓ Avis enregistré localement (${entries.length} réponse(s) au total, stockage navigateur uniquement).`;
    els.formStatus.dataset.tone = "success";
  }
});

els.exportBtn?.addEventListener("click", () => {
  const entries = loadEntries();
  if (!entries.length) {
    if (els.formStatus) {
      els.formStatus.textContent = "ℹ Enregistrez d'abord au moins un essai avant d'exporter le CSV.";
      els.formStatus.dataset.tone = "info";
    }
    return;
  }

  const headers = [
    "date",
    "profil",
    "version",
    "modules_configures",
    "prix_configure_ttc",
    "poids_configure_g",
    "prix_max",
    "commentaire",
  ];
  const rows = [
    headers.join(";"),
    ...entries.map((row) =>
      headers.map((h) => `"${String(row[h] || "").replace(/"/g, '""')}"`).join(";")
    ),
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pretotype-velo-sondage.local.csv";
  link.click();
  URL.revokeObjectURL(url);

  if (els.formStatus) {
    els.formStatus.textContent = `✓ Fichier pretotype-velo-sondage.local.csv téléchargé (${entries.length} ligne(s)).`;
    els.formStatus.dataset.tone = "success";
  }
});

// =============================================================================
// 6. FALLBACK SCROLL-DRIVEN REVEAL (IntersectionObserver uniquement si non supporté)
// =============================================================================
function setupScrollRevealFallback() {
  const supportsViewTimeline = window.CSS?.supports?.(
    "(animation-timeline: view()) and (animation-range: entry)"
  );
  const noReducedMotion = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
  if (supportsViewTimeline || !noReducedMotion) return;

  const targets = document.querySelectorAll(".reveal-card");
  if (!targets.length || !("IntersectionObserver" in window)) return;

  targets.forEach((el) => el.classList.add("reveal-pending"));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14 }
  );
  targets.forEach((el) => observer.observe(el));
}

// =============================================================================
// 7. INITIALISATION PRINCIPALE
// =============================================================================
async function init() {
  setupFormAccessibility(els.form);
  setupScrollRevealFallback();
  updateSavedCount();
  renderApp();

  if (els.canvasHost && els.fallbackHost) {
    stageApi = await createProductStage({
      canvasHost: els.canvasHost,
      fallbackHost: els.fallbackHost,
      onModeReady(mode) {
        if (els.renderBadge) {
          els.renderBadge.textContent =
            mode === "webgl" ? "● Studio 3D WebGL" : "● Vue 2.5D Interactive";
        }
      },
    });
    stageApi.updateState(appState);
  }
}

init();
