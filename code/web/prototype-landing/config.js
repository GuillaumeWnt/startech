/**
 * Catalogue modulaire officiel Startech Signal R1.
 * Aligné sur projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml
 */
export const CATALOG = Object.freeze({
  currency: "EUR",
  bundleAllPriceTtc: 139,
  separateFullBenchmarkTtc: 210,
  base: Object.freeze({
    id: "base",
    name: "Base Signal R1 (Obligatoire)",
    shortName: "Base Signal R1",
    priceTtc: 49,
    separatePriceTtc: 55,
    weightGrams: 75,
    autonomyHours: 24,
    summary:
      "Feu stop automatique IMU 6 axes, collier rigide aluminium CNC (27,2 / 30,9 / 31,6 mm), témoin batterie 4 LED et port USB-C étanche IP65.",
    highlights: ["IMU 6 axes", "Collier alu CNC", "4 LED charge", "USB-C · IP65"],
  }),
  modules: Object.freeze([
    Object.freeze({
      id: "clignotants",
      inputId: "mod-clignotants",
      name: "Clignotants directionnels & télécommande",
      shortName: "Clignotants G/D",
      priceTtc: 25,
      separatePriceTtc: 25,
      weightGrams: 35,
      autonomyDeltaHours: -2,
      accentToken: "amber",
      summary:
        "Ailettes chevrons ambre gauche/droite haute visibilité + télécommande sans fil au guidon (utilisable avec gants, pile CR2032 > 1 an, extinction auto).",
      specs: ["Chevrons ambre ◄ ►", "Télécommande BLE guidon", "Extinction auto gyroscope"],
    }),
    Object.freeze({
      id: "pochette",
      inputId: "mod-pochette",
      name: "Pochette étanche clippable",
      shortName: "Pochette 0,5 L",
      priceTtc: 20,
      separatePriceTtc: 35,
      weightGrams: 70,
      autonomyDeltaHours: 0,
      accentToken: "neutral",
      summary:
        "Sacoche semi-rigide Cordura zippée étanche qui se clipse sous le boîtier sans jamais masquer le feu : chambre à air, démonte-pneus et kit CO2.",
      specs: ["Cordura étanche 0,5 L", "Zip double curseur", "Rail quick-lock sous boîtier"],
    }),
    Object.freeze({
      id: "adaptateur_axs",
      inputId: "mod-axs",
      name: "Adaptateur batterie SRAM AXS",
      shortName: "Dock SRAM AXS",
      priceTtc: 15,
      separatePriceTtc: 15,
      weightGrams: 20,
      autonomyDeltaHours: 6,
      accentToken: "emerald",
      summary:
        "Dock supérieur verrouillé pour batterie de dérailleur de réserve SRAM eTap AXS (7,4 V) : recharge depuis le feu ou alimentation de secours mutuelle (+6 h).",
      specs: ["Dock verrouillé supérieur", "Convertisseur DC-DC", "+6 h mode secours"],
    }),
    Object.freeze({
      id: "gps",
      inputId: "mod-gps",
      name: "Module GPS antivol GNSS + alarme 85 dB",
      shortName: "GPS Antivol",
      priceTtc: 45,
      separatePriceTtc: 80,
      weightGrams: 25,
      autonomyDeltaHours: -4,
      subscriptionNote: "1re année incluse · puis 29 €/an sans engagement",
      accentToken: "cyan",
      summary:
        "Traceur GNSS + LTE-M temps réel, alarme sonore 85 dB sur mouvement suspect et alerte détection de chute via l'IMU 6 axes intégrée.",
      specs: ["GNSS + LTE-M Europe", "Alarme 85 dB", "1re année incluse"],
    }),
  ]),
  presets: Object.freeze({
    base: Object.freeze({
      id: "base",
      label: "Base Essentiel",
      modules: [],
    }),
    urbain: Object.freeze({
      id: "urbain",
      label: "Pack Urbain",
      modules: ["clignotants", "pochette"],
    }),
    pro: Object.freeze({
      id: "pro",
      label: "Pack Pro Complet",
      modules: ["clignotants", "pochette", "adaptateur_axs", "gps"],
    }),
  }),
});

/**
 * Calcule le récapitulatif tarifaire, pondéral et d'autonomie pour les modules actifs.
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
  const totalAutonomyHours = Math.max(
    12,
    CATALOG.base.autonomyHours +
      activeModules.reduce((sum, m) => sum + m.autonomyDeltaHours, 0)
  );

  let tierName = "Base Signal R1";
  let surveyVersionCode = "base-49";

  if (allSelected) {
    tierName = "Pack Pro Complet";
    surveyVersionCode = "pro-139";
  } else if (
    activeModules.length === 2 &&
    selectedIds.has("clignotants") &&
    selectedIds.has("pochette")
  ) {
    tierName = "Pack Urbain";
    surveyVersionCode = "urbain-94";
  } else if (activeModules.length === 1 && selectedIds.has("clignotants")) {
    tierName = "Base + Clignotants";
    surveyVersionCode = "clignotants-74";
  } else if (activeModules.length > 0) {
    tierName = "Configuration sur mesure";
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
    totalAutonomyHours,
    hasGps: selectedIds.has("gps"),
    hasAxs: selectedIds.has("adaptateur_axs"),
    hasPouch: selectedIds.has("pochette"),
    hasTurnSignals: selectedIds.has("clignotants"),
    tierName,
    surveyVersionCode,
  };
}
