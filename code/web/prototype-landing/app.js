import { CATALOG, computeConfiguration } from "./config.js";
import { createScrollytellingStage, clamp, lerp, smoothstep } from "./scene3d.js";

const STORAGE_KEY = "startech_velo_pretotype_v2";
const euroFmt = new Intl.NumberFormat("fr-BE", { maximumFractionDigits: 0 });
const decFmt = new Intl.NumberFormat("fr-BE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// =============================================================================
// 1. ÉTAT APPLICATIF
// =============================================================================
const state = {
  // Configuration libre (Chapitre 6 + Sondage V2) — démarre sur Base 49 €
  configModules: new Set(),
  // Tests interactifs en direct dans les chapitres & configurateur
  braking: false,
  turnSignal: null, // null | 'left' | 'right'
  pouchOpenDemo: false,
  configExploded: false,
  // Suivi édition utilisateur du prix max sondage
  userEditedPriceMax: false,
  // Chapitre actif courant (0..6 ou 'gallery')
  activeChapter: "hero",
};

let stageApi = null;

// =============================================================================
// 2. RÉFÉRENCES DOM
// =============================================================================
const els = {
  stageCanvasHost: document.getElementById("stage-canvas-host"),
  stageFallback: document.getElementById("stage-fallback"),
  calloutSvg: document.getElementById("callout-svg"),
  calloutNodes: document.getElementById("callout-nodes"),
  heroWordmark: document.getElementById("hero-wordmark"),
  storyTrack: document.getElementById("story-track"),
  gallerySection: document.getElementById("galerie"),

  // Navbar
  navLinks: document.querySelectorAll(".top-nav a[data-nav]"),
  resetSpinBtn: document.getElementById("btn-reset-spin"),
  navCta: document.getElementById("nav-cta"),

  // Contrôles interactifs des chapitres
  btnDemoBrake: document.getElementById("btn-demo-brake"),
  brakeLiveLabel: document.getElementById("brake-live-label"),
  btnDemoLeft: document.getElementById("btn-demo-left"),
  btnDemoRight: document.getElementById("btn-demo-right"),
  btnDemoPouch: document.getElementById("btn-demo-pouch"),

  // Configurateur libre minimaliste (Chapitre 6)
  cfgHeadline: document.getElementById("cfg-headline"),
  cfgStruck: document.getElementById("cfg-struck"),
  cfgSubline: document.getElementById("cfg-subline"),
  cfgPhysicsLine: document.getElementById("cfg-physics-line"),
  cfgGpsNote: document.getElementById("cfg-gps-note"),
  cfgBtnBrake: document.getElementById("cfg-btn-brake"),
  cfgBtnLeft: document.getElementById("cfg-btn-left"),
  cfgBtnRight: document.getElementById("cfg-btn-right"),
  cfgBtnExplode: document.getElementById("cfg-btn-explode"),

  // Modale native <dialog> Fiche technique
  specsDialog: document.getElementById("specs-dialog"),
  openSpecsBtns: document.querySelectorAll('[commandfor="specs-dialog"]'),
  specsCloseBtn: document.getElementById("specs-close-btn"),
  specsSummaryList: document.getElementById("specs-summary-list"),
  specsSummaryTotal: document.getElementById("specs-summary-total"),
  specsWeightDetail: document.getElementById("specs-weight-detail"),
  specsPhysicsMetrics: document.getElementById("specs-physics-metrics"),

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

// Annonceur ARIA polite unique (guide accessible-error-announcement)
const politeAnnouncer = document.createElement("div");
politeAnnouncer.setAttribute("aria-live", "polite");
politeAnnouncer.className = "visually-hidden";
document.body.append(politeAnnouncer);

let announceTimer = 0;
let announcedField = null;

function announcePolite(message, delayMs = 220) {
  window.clearTimeout(announceTimer);
  politeAnnouncer.textContent = "";
  announceTimer = window.setTimeout(() => {
    politeAnnouncer.textContent = message;
  }, delayMs);
}

// =============================================================================
// 3. CHORÉGRAPHIE DE SCROLLYTELLING CONTINUE (60 FPS)
// =============================================================================
const chapterEls = Array.from(document.querySelectorAll("[data-chapter]"));

/**
 * Calcule l'état 3D cible à partir de la progression fluide sur les 7 chapitres.
 * Index 0: Hero | 1: Intérieur (explosé) | 2: Base | 3: Clignotants
 * Index 4: Pochette | 5: AXS & GPS | 6: Configurateur libre
 */
function getChapterKeyframe(idx) {
  const cfg = state.configModules;
  switch (idx) {
    case 0: // Hero plein écran — Pack Pro compact centré sur le wordmark géant
      return {
        rotY: -0.44,
        rotX: 0.08,
        camDist: 0.61,
        camY: 0.025,
        shiftScreenX: 0,
        showBike: 1,
        showCligno: 1,
        showRemote: 0,
        showPochette: 1,
        showAxs: 1,
        showGps: 1,
        explode: 0,
        pouchOpen: 0,
        calloutOpacity: 0,
      };
    case 1: // 01 · Intérieur — Vue explosée complète + 6 callouts numérotés
      return {
        rotY: -0.56,
        rotX: 0.12,
        camDist: 0.80,
        camY: -0.022,
        shiftScreenX: 0.105,
        showBike: 1,
        showCligno: 1,
        showRemote: 1,
        showPochette: 1,
        showAxs: 1,
        showGps: 1,
        explode: 1,
        pouchOpen: 1,
        calloutOpacity: 1,
      };
    case 2: // 02 · La Base (49 €, 75 g) — Boîtier principal seul rapproché
      return {
        rotY: -0.32,
        rotX: 0.06,
        camDist: 0.37,
        camY: 0.025,
        shiftScreenX: 0.058,
        showBike: 1,
        showCligno: 0,
        showRemote: 0,
        showPochette: 0,
        showAxs: 0,
        showGps: 0,
        explode: 0,
        pouchOpen: 0,
        calloutOpacity: 0,
      };
    case 3: // 03 · Clignotants (+25 €) — Ailettes + télécommande guidon
      return {
        rotY: -0.18,
        rotX: 0.08,
        camDist: 0.45,
        camY: 0.02,
        shiftScreenX: 0.068,
        showBike: 1,
        showCligno: 1,
        showRemote: 1,
        showPochette: 0,
        showAxs: 0,
        showGps: 0,
        explode: 0,
        pouchOpen: 0,
        calloutOpacity: 0,
      };
    case 4: // 04 · Pochette étanche (+20 €) — Sacoche Cordura clipsée dessous
      return {
        rotY: -0.62,
        rotX: -0.08,
        camDist: state.pouchOpenDemo ? 0.68 : 0.54,
        camY: state.pouchOpenDemo ? -0.052 : -0.025,
        shiftScreenX: 0.072,
        showBike: 1,
        showCligno: 1,
        showRemote: 0,
        showPochette: 1,
        showAxs: 0,
        showGps: 0,
        explode: 0,
        pouchOpen: state.pouchOpenDemo ? 1 : 0,
        calloutOpacity: 0,
      };
    case 5: // 05 · AXS & GPS (+15 € / +45 €) — Pack Pro Complet 139 €
      return {
        rotY: -0.46,
        rotX: 0.24,
        camDist: 0.55,
        camY: 0.035,
        shiftScreenX: 0.072,
        showBike: 1,
        showCligno: 1,
        showRemote: 0,
        showPochette: 1,
        showAxs: 1,
        showGps: 1,
        explode: 0,
        pouchOpen: 0,
        calloutOpacity: 0,
      };
    case 6: // 06 · Configurateur libre — Suit les interrupteurs utilisateur
    default:
      return {
        rotY: -0.46,
        rotX: 0.12,
        camDist: state.configExploded ? 0.74 : cfg.has("pochette") ? 0.62 : 0.48,
        camY: cfg.has("pochette") ? 0.02 : 0.028,
        shiftScreenX: 0.08,
        showBike: 1,
        showCligno: cfg.has("clignotants") ? 1 : 0,
        showRemote: cfg.has("clignotants") && state.configExploded ? 1 : 0,
        showPochette: cfg.has("pochette") ? 1 : 0,
        showAxs: cfg.has("adaptateur_axs") ? 1 : 0,
        showGps: cfg.has("gps") ? 1 : 0,
        explode: state.configExploded ? 1 : 0,
        pouchOpen: state.configExploded && cfg.has("pochette") ? 1 : 0,
        calloutOpacity: 0,
      };
  }
}

function mixKeyframes(a, b, t) {
  const s = smoothstep(0, 1, t);
  return {
    rotY: lerp(a.rotY, b.rotY, s),
    rotX: lerp(a.rotX, b.rotX, s),
    camDist: lerp(a.camDist, b.camDist, s),
    camY: lerp(a.camY, b.camY, s),
    shiftScreenX: lerp(a.shiftScreenX, b.shiftScreenX, s),
    showBike: lerp(a.showBike, b.showBike, s),
    showCligno: lerp(a.showCligno, b.showCligno, s),
    showRemote: lerp(a.showRemote, b.showRemote, s),
    showPochette: lerp(a.showPochette, b.showPochette, s),
    showAxs: lerp(a.showAxs, b.showAxs, s),
    showGps: lerp(a.showGps, b.showGps, s),
    explode: lerp(a.explode, b.explode, s),
    pouchOpen: lerp(a.pouchOpen, b.pouchOpen, s),
    calloutOpacity: lerp(a.calloutOpacity, b.calloutOpacity, s),
  };
}

function updateScrollChoreography() {
  const vh = Math.max(1, window.innerHeight);
  const scrollY = window.scrollY;

  // Position continue sur la suite des 7 chapitres (0.0 -> 6.0)
  let continuousIdx = 0;
  for (let i = 0; i < chapterEls.length; i++) {
    const el = chapterEls[i];
    const top = el.offsetTop;
    const height = Math.max(1, el.offsetHeight);
    if (scrollY >= top) {
      continuousIdx = i + clamp((scrollY - top) / height, 0, 1);
    }
  }
  continuousIdx = clamp(continuousIdx, 0, chapterEls.length - 1);

  const i0 = Math.floor(continuousIdx);
  const i1 = Math.min(chapterEls.length - 1, i0 + 1);
  const frac = continuousIdx - i0;

  // Plateau confortable au centre de chaque chapitre (transition fluide entre 55% et 100%)
  const blend = smoothstep(0.42, 0.96, frac);
  const frame = mixKeyframes(getChapterKeyframe(i0), getChapterKeyframe(i1), blend);

  // Effacement progressif du wordmark géant du Hero dès le début du scroll
  if (els.heroWordmark) {
    const heroFade = 1 - smoothstep(0.05, 0.48, continuousIdx);
    els.heroWordmark.style.opacity = heroFade.toFixed(3);
  }

  // Effacement doux du canvas 3D fixe lorsque la galerie photo entre dans le viewport
  let stageOpacity = 1;
  if (els.gallerySection) {
    const rect = els.gallerySection.getBoundingClientRect();
    stageOpacity = smoothstep(vh * 0.25, vh * 0.92, rect.top);
  }

  // Chapitre actif pour la barre de navigation
  const roundedIdx = Math.round(continuousIdx);
  const chapterKey =
    stageOpacity < 0.3 ? "galerie" : chapterEls[roundedIdx]?.dataset.chapter || "hero";

  if (chapterKey !== state.activeChapter) {
    state.activeChapter = chapterKey;
    updateNavActive(chapterKey);
    // Clignotant démonstration automatique doux à l'entrée du chapitre 3 (si rien d'actif)
    if (chapterKey === "clignotants" && state.turnSignal === null) {
      state.turnSignal = "left";
      updateDemoButtonsUi();
    } else if (chapterKey !== "clignotants" && chapterKey !== "configurer" && state.turnSignal) {
      state.turnSignal = null;
      updateDemoButtonsUi();
    }
  }

  stageApi?.updateTarget({
    ...frame,
    stageOpacity,
    braking: state.braking,
    turnSignal: state.turnSignal,
  });
}

function updateNavActive(chapterKey) {
  let navTarget = "";
  if (chapterKey === "interieur") navTarget = "interieur";
  else if (["base", "clignotants", "pochette", "axs-gps"].includes(chapterKey)) navTarget = "modules";
  else if (chapterKey === "configurer") navTarget = "configurer";
  else if (chapterKey === "galerie") navTarget = "galerie";

  els.navLinks.forEach((link) => {
    const isCurrent = link.dataset.nav === navTarget;
    if (isCurrent) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

// =============================================================================
// 4. SYNCHRONISATION CONFIGURATEUR ↔ MODALE DATASHEET ↔ SONDAGE V2
// =============================================================================
function updateDemoButtonsUi() {
  els.btnDemoBrake?.setAttribute("aria-pressed", String(state.braking));
  els.cfgBtnBrake?.setAttribute("aria-pressed", String(state.braking));
  if (els.brakeLiveLabel) {
    els.brakeLiveLabel.textContent = state.braking
      ? "STOP ACTIF · Pleine puissance LED rouge"
      : "Position · 75 g · +1,19 s Pro / +3,44 s Amateur (côte 7 %)";
  }

  const leftOn = state.turnSignal === "left";
  const rightOn = state.turnSignal === "right";
  els.btnDemoLeft?.setAttribute("aria-pressed", String(leftOn));
  els.btnDemoRight?.setAttribute("aria-pressed", String(rightOn));
  els.cfgBtnLeft?.setAttribute("aria-pressed", String(leftOn));
  els.cfgBtnRight?.setAttribute("aria-pressed", String(rightOn));

  els.btnDemoPouch?.setAttribute("aria-pressed", String(state.pouchOpenDemo));
  if (els.btnDemoPouch) {
    els.btnDemoPouch.textContent = state.pouchOpenDemo
      ? "Refermer la pochette"
      : "Ouvrir le kit intérieur";
  }

  els.cfgBtnExplode?.setAttribute("aria-pressed", String(state.configExploded));
}

function renderConfigurationUi() {
  for (const mod of CATALOG.modules) {
    const input = document.getElementById(mod.inputId);
    if (input) input.checked = state.configModules.has(mod.id);
  }

  const cfg = computeConfiguration(state.configModules);

  // Titre monumental style BLIP ("Base · 49 €" -> "Pack Pro · 139 €")
  if (els.cfgHeadline) {
    els.cfgHeadline.textContent = `${cfg.tierName} · ${euroFmt.format(cfg.finalPriceTtc)} €`;
  }
  if (els.cfgStruck) {
    if (cfg.bundleDiscountTtc > 0) {
      els.cfgStruck.hidden = false;
      els.cfgStruck.innerHTML = `<s>${euroFmt.format(cfg.aLaCartePriceTtc)} €</s> · -${
        cfg.bundleDiscountTtc
      } € Pack Pro`;
    } else {
      els.cfgStruck.hidden = true;
    }
  }
  if (els.navCta) {
    els.navCta.textContent = `Tester · ${euroFmt.format(cfg.finalPriceTtc)} €`;
  }

  // Sous-lignes télémétrie & impact physique côte 7 %
  if (els.cfgSubline) {
    const weightTxt = cfg.loadedWeightGrams
      ? `${cfg.totalWeightGrams} g à vide (~${cfg.loadedWeightGrams} g chargé)`
      : `${cfg.totalWeightGrams} g sur tige de selle`;
    const autoTxt = cfg.hasAxs
      ? `${cfg.totalAutonomyHours} h (avec secours AXS)`
      : `${cfg.totalAutonomyHours} h USB-C`;
    els.cfgSubline.textContent = `${weightTxt} · Autonomie ${autoTxt} · Économie -${euroFmt.format(
      cfg.savingsVsSeparateTtc
    )} € vs ~${euroFmt.format(cfg.separateEquivalentTtc)} € séparé.`;
  }

  if (els.cfgPhysicsLine) {
    const e = cfg.climbImpactEmpty;
    const loadedPart = cfg.climbImpactLoaded
      ? ` · Chargé : +${decFmt.format(cfg.climbImpactLoaded.amateurSec)} s / +${decFmt.format(
          cfg.climbImpactLoaded.proSec
        )} s`
      : "";
    els.cfgPhysicsLine.textContent = `Impact côte 7 % (10 km) : +${decFmt.format(
      e.amateurSec
    )} s Amateur · +${decFmt.format(e.proSec)} s Pro${loadedPart}`;
  }

  if (els.cfgGpsNote) {
    els.cfgGpsNote.hidden = !cfg.hasGps;
  }

  // Préréglages actifs
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    const preset = CATALOG.presets[btn.dataset.preset];
    if (!preset) return;
    const match =
      preset.modules.length === state.configModules.size &&
      preset.modules.every((id) => state.configModules.has(id));
    btn.setAttribute("aria-pressed", String(match));
  });

  // Mise à jour Modale Fiche technique
  updateSpecsDialog(cfg);

  // Mise à jour Sondage Prétotype V2
  syncSurveyWithConfiguration(cfg);

  // Synchroniser scène 3D
  updateScrollChoreography();
}

function updateSpecsDialog(cfg) {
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

  const discountTxt =
    cfg.bundleDiscountTtc > 0 ? ` (remise Pack Pro -${cfg.bundleDiscountTtc} € incluse)` : "";
  els.specsSummaryTotal.innerHTML = `Total configuré : <strong>${euroFmt.format(
    cfg.finalPriceTtc
  )} € TTC</strong>${discountTxt} · <strong>${cfg.totalWeightGrams} g</strong> à vide · ~${
    cfg.totalAutonomyHours
  } h.`;

  if (els.specsWeightDetail) {
    els.specsWeightDetail.textContent = cfg.loadedWeightGrams
      ? `Masse chargée indicative : ~${cfg.loadedWeightGrams} g (pochette + chambre à air, démonte-pneus & CO2 ~${CATALOG.pouchLoadedExtraGrams} g).`
      : `Configuration légère sans sacoche : ${cfg.totalWeightGrams} g sur tige de selle.`;
  }

  if (els.specsPhysicsMetrics) {
    const empty = cfg.climbImpactEmpty;
    const loaded = cfg.climbImpactLoaded;
    els.specsPhysicsMetrics.innerHTML = `
      <div class="spec-metric">
        <span>Amateur · 160 W (${cfg.totalWeightGrams} g)</span>
        <strong>+${decFmt.format(empty.amateurSec)} s</strong>
        <small>${
          loaded
            ? `Chargé ~${loaded.weightGrams} g : +${decFmt.format(loaded.amateurSec)} s`
            : `+${decFmt.format(empty.amateurWatts)} W`
        }</small>
      </div>
      <div class="spec-metric">
        <span>Pro UCI · 380 W (${cfg.totalWeightGrams} g)</span>
        <strong>+${decFmt.format(empty.proSec)} s</strong>
        <small>${
          loaded
            ? `Chargé ~${loaded.weightGrams} g : +${decFmt.format(loaded.proSec)} s`
            : `+${decFmt.format(empty.proWatts)} W`
        }</small>
      </div>
    `;
  }
}

function syncSurveyWithConfiguration(cfg) {
  const activeNames = [CATALOG.base.shortName, ...cfg.activeModules.map((m) => m.shortName)];
  if (els.surveySummary) {
    const loadedTxt = cfg.loadedWeightGrams ? ` (~${cfg.loadedWeightGrams} g chargé)` : "";
    els.surveySummary.innerHTML = `
      <span class="mono-kicker">Configuration 3D pré-remplie</span>
      <strong>${cfg.tierName} · ${euroFmt.format(cfg.finalPriceTtc)} € TTC</strong>
      <span class="muted-meta">${activeNames.join(" + ")} · ${cfg.totalWeightGrams} g${loadedTxt} · ${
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
  if (els.prixMaxInput && !state.userEditedPriceMax) {
    els.prixMaxInput.value = String(cfg.finalPriceTtc);
  }
}

// =============================================================================
// 5. INTERACTIONS (SCROLL, CONFIGURATEUR, DÉMOS, RESET DRAG)
// =============================================================================
let scrollTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      scrollTicking = false;
      updateScrollChoreography();
    });
  },
  { passive: true }
);

for (const mod of CATALOG.modules) {
  const input = document.getElementById(mod.inputId);
  input?.addEventListener("change", () => {
    if (input.checked) state.configModules.add(mod.id);
    else state.configModules.delete(mod.id);

    if (!state.configModules.has("clignotants") && state.activeChapter === "configurer") {
      state.turnSignal = null;
      updateDemoButtonsUi();
    }
    renderConfigurationUi();
    const cfg = computeConfiguration(state.configModules);
    announcePolite(
      `${mod.shortName} ${input.checked ? "activé" : "retiré"} : ${cfg.finalPriceTtc} euros TTC, ${
        cfg.totalWeightGrams
      } grammes.`
    );
  });
}

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = CATALOG.presets[btn.dataset.preset];
    if (!preset) return;
    state.configModules = new Set(preset.modules);
    renderConfigurationUi();
    const cfg = computeConfiguration(state.configModules);
    announcePolite(`Configuration ${preset.label} : ${cfg.finalPriceTtc} euros TTC.`);
  });
});

function toggleBrake() {
  state.braking = !state.braking;
  updateDemoButtonsUi();
  updateScrollChoreography();
}

function toggleTurn(side, ensureInConfig = false) {
  if (ensureInConfig && !state.configModules.has("clignotants")) {
    state.configModules.add("clignotants");
    renderConfigurationUi();
  }
  state.turnSignal = state.turnSignal === side ? null : side;
  updateDemoButtonsUi();
  updateScrollChoreography();
}

els.btnDemoBrake?.addEventListener("click", toggleBrake);
els.cfgBtnBrake?.addEventListener("click", toggleBrake);
els.btnDemoLeft?.addEventListener("click", () => toggleTurn("left", false));
els.btnDemoRight?.addEventListener("click", () => toggleTurn("right", false));
els.cfgBtnLeft?.addEventListener("click", () => toggleTurn("left", true));
els.cfgBtnRight?.addEventListener("click", () => toggleTurn("right", true));

els.btnDemoPouch?.addEventListener("click", () => {
  state.pouchOpenDemo = !state.pouchOpenDemo;
  updateDemoButtonsUi();
  updateScrollChoreography();
});

els.cfgBtnExplode?.addEventListener("click", () => {
  state.configExploded = !state.configExploded;
  updateDemoButtonsUi();
  updateScrollChoreography();
});

els.resetSpinBtn?.addEventListener("click", () => {
  stageApi?.resetUserRotation();
});

// =============================================================================
// 6. MODALE NATIVE <dialog> + TOP-LAYER EXIT FALLBACK (dialog / animate-to-from-top-layer)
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
        new Promise((resolve) => window.setTimeout(resolve, 500)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

if (els.specsDialog) {
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    els.openSpecsBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!els.specsDialog.open) els.specsDialog.showModal();
      });
    });
  }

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
    els.specsDialog.returnValue = "";
  });
}

// =============================================================================
// 7. VALIDATION ACCESSIBLE FORMULAIRE (:user-invalid + ARIA SYNC + FALLBACK)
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
// 8. SONDAGE PRÉTOTYPE VAGUE 2 (localStorage + Export .local.csv)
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
      count === 0 ? "0 essai local" : `${count} essai(s) local(aux)`;
  }
}

els.prixMaxInput?.addEventListener("input", () => {
  state.userEditedPriceMax = true;
});

els.form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!els.form.checkValidity()) {
    els.form.reportValidity();
    els.form.querySelector(":invalid")?.focus();
    return;
  }

  const data = new FormData(els.form);
  const cfg = computeConfiguration(state.configModules);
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
  state.userEditedPriceMax = false;
  els.form.reset();
  renderConfigurationUi();
  updateSavedCount();

  if (els.formStatus) {
    els.formStatus.textContent = `✓ Avis enregistré localement (${entries.length} réponse(s), navigateur uniquement).`;
    els.formStatus.dataset.tone = "success";
  }
});

els.exportBtn?.addEventListener("click", () => {
  const entries = loadEntries();
  if (!entries.length) {
    if (els.formStatus) {
      els.formStatus.textContent = "Enregistrez d'abord au moins un avis avant l'export CSV.";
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
    els.formStatus.textContent = `✓ pretotype-velo-sondage.local.csv téléchargé (${entries.length} ligne(s)).`;
    els.formStatus.dataset.tone = "success";
  }
});

// =============================================================================
// 9. INITIALISATION
// =============================================================================
async function init() {
  setupFormAccessibility(els.form);
  updateSavedCount();
  updateDemoButtonsUi();
  renderConfigurationUi();

  stageApi = await createScrollytellingStage({
    canvasHost: els.stageCanvasHost,
    fallbackEl: els.stageFallback,
    calloutSvg: els.calloutSvg,
    calloutNodesContainer: els.calloutNodes,
    onReady() {
      updateScrollChoreography();
    },
    onUserSpinChange(isSpun) {
      if (els.resetSpinBtn) {
        els.resetSpinBtn.dataset.active = String(isSpun);
      }
    },
  });

  updateScrollChoreography();
}

init();
