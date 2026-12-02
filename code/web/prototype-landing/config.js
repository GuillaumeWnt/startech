/**
 * Catalogue modulaire officiel Startech cycle'hop & constantes physiques.
 * Aligné sur :
 * - projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml
 * - code/src/startech_tools/physique_velo.py
 */
export const CATALOG = Object.freeze({
  currency: "EUR",
  bundleAllPriceTtc: 139,
  separateFullBenchmarkTtc: 210,
  pouchLoadedExtraGrams: 170,
  climbImpact7Pct10Km: Object.freeze({
    amateurSecPer100g: 4.59,
    sportifSecPer100g: 2.848,
    proSecPer100g: 1.592,
    amateurWattsPer100g: 0.17,
    proWattsPer100g: 0.47,
  }),
  base: Object.freeze({
    id: "base",
    name: "Base cycle'hop",
    shortName: "Base",
    priceTtc: 49,
    separatePriceTtc: 55,
    weightGrams: 75,
    autonomyHours: 24,
    summary:
      "Feu stop automatique IMU 6 axes, collier rigide aluminium CNC, témoin 4 LED et port USB-C étanche IP65.",
  }),
  modules: Object.freeze([
    Object.freeze({
      id: "clignotants",
      inputId: "cfg-clignotants",
      name: "Clignotants directionnels & télécommande",
      shortName: "Clignotants",
      priceTtc: 25,
      separatePriceTtc: 25,
      weightGrams: 35,
      autonomyDeltaHours: -2,
      dotColor: "#ff9f1c",
      summary:
        "Ailettes chevrons ambre G/D clippables + télécommande sans fil guidon (extinction auto en fin de virage).",
    }),
    Object.freeze({
      id: "pochette",
      inputId: "cfg-pochette",
      name: "Pochette étanche clippable",
      shortName: "Pochette",
      priceTtc: 20,
      separatePriceTtc: 35,
      weightGrams: 70,
      autonomyDeltaHours: 0,
      dotColor: "#a8a49c",
      summary:
        "Sacoche semi-rigide Cordura 0,5 L sur rail inférieur : chambre à air, démonte-pneus et CO2 sans masquer le feu.",
    }),
    Object.freeze({
      id: "adaptateur_axs",
      inputId: "cfg-axs",
      name: "Adaptateur batterie SRAM AXS",
      shortName: "Dock AXS",
      priceTtc: 15,
      separatePriceTtc: 15,
      weightGrams: 20,
      autonomyDeltaHours: 6,
      dotColor: "#22c55e",
      summary:
        "Dock supérieur verrouillé pour batterie dérailleur SRAM AXS (7,4 V) : recharge ou secours mutuel (+6 h).",
    }),
    Object.freeze({
      id: "gps",
      inputId: "cfg-gps",
      name: "Module GPS antivol GNSS + alarme 85 dB",
      shortName: "GPS 85 dB",
      priceTtc: 45,
      separatePriceTtc: 80,
      weightGrams: 25,
      autonomyDeltaHours: -4,
      dotColor: "#22d3ee",
      subscriptionNote: "1re année incluse · puis 29 €/an",
      summary:
        "Traceur GNSS + LTE-M temps réel, alarme 85 dB sur mouvement et détection de chute (1re année incluse).",
    }),
  ]),
  presets: Object.freeze({
    base: Object.freeze({ id: "base", label: "Base", modules: [] }),
    urbain: Object.freeze({
      id: "urbain",
      label: "Pack Urbain",
      modules: ["clignotants", "pochette"],
    }),
    pro: Object.freeze({
      id: "pro",
      label: "Pack Pro",
      modules: ["clignotants", "pochette", "adaptateur_axs", "gps"],
    }),
  }),
});

/**
 * Impact physique temps/puissance sur côte 7 % · 10 km (précision ±0,01 s).
 * @param {number} weightGrams
 */
export function computeClimbImpact(weightGrams) {
  const c = CATALOG.climbImpact7Pct10Km;
  const h = weightGrams / 100;
  return {
    weightGrams,
    amateurSec: Number((h * c.amateurSecPer100g).toFixed(2)),
    sportifSec: Number((h * c.sportifSecPer100g).toFixed(2)),
    proSec: Number((h * c.proSecPer100g).toFixed(2)),
    amateurWatts: Number((h * c.amateurWattsPer100g).toFixed(2)),
    proWatts: Number((h * c.proWattsPer100g).toFixed(2)),
  };
}

/**
 * Calcule prix, poids (vide/chargé), autonomie et impact cycliste pour les modules actifs.
 * @param {Set<string>} selectedIds
 */
export function computeConfiguration(selectedIds) {
  const activeModules = CATALOG.modules.filter((m) => selectedIds.has(m.id));
  const allSelected = activeModules.length === CATALOG.modules.length;

  const aLaCartePriceTtc =
    CATALOG.base.priceTtc + activeModules.reduce((sum, m) => sum + m.priceTtc, 0);
  const finalPriceTtc = allSelected ? CATALOG.bundleAllPriceTtc : aLaCartePriceTtc;
  const bundleDiscountTtc = allSelected ? aLaCartePriceTtc - CATALOG.bundleAllPriceTtc : 0;

  const separateEquivalentTtc =
    CATALOG.base.separatePriceTtc +
    activeModules.reduce((sum, m) => sum + m.separatePriceTtc, 0);
  const savingsVsSeparateTtc = Math.max(0, separateEquivalentTtc - finalPriceTtc);

  const totalWeightGrams =
    CATALOG.base.weightGrams + activeModules.reduce((sum, m) => sum + m.weightGrams, 0);
  const hasPouch = selectedIds.has("pochette");
  const loadedWeightGrams = hasPouch ? totalWeightGrams + CATALOG.pouchLoadedExtraGrams : null;
  const totalAutonomyHours = Math.max(
    12,
    CATALOG.base.autonomyHours +
      activeModules.reduce((sum, m) => sum + m.autonomyDeltaHours, 0)
  );

  let tierName = "Base";
  let surveyVersionCode = "base-49";

  if (allSelected) {
    tierName = "Pack Pro";
    surveyVersionCode = "pro-139";
  } else if (
    activeModules.length === 2 &&
    selectedIds.has("clignotants") &&
    selectedIds.has("pochette")
  ) {
    tierName = "Urbain";
    surveyVersionCode = "urbain-94";
  } else if (activeModules.length === 1 && selectedIds.has("clignotants")) {
    tierName = "Base + Cligno";
    surveyVersionCode = "clignotants-74";
  } else if (activeModules.length > 0) {
    tierName = "Sur mesure";
    surveyVersionCode = "sur-mesure";
  }

  return {
    activeModules,
    allSelected,
    aLaCartePriceTtc,
    finalPriceTtc,
    bundleDiscountTtc,
    separateEquivalentTtc,
    savingsVsSeparateTtc,
    totalWeightGrams,
    loadedWeightGrams,
    climbImpactEmpty: computeClimbImpact(totalWeightGrams),
    climbImpactLoaded: loadedWeightGrams ? computeClimbImpact(loadedWeightGrams) : null,
    totalAutonomyHours,
    hasGps: selectedIds.has("gps"),
    hasAxs: selectedIds.has("adaptateur_axs"),
    hasPouch,
    hasTurnSignals: selectedIds.has("clignotants"),
    tierName,
    surveyVersionCode,
  };
}
