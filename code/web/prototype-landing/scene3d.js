/**
 * Scène 3D WebGL plein écran (Three.js + GLTFLoader + DRACOLoader + RoomEnvironment)
 * pilotant les vrais modèles Blender (assets/models/velo-stop-modele.glb) en scrollytelling
 * continu 60 FPS + drag-to-spin libre + projection 2D temps réel des callouts vue explosée.
 */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const DRACO_DECODER_URL =
  "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/";
const MODEL_URL = "./assets/models/velo-stop-modele.glb";

function prefersReducedMotion() {
  return window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Définition des 6 callouts techniques de la vue explosée (Chapitre 01 · Intérieur).
 * Les positions cibles en pourcentage d'écran sont réparties autour du cluster explosé
 * à droite pour garantir ZÉRO superposition sur desktop.
 */
export const EXPLODED_CALLOUTS = Object.freeze([
  {
    num: "01",
    title: "Châssis & LiPo",
    sub: "IMU 6 axes · Tiroir USB-C",
    nodeName: "base_tiroir_batteries",
    slotX: 0.48,
    slotY: 0.36,
    align: "right",
  },
  {
    num: "02",
    title: "Collier CNC",
    sub: "Alu rigide · Vis Torx",
    nodeName: "base_collier_coque_av",
    slotX: 0.835,
    slotY: 0.34,
    align: "left",
  },
  {
    num: "03",
    title: "Clignotants G/D",
    sub: "Chevrons ambre + guidon",
    nodeName: "clignotant_g",
    slotX: 0.46,
    slotY: 0.58,
    align: "right",
  },
  {
    num: "04",
    title: "Kit dépannage 0,5 L",
    sub: "Chambre · CO2 · Outils",
    nodeName: "pochette_contenu_interne",
    slotX: 0.835,
    slotY: 0.72,
    align: "left",
  },
  {
    num: "05",
    title: "Dock SRAM AXS",
    sub: "Secours mutuel 7,4 V",
    nodeName: "axs_batterie_cartouche",
    slotX: 0.52,
    slotY: 0.14,
    align: "right",
  },
  {
    num: "06",
    title: "Module GPS 85 dB",
    sub: "GNSS + LTE-M antivol",
    nodeName: "gps_antenne_radome",
    slotX: 0.835,
    slotY: 0.19,
    align: "left",
  },
]);

/**
 * Crée une texture tissée discrète pour donner du grain réel au Cordura et au carbone.
 */
function createMicroWeaveTexture(THREE, hexA, hexB, repeat = 12) {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = hexA;
  ctx.fillRect(0, 0, 32, 32);
  ctx.fillStyle = hexB;
  for (let y = 0; y < 32; y += 4) {
    for (let x = 0; x < 32; x += 4) {
      if (((x + y) / 4) % 2 === 0) ctx.fillRect(x, y, 3, 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Fallback photographique fluide (rendus studio Blender) si WebGL ou GLB indisponible.
 */
function createFallbackStage({ fallbackEl }) {
  if (!fallbackEl) {
    return {
      mode: "fallback",
      updateTarget() {},
      resetUserRotation() {},
      hasUserRotation: () => false,
      dispose() {},
    };
  }
  fallbackEl.hidden = false;
  const compactImg = fallbackEl.querySelector('[data-fallback="compact"]');
  const explodedImg = fallbackEl.querySelector('[data-fallback="exploded"]');

  return {
    mode: "fallback",
    updateTarget(t) {
      const isExploded = (t.explode ?? 0) > 0.35;
      if (compactImg) compactImg.style.opacity = isExploded ? "0" : "1";
      if (explodedImg) explodedImg.style.opacity = isExploded ? "1" : "0";
      fallbackEl.style.opacity = String(clamp(t.stageOpacity ?? 1, 0, 1));
    },
    resetUserRotation() {},
    hasUserRotation: () => false,
    dispose() {},
  };
}

/**
 * Initialise la scène WebGL fixe plein écran avec le vrai .glb Blender.
 */
export async function createScrollytellingStage({
  canvasHost,
  fallbackEl,
  calloutSvg,
  calloutNodesContainer,
  onReady,
  onUserSpinChange,
}) {
  try {
    const [THREE, { GLTFLoader }, { DRACOLoader }, { RoomEnvironment }] = await Promise.all([
      import("three"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/loaders/DRACOLoader.js"),
      import("three/addons/environments/RoomEnvironment.js"),
    ]);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    const getViewportSize = () => ({
      w: Math.max(320, window.innerWidth),
      h: Math.max(320, window.innerHeight),
    });

    const initialSize = getViewportSize();
    renderer.setSize(initialSize.w, initialSize.h, false);
    renderer.domElement.className = "stage-webgl-canvas";
    canvasHost.innerHTML = "";
    canvasHost.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Environnement studio PBR via RoomEnvironment (reflets réalistes alu CNC / carbone / optiques)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.78;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(31, initialSize.w / initialSize.h, 0.02, 12);
    camera.position.set(0, 0.04, -0.58);

    // --- Éclairage studio sculptural neutre (zéro dominante colorée sur le boîtier noir) ---
    const hemiLight = new THREE.HemisphereLight(0xf6f6f4, 0x1b1d22, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.55);
    keyLight.position.set(0.75, 1.15, -0.95);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4eeff, 2.0);
    rimLight.position.set(-0.9, 0.65, 0.8);
    scene.add(rimLight);

    const underFill = new THREE.DirectionalLight(0x9a9c9e, 0.92);
    underFill.position.set(0.25, -0.85, -0.7);
    scene.add(underFill);

    // Lueur rouge ultra-localisée uniquement au freinage STOP (n'inonde jamais le châssis)
    const brakePointLight = new THREE.PointLight(0xff141e, 0, 0.16, 2);
    brakePointLight.position.set(0, 0.0, -0.045);
    scene.add(brakePointLight);

    // --- Chargement du vrai modèle Blender Draco (.glb) ---
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(DRACO_DECODER_URL);
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const gltf = await gltfLoader.loadAsync(MODEL_URL);
    dracoLoader.dispose();

    const rootPivot = new THREE.Group();
    scene.add(rootPivot);

    const modelGroup = gltf.scene;
    // Centrage propre du cœur du produit dans rootPivot (BBox #28 : cœur [0, -0.015, 0.015])
    modelGroup.position.set(0, 0.022, -0.015);
    rootPivot.add(modelGroup);

    // --- Cartographie des nœuds & patching PBR critique (#28) ---
    const nodes = new Map();
    const origins = new Map();
    const materials = {
      stopLed: null,
      turnLeftLed: null,
      turnRightLed: null,
      remoteArrows: null,
      batLed: null,
      gpsLed: null,
    };

    const corduraTex = createMicroWeaveTexture(THREE, "#1d1f24", "#292c33", 16);
    const carbonTex = createMicroWeaveTexture(THREE, "#16181c", "#21252c", 14);

    modelGroup.traverse((obj) => {
      if (obj.name) {
        nodes.set(obj.name, obj);
        origins.set(obj.name, {
          pos: obj.position.clone(),
          rot: obj.rotation.clone(),
          scale: obj.scale.clone(),
        });
      }

      if (!obj.isMesh || !obj.material) return;

      // Cloner le matériau ambre sur la télécommande pour ne pas clignoter avec le clignotant gauche
      if (obj.name === "telecommande_icones_fleches" || obj.parent?.name === "telecommande_icones_fleches") {
        obj.material = obj.material.clone();
        obj.material.emissiveIntensity = 2.6;
        materials.remoteArrows = obj.material;
        return;
      }

      const mat = obj.material;
      const mName = mat.name || "";

      // Patch obligatoire des 3 matériaux sans baseColorFactor (sinon blancs !)
      if (mName === "Mat_cordura_noir") {
        mat.color.setHex(0x23252a);
        mat.map = corduraTex;
        mat.bumpMap = corduraTex;
        mat.bumpScale = 0.0008;
        mat.roughness = 0.86;
        mat.metalness = 0.04;
        if ("sheenColor" in mat) mat.sheenColor?.setHex?.(0x3a3d45);
        mat.needsUpdate = true;
      } else if (mName === "Mat_carbone_mat") {
        mat.color.setHex(0x181a1f);
        mat.map = carbonTex;
        mat.roughness = 0.4;
        mat.metalness = 0.16;
        if ("clearcoat" in mat) {
          mat.clearcoat = 0.28;
          mat.clearcoatRoughness = 0.35;
        }
        mat.needsUpdate = true;
      } else if (mName === "Mat_cable_gaine_tresse") {
        mat.color.setHex(0x1c1d20);
        mat.roughness = 0.78;
        mat.needsUpdate = true;
      }

      // Roughness PBR réalistes sur métaux et plastiques
      if (mName === "Mat_alu_anodise_titane") {
        mat.roughness = 0.25;
        mat.metalness = Math.max(mat.metalness ?? 0.85, 0.85);
      } else if (mName === "Mat_inox_torx") {
        mat.roughness = 0.2;
        mat.metalness = Math.max(mat.metalness ?? 0.9, 0.9);
      } else if (mName === "Mat_alu_anodise_noir") {
        mat.roughness = 0.34;
        mat.metalness = Math.max(mat.metalness ?? 0.75, 0.75);
      } else if (mName === "Mat_abs_pc_noir_mat") {
        mat.roughness = 0.46;
      } else if (mName === "Mat_lipo_poche_alu" || mName === "Mat_alu_co2_brosse") {
        mat.roughness = 0.26;
        mat.metalness = Math.max(mat.metalness ?? 0.82, 0.82);
      } else if (mName === "Mat_silicone_joint") {
        mat.roughness = 0.75;
      }

      // Lentilles optiques translucides nettes (faible voile spéculaire pour laisser briller les LED)
      if (
        mName === "Mat_polycarbonate_fume" ||
        mName === "Mat_polycarbonate_ambre" ||
        mName === "Mat_polycarbonate_neutre"
      ) {
        if ("transmission" in mat) mat.transmission = 0;
        mat.transparent = true;
        mat.opacity = 0.14;
        mat.envMapIntensity = 0.25;
        if (mName === "Mat_polycarbonate_fume") mat.color.setHex(0x240408);
        if (mName === "Mat_polycarbonate_ambre") mat.color.setHex(0x241200);
        mat.roughness = 0.12;
        mat.depthWrite = false;
        mat.needsUpdate = true;
      }

      // Références LED émissives — couleurs saturées pures (feu stop cramoisi, ambre, vert émeraude, cyan)
      if (mName === "Mat_led_rouge") {
        mat.color.setHex(0x990810);
        mat.emissive.setHex(0xff111c);
        mat.emissiveIntensity = 1.65;
        mat.toneMapped = false;
        materials.stopLed = mat;
      }
      if (mName === "Mat_led_ambre_g") {
        mat.color.setHex(0x6b3200);
        mat.emissive.setHex(0xff9500);
        mat.emissiveIntensity = 0.35;
        mat.toneMapped = false;
        materials.turnLeftLed = mat;
      }
      if (mName === "Mat_led_ambre_d") {
        mat.color.setHex(0x6b3200);
        mat.emissive.setHex(0xff9500);
        mat.emissiveIntensity = 0.35;
        mat.toneMapped = false;
        materials.turnRightLed = mat;
      }
      if (mName === "Mat_led_vert") {
        mat.color.setHex(0x0c4a20);
        mat.emissive.setHex(0x1fe060);
        mat.emissiveIntensity = 1.25;
        mat.toneMapped = false;
        materials.batLed = mat;
      }
      if (mName === "Mat_led_cyan") {
        mat.color.setHex(0x064052);
        mat.emissive.setHex(0x14d8ff);
        mat.emissiveIntensity = 1.35;
        mat.toneMapped = false;
        materials.gpsLed = mat;
      }
    });

    // Masquer les câbles de démo par défaut (#28)
    const cablesNode = nodes.get("cables_demo");
    if (cablesNode) cablesNode.visible = false;

    // Helper d'accès sécurisé aux nœuds
    const setOffsetPos = (name, dx, dy, dz) => {
      const n = nodes.get(name);
      const o = origins.get(name);
      if (!n || !o) return;
      n.position.set(o.pos.x + dx, o.pos.y + dy, o.pos.z + dz);
    };

    const setOffsetRotX = (name, dRx) => {
      const n = nodes.get(name);
      const o = origins.get(name);
      if (!n || !o) return;
      n.rotation.set(o.rot.x + dRx, o.rot.y, o.rot.z);
    };

    const setNodeScaleVis = (name, factor) => {
      const n = nodes.get(name);
      const o = origins.get(name);
      if (!n || !o) return;
      const vis = factor > 0.08;
      n.visible = vis;
      if (vis) {
        const s = 0.86 + 0.14 * factor;
        n.scale.set(o.scale.x * s, o.scale.y * s, o.scale.z * s);
      }
    };

    // --- Initialisation des callouts SVG + HTML pour la vue explosée ---
    const calloutItems = [];
    if (calloutSvg && calloutNodesContainer) {
      calloutSvg.innerHTML = "";
      calloutNodesContainer.innerHTML = "";
      for (const spec of EXPLODED_CALLOUTS) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("class", "callout-line");
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("class", "callout-dot");
        dot.setAttribute("r", "3");
        calloutSvg.append(line, dot);

        const el = document.createElement("div");
        el.className = `callout-item callout-align-${spec.align}`;
        el.innerHTML = `
          <span class="callout-num">${spec.num}</span>
          <strong class="callout-title">${spec.title}</strong>
          <span class="callout-sub">${spec.sub}</span>
        `;
        calloutNodesContainer.append(el);
        calloutItems.push({ spec, line, dot, el });
      }
    }

    // --- État cible (piloté par scrollytelling + configurateur) et état lissé (60 FPS) ---
    const target = {
      // Orientation et caméra chorégraphiées
      rotY: -0.44,
      rotX: 0.1,
      camDist: 0.56,
      camY: 0.03,
      shiftScreenX: 0, // 0 = centré (Hero), >0 = décalé à droite (chapitres avec texte à gauche)
      // Visibilité des modules (0..1)
      showBike: 1,
      showCligno: 1,
      showRemote: 0,
      showPochette: 1,
      showAxs: 1,
      showGps: 1,
      // Décompositions mécaniques (0..1)
      explode: 0,
      pouchOpen: 0,
      // Signaux lumineux
      braking: false,
      turnSignal: null, // null | 'left' | 'right'
      // Opacité globale du canvas & callouts
      stageOpacity: 1,
      calloutOpacity: 0,
    };

    const current = {
      rotY: target.rotY,
      rotX: target.rotX,
      camDist: target.camDist,
      camY: target.camY,
      shiftScreenX: target.shiftScreenX,
      showBike: target.showBike,
      showCligno: target.showCligno,
      showRemote: target.showRemote,
      showPochette: target.showPochette,
      showAxs: target.showAxs,
      showGps: target.showGps,
      explode: target.explode,
      pouchOpen: target.pouchOpen,
      stageOpacity: target.stageOpacity,
      calloutOpacity: target.calloutOpacity,
      brakeGlow: 0,
      // Rotation libre utilisateur (drag-to-spin)
      userRotY: 0,
      userRotX: 0,
      userTargetRotY: 0,
      userTargetRotX: 0,
    };

    // --- Drag-to-spin libre à la souris / tactile (sans jamais bloquer le scroll vertical) ---
    let dragging = false;
    let activePointerId = null;
    let lastX = 0;
    let lastY = 0;

    const isInteractiveEl = (el) =>
      Boolean(el?.closest?.("a, button, input, select, textarea, label, dialog, [data-no-drag]"));

    function onPointerDown(e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (current.stageOpacity < 0.25) return;
      if (isInteractiveEl(e.target)) return;
      dragging = true;
      activePointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      document.documentElement.classList.add("is-spinning-3d");
    }

    function onPointerMove(e) {
      if (!dragging || e.pointerId !== activePointerId) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      current.userTargetRotY += dx * 0.0085;
      current.userTargetRotX = clamp(current.userTargetRotX + dy * 0.005, -0.58, 0.58);
      onUserSpinChange?.(true);
    }

    function onPointerUp(e) {
      if (e.pointerId !== activePointerId) return;
      dragging = false;
      activePointerId = null;
      document.documentElement.classList.remove("is-spinning-3d");
    }

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    // --- Boucle de rendu 60 FPS ---
    const tempVec = new THREE.Vector3();
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    function updateCallouts(vw, vh) {
      if (!calloutSvg || !calloutNodesContainer) return;
      const rawAlpha = vw < 860 ? 0 : current.calloutOpacity;
      const alpha = rawAlpha < 0.06 ? 0 : rawAlpha;
      calloutSvg.style.opacity = alpha.toFixed(3);
      calloutNodesContainer.style.opacity = alpha.toFixed(3);
      if (alpha === 0) return;

      calloutSvg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
      rootPivot.updateMatrixWorld(true);

      for (const item of calloutItems) {
        const node = nodes.get(item.spec.nodeName);
        if (!node || !node.visible) {
          item.line.style.display = "none";
          item.dot.style.display = "none";
          item.el.style.display = "none";
          continue;
        }
        item.line.style.display = "";
        item.dot.style.display = "";
        item.el.style.display = "";

        node.getWorldPosition(tempVec);
        tempVec.project(camera);

        const ax = (tempVec.x * 0.5 + 0.5) * vw;
        const ay = (-tempVec.y * 0.5 + 0.5) * vh;

        const lx = item.spec.slotX * vw;
        const ly = item.spec.slotY * vh;

        // Point d'attache propre sur le bord du libellé
        const lineEndX = item.spec.align === "left" ? lx - 10 : lx + 10;

        item.dot.setAttribute("cx", ax.toFixed(1));
        item.dot.setAttribute("cy", ay.toFixed(1));
        item.line.setAttribute("x1", ax.toFixed(1));
        item.line.setAttribute("y1", ay.toFixed(1));
        item.line.setAttribute("x2", lineEndX.toFixed(1));
        item.line.setAttribute("y2", ly.toFixed(1));

        item.el.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
      }
    }

    function applySceneFrame(dt) {
      const reduced = prefersReducedMotion();
      const k = reduced ? 1 : 1 - Math.exp(-dt * 11.5);
      const kCam = reduced ? 1 : 1 - Math.exp(-dt * 9.0);

      current.rotY = lerp(current.rotY, target.rotY, kCam);
      current.rotX = lerp(current.rotX, target.rotX, kCam);
      current.camDist = lerp(current.camDist, target.camDist, kCam);
      current.camY = lerp(current.camY, target.camY, kCam);
      current.shiftScreenX = lerp(current.shiftScreenX, target.shiftScreenX, kCam);

      current.showBike = lerp(current.showBike, target.showBike, k);
      current.showCligno = lerp(current.showCligno, target.showCligno, k);
      current.showRemote = lerp(current.showRemote, target.showRemote, k);
      current.showPochette = lerp(current.showPochette, target.showPochette, k);
      current.showAxs = lerp(current.showAxs, target.showAxs, k);
      current.showGps = lerp(current.showGps, target.showGps, k);
      current.explode = lerp(current.explode, target.explode, k);
      current.pouchOpen = lerp(current.pouchOpen, target.pouchOpen, k);
      current.stageOpacity = lerp(current.stageOpacity, target.stageOpacity, k);
      current.calloutOpacity = lerp(current.calloutOpacity, target.calloutOpacity, k);
      current.brakeGlow = lerp(current.brakeGlow, target.braking ? 1 : 0, k * 1.4);

      current.userRotY = lerp(current.userRotY, current.userTargetRotY, k * 1.35);
      current.userRotX = lerp(current.userRotX, current.userTargetRotX, k * 1.35);

      canvasHost.style.opacity = current.stageOpacity.toFixed(3);
      if (current.stageOpacity < 0.01) return;

      const { w: vw, h: vh } = getViewportSize();
      const isCompact = vw < 900;

      // Micro-flottement vivant ultra-subtil en Hero
      const idleFloatY = reduced ? 0 : Math.sin(elapsed * 1.35) * 0.0022;
      const idleSwayY = reduced ? 0 : Math.sin(elapsed * 0.65) * 0.035;

      // Orientation du produit (chorégraphie scroll + drag libre utilisateur)
      rootPivot.rotation.set(
        clamp(current.rotX + current.userRotX, -0.75, 0.75),
        current.rotY + current.userRotY + idleSwayY,
        0
      );
      rootPivot.position.set(0, idleFloatY, 0);

      // Caméra côté -Z regardant vers +Z : lookTarget.x > 0 décale l'objet vers la DROITE de l'écran !
      const dist = isCompact ? current.camDist * 1.32 : current.camDist;
      const lateralShift = isCompact ? 0 : current.shiftScreenX;
      const verticalShift = isCompact && current.shiftScreenX > 0.02 ? -0.092 : 0;

      camera.position.set(lateralShift, current.camY + verticalShift, -dist);
      camera.lookAt(lateralShift, current.camY + verticalShift, 0);

      // --- 1. Vélo contexte (tige carbone + selle — selle masquée en vue explosée comme studio-eclate.webp) ---
      const bikeNode = nodes.get("velo_contexte");
      if (bikeNode) {
        bikeNode.visible = current.showBike > 0.05;
        setOffsetPos("velo_contexte", 0, 0, current.explode * 0.018);
      }
      const showSaddle = current.explode < 0.35;
      for (const sName of ["velo_selle", "velo_chariot_selle", "velo_rail_selle_g", "velo_rail_selle_d"]) {
        const sn = nodes.get(sName);
        if (sn) sn.visible = showSaddle;
      }

      // --- 2. Base + caches affleurants + porte articulée + tiroir batterie/PCB ---
      const exp = current.explode;
      const cligOn = current.showCligno;
      const axsOn = current.showAxs;
      const gpsOn = current.showGps;
      const pouchOn = current.showPochette;

      // Caches affleurants affichés quand le module correspondant est absent (et hors explosion)
      const setCacheVis = (name, show) => {
        const n = nodes.get(name);
        if (n) n.visible = show;
      };
      setCacheVis("base_cache_flanc_g", cligOn < 0.35 && exp < 0.25);
      setCacheVis("base_cache_flanc_d", cligOn < 0.35 && exp < 0.25);
      setCacheVis("base_cache_dessus_axs", axsOn < 0.35 && exp < 0.25);
      setCacheVis("base_cache_dessus_gps", gpsOn < 0.35 && exp < 0.25);

      // Porte arrière articulée + tiroir batterie interne qui sort en -Z
      setOffsetRotX("base_porte_charniere", -1.42 * exp);
      setOffsetPos("base_electronique_interne", 0, 0, -0.048 * exp);
      setOffsetPos("base_tiroir_batteries", 0, 0, -0.016 * exp);

      // Collier légèrement écarté en vue explosée
      setOffsetPos("base_collier_coque_av", 0, 0, 0.012 * exp);
      setOffsetPos("base_collier_coque_ar", 0, 0, 0.008 * exp);

      // --- 3. Clignotants gauche/droite (+X / -X) + télécommande guidon ---
      const cligSlide = (1 - cligOn) * 0.055 + exp * 0.048;
      setNodeScaleVis("mod_clignotants", cligOn);
      setOffsetPos("clignotant_g", cligSlide, 0, 0);
      setOffsetPos("clignotant_d", -cligSlide, 0, 0);

      const remoteFactor = clamp(current.showRemote * cligOn, 0, 1);
      setNodeScaleVis("mod_telecommande_guidon", remoteFactor);
      setOffsetPos("mod_telecommande_guidon", (1 - remoteFactor) * 0.045 + exp * 0.025, 0.005, 0);

      // --- 4. Pochette Cordura (-Y) + séparation coque inf / kit dépannage ---
      const pouchVis = pouchOn;
      setNodeScaleVis("mod_pochette", pouchVis);
      const pouchDrop = (1 - pouchVis) * 0.068 + exp * 0.024;
      setOffsetPos("mod_pochette", 0, -pouchDrop, 0);

      const openPouch = Math.max(exp, current.pouchOpen);
      setOffsetPos("pochette_contenu_interne", 0, -0.046 * openPouch, 0);
      setOffsetPos("pochette_coque_inf", 0, -0.088 * openPouch, 0);
      setOffsetPos("pochette_renfort_bas", 0, -0.088 * openPouch, 0);

      // --- 5. Adaptateur SRAM AXS (+Y) + capot articulé + cartouche ---
      setNodeScaleVis("mod_adaptateur_axs", axsOn);
      const axsLift = (1 - axsOn) * 0.055 + exp * 0.044;
      setOffsetPos("mod_adaptateur_axs", 0, axsLift, 0);
      setOffsetRotX("axs_capot_charniere", 1.55 * exp);
      setOffsetPos("axs_batterie_cartouche", 0, 0.034 * exp, 0);

      // --- 6. Module GPS antivol (+Y / -Z) ---
      setNodeScaleVis("mod_gps", gpsOn);
      const gpsLift = (1 - gpsOn) * 0.052 + exp * 0.042;
      setOffsetPos("mod_gps", 0, gpsLift, -0.016 * exp);

      // --- 7. Pilotage temps réel des vrais matériaux LED Blender ---
      if (materials.stopLed) {
        materials.stopLed.emissiveIntensity = lerp(0.85, 2.35, current.brakeGlow);
      }
      brakePointLight.intensity = lerp(0, 0.025, current.brakeGlow);

      // Clignotement 1,19 Hz (< 3 flashs/s WCAG 2.3.1)
      const blinkOn = !reduced && target.turnSignal !== null && Math.sin(elapsed * 7.4) > 0;
      const leftActive = cligOn > 0.5 && target.turnSignal === "left" && (reduced || blinkOn);
      const rightActive = cligOn > 0.5 && target.turnSignal === "right" && (reduced || blinkOn);

      if (materials.turnLeftLed) {
        materials.turnLeftLed.emissiveIntensity = leftActive ? 1.85 : 0.25;
      }
      if (materials.turnRightLed) {
        materials.turnRightLed.emissiveIntensity = rightActive ? 1.85 : 0.25;
      }
      if (materials.batLed) {
        materials.batLed.emissiveIntensity = 1.2;
      }
      if (materials.gpsLed) {
        const pulse = reduced ? 1 : 0.72 + 0.28 * Math.sin(elapsed * 3.1);
        materials.gpsLed.emissiveIntensity = 1.35 * pulse;
      }

      renderer.render(scene, camera);
      updateCallouts(vw, vh);
    }

    function animate(now) {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.12, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;
      applySceneFrame(dt);
    }

    function onResize() {
      const { w, h } = getViewportSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener("resize", onResize, { passive: true });

    if (fallbackEl) fallbackEl.hidden = true;
    rafId = window.requestAnimationFrame(animate);
    onReady?.("webgl");

    return {
      mode: "webgl",
      updateTarget(next) {
        Object.assign(target, next);
      },
      resetUserRotation() {
        current.userTargetRotY = 0;
        current.userTargetRotX = 0;
        onUserSpinChange?.(false);
      },
      hasUserRotation() {
        return Math.abs(current.userTargetRotY) > 0.02 || Math.abs(current.userTargetRotX) > 0.02;
      },
      dispose() {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        envTex.dispose();
        renderer.dispose();
      },
    };
  } catch {
    onReady?.("fallback");
    return createFallbackStage({ fallbackEl });
  }
}

export { smoothstep, lerp, clamp };
