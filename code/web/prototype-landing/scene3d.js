/**
 * Moteur de visualisation 3D temps réel (Three.js ESM) + fallback vectoriel 2.5D synchronisé.
 * Modélise le vélo partiel (tige de selle carbone 73° + selle + rails) et l'assemblage
 * animé en direct de chaque module Startech Signal R1.
 */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion() {
  return window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
}

/**
 * Crée une géométrie extrudée à coins arrondis et chanfreins doux (aspect CAO industriel).
 */
function createBeveledBlock(THREE, width, height, depth, radius = 0.45, bevel = 0.14) {
  const hw = width / 2 - bevel;
  const hh = height / 2 - bevel;
  const r = Math.min(radius, hw * 0.9, hh * 0.9);
  const shape = new THREE.Shape();

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.1, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10,
  });
  geom.center();
  return geom;
}

/**
 * Génère une texture tissée procédurale (carbone mat ou textile Cordura balistique).
 */
function createWeaveTexture(THREE, { baseHex, accentHex, cell = 8, repeatX = 6, repeatY = 6 }) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const parity = ((x / cell) + (y / cell)) % 2 === 0;
      ctx.fillStyle = parity ? accentHex : baseHex;
      ctx.fillRect(x, y, cell - 1, cell - 1);
      if (parity) {
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(x, y, cell - 1, 2);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Génère une texture halo radial pour simuler l'éclat lumineux des LED sans post-processing lourd.
 */
function createGlowTexture(THREE, innerRgba, midRgba) {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.38, midRgba);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Génère une sérigraphie discrète pour la cartouche SRAM AXS.
 */
function createAxsBadgeTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#17191f";
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = "#2f3542";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 112);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "700 34px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SRAM", 128, 56);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 22px monospace";
  ctx.fillText("eTap AXS · 7.4V", 128, 92);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Génère une texture de pictogramme flèche pour la télécommande guidon.
 */
function createArrowCapTexture(THREE, direction) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#141821";
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = "#f59e0b";
  ctx.fillStyle = "#f59e0b";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  if (direction === "left") {
    ctx.moveTo(78, 34);
    ctx.lineTo(42, 64);
    ctx.lineTo(78, 94);
  } else {
    ctx.moveTo(50, 34);
    ctx.lineTo(86, 64);
    ctx.lineTo(50, 94);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Construit un environnement lumineux studio procédural (PMREM) pour des reflets réalistes.
 */
function createStudioEnvironment(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x10141e);

  const makePanel = (color, intensity, w, h, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    envScene.add(mesh);
  };

  // Softbox zénithale
  makePanel(0xffffff, 2.8, 22, 16, [0, 14, 2], [Math.PI / 2, 0, 0]);
  // Rim latéral gauche froid (bleu-blanc studio)
  makePanel(0xdbeafe, 2.2, 16, 10, [-14, 4, 8], [0, Math.PI / 2.3, 0]);
  // Fill latéral droit neutre chaud
  makePanel(0xfff1e6, 1.7, 16, 10, [14, 3, -4], [0, -Math.PI / 2.2, 0]);
  // Bande arrière douce
  makePanel(0x93c5fd, 1.4, 20, 6, [0, 6, -15], [0, 0, 0]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/**
 * Crée un chevron 3D net orienté à gauche ou à droite.
 */
function createChevronGeometry(THREE, direction, scale = 1, depth = 0.24) {
  const s = scale;
  const dir = direction === "left" ? -1 : 1;
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.15 * s);
  shape.lineTo(dir * 0.55 * s, 1.15 * s);
  shape.lineTo(dir * 1.18 * s, 0);
  shape.lineTo(dir * 0.55 * s, -1.15 * s);
  shape.lineTo(0, -1.15 * s);
  shape.lineTo(dir * 0.62 * s, 0);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geom.center();
  return geom;
}

/**
 * Fallback vectoriel 2.5D complet si WebGL ou le CDN Three.js est indisponible.
 */
function createFallback2DRenderer(fallbackHost) {
  fallbackHost.hidden = false;
  fallbackHost.innerHTML = `
    <svg class="fallback-svg" viewBox="0 0 640 440" role="img" aria-label="Vue technique 2.5D du module Startech Signal R1">
      <defs>
        <radialGradient id="fb-bg-night" cx="55%" cy="48%" r="60%">
          <stop offset="0%" stop-color="#1c2335" />
          <stop offset="100%" stop-color="#090b10" />
        </radialGradient>
        <radialGradient id="fb-bg-studio" cx="55%" cy="45%" r="65%">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </radialGradient>
        <linearGradient id="fb-titanium" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8" />
          <stop offset="50%" stop-color="#475569" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
        <linearGradient id="fb-carbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#111318" />
          <stop offset="55%" stop-color="#272d3a" />
          <stop offset="100%" stop-color="#0c0e13" />
        </linearGradient>
        <filter id="fb-glow-red" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="fb-glow-amber" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect id="fb-backdrop" width="640" height="440" rx="18" fill="url(#fb-bg-night)" />
      <ellipse cx="340" cy="382" rx="180" ry="22" fill="#000000" opacity="0.35" />

      <!-- Tige de selle carbone inclinée 73° + selle -->
      <g id="fb-bike">
        <g transform="rotate(17 195 220)">
          <rect x="176" y="88" width="38" height="295" rx="6" fill="url(#fb-carbon)" stroke="#334155" stroke-width="1.5" />
          <rect x="170" y="346" width="50" height="18" rx="4" fill="#1e293b" stroke="#475569" />
        </g>
        <!-- Rails de selle -->
        <path d="M128 96 Q205 112 288 94" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
        <path d="M142 104 Q212 118 278 102" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
        <!-- Selle -->
        <path d="M98 76 Q170 46 286 58 Q318 64 316 80 Q296 98 214 96 Q142 96 102 88 Z" fill="#181c24" stroke="#3b4354" stroke-width="2" />
      </g>

      <!-- Collier alu CNC + bras -->
      <g id="fb-collar" class="fb-part">
        <g transform="rotate(17 195 220)">
          <rect x="166" y="156" width="58" height="36" rx="7" fill="url(#fb-titanium)" stroke="#cbd5e1" stroke-width="1.2" />
          <line x1="166" y1="174" x2="224" y2="174" stroke="#0f172a" stroke-width="2" />
          <circle cx="182" cy="165" r="4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.2" />
          <circle cx="182" cy="183" r="4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.2" />
        </g>
        <path d="M222 174 L288 182 L288 206 L218 198 Z" fill="#273041" stroke="#475569" stroke-width="1.5" />
      </g>

      <!-- Module GPS (antenne supérieure sur le bras) -->
      <g id="fb-gps" class="fb-part fb-hidden">
        <rect x="234" y="152" width="54" height="24" rx="7" fill="#111827" stroke="#06b6d4" stroke-width="1.6" />
        <circle cx="261" cy="164" r="4.5" fill="#22d3ee" />
        <circle id="fb-gps-ring" cx="261" cy="150" r="18" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7" />
        <text x="261" y="128" text-anchor="middle" fill="#67e8f9" font-size="11" font-family="monospace" font-weight="600">GNSS · 85 dB</text>
      </g>

      <!-- Module Adaptateur AXS (dock supérieur) -->
      <g id="fb-axs" class="fb-part fb-hidden">
        <rect x="310" y="138" width="92" height="40" rx="8" fill="#181d27" stroke="#475569" stroke-width="1.5" />
        <rect x="326" y="126" width="60" height="38" rx="6" fill="#0f131a" stroke="#94a3b8" stroke-width="1.4" />
        <text x="356" y="149" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace" font-weight="700">AXS 7.4V</text>
        <circle cx="336" cy="166" r="2.5" fill="#eab308" />
        <circle cx="345" cy="166" r="2.5" fill="#eab308" />
      </g>

      <!-- Pochette Cordura sous boîtier -->
      <g id="fb-pouch" class="fb-part fb-hidden">
        <path id="fb-pouch-shell" d="M238 228 L442 228 Q456 232 452 254 L434 316 Q426 332 406 332 L254 326 Q234 324 232 302 Z" fill="#171b24" stroke="#475569" stroke-width="2" />
        <line x1="254" y1="242" x2="434" y2="246" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3" />
        <rect x="322" y="236" width="12" height="16" rx="2" fill="#cbd5e1" />
        <g id="fb-pouch-interior" opacity="0">
          <!-- Chambre à air enroulée -->
          <ellipse cx="294" cy="285" rx="34" ry="26" fill="none" stroke="#94a3b8" stroke-width="10" />
          <ellipse cx="294" cy="285" rx="20" ry="15" fill="none" stroke="#64748b" stroke-width="6" />
          <!-- Démonte-pneus & CO2 -->
          <rect x="352" y="264" width="66" height="11" rx="5" fill="#f97316" />
          <rect x="356" y="284" width="58" height="14" rx="7" fill="#cbd5e1" />
          <text x="350" y="316" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">Chambre à air + CO2 + outils</text>
        </g>
      </g>

      <!-- Boîtier Base Signal R1 -->
      <g id="fb-core" class="fb-part">
        <rect x="282" y="172" width="174" height="66" rx="14" fill="#181d28" stroke="#475569" stroke-width="2" />
        <!-- 4 LED vertes batterie -->
        <g id="fb-battery">
          <rect x="324" y="179" width="14" height="5" rx="2" fill="#22c55e" />
          <rect x="342" y="179" width="14" height="5" rx="2" fill="#22c55e" />
          <rect x="360" y="179" width="14" height="5" rx="2" fill="#22c55e" />
          <rect x="378" y="179" width="14" height="5" rx="2" fill="#22c55e" />
        </g>
        <!-- Optique feu stop central -->
        <rect x="310" y="192" width="118" height="34" rx="8" fill="#3a0a10" stroke="#7f1d1d" stroke-width="1.5" />
        <rect id="fb-stop-bar" x="318" y="199" width="102" height="20" rx="5" fill="#dc2626" filter="url(#fb-glow-red)" />
      </g>

      <!-- Clignotants ailettes gauche / droite -->
      <g id="fb-turn-left" class="fb-part fb-hidden">
        <path d="M242 184 L282 178 L282 232 L242 226 Q230 205 242 184 Z" fill="#1f2533" stroke="#64748b" stroke-width="1.5" />
        <path id="fb-chev-left" d="M270 192 L252 205 L270 218" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g id="fb-turn-right" class="fb-part fb-hidden">
        <path d="M496 184 L456 178 L456 232 L496 226 Q508 205 496 184 Z" fill="#1f2533" stroke="#64748b" stroke-width="1.5" />
        <path id="fb-chev-right" d="M468 192 L486 205 L468 218" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      </g>

      <!-- Télécommande guidon -->
      <g id="fb-remote" class="fb-part fb-hidden" transform="translate(490 318)">
        <rect x="0" y="0" width="116" height="54" rx="12" fill="#141822" stroke="#475569" stroke-width="1.5" />
        <text x="58" y="15" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">TÉLÉCOMMANDE GUIDON</text>
        <rect id="fb-rem-l" x="14" y="22" width="38" height="22" rx="6" fill="#262e3d" />
        <rect id="fb-rem-r" x="64" y="22" width="38" height="22" rx="6" fill="#262e3d" />
        <text x="33" y="37" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="700">◄</text>
        <text x="83" y="37" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="700">►</text>
      </g>
    </svg>
  `;

  const el = (id) => fallbackHost.querySelector(`#${id}`);
  let currentState = null;
  let blinkPhase = false;
  let paused = false;

  const blinkInterval = window.setInterval(() => {
    if (paused || !currentState?.turnSignal) {
      blinkPhase = false;
    } else {
      blinkPhase = !blinkPhase;
    }
    paint(currentState);
  }, 420);

  function paint(state) {
    if (!state) return;
    currentState = state;
    paused = Boolean(state.motionPaused);

    const backdrop = el("fb-backdrop");
    if (backdrop) {
      backdrop.setAttribute(
        "fill",
        state.lighting === "studio" ? "url(#fb-bg-studio)" : "url(#fb-bg-night)"
      );
    }

    const exp = state.exploded ? 1 : 0;
    const setPart = (id, visible, dx, dy) => {
      const node = el(id);
      if (!node) return;
      node.classList.toggle("fb-hidden", !visible);
      node.style.transform = `translate(${dx * exp}px, ${dy * exp}px)`;
    };

    setPart("fb-collar", true, -24, 0);
    setPart("fb-core", true, 12, 0);
    setPart("fb-turn-left", state.modules.has("clignotants"), -28, 0);
    setPart("fb-turn-right", state.modules.has("clignotants"), 46, 0);
    setPart("fb-remote", state.modules.has("clignotants"), 0, 0);
    setPart("fb-pouch", state.modules.has("pochette"), 4, 34);
    setPart("fb-axs", state.modules.has("adaptateur_axs"), 8, -32);
    setPart("fb-gps", state.modules.has("gps"), -14, -26);

    const stopBar = el("fb-stop-bar");
    if (stopBar) {
      stopBar.setAttribute("fill", state.braking ? "#ff3b4a" : "#c81e2b");
      stopBar.setAttribute("opacity", state.braking ? "1" : "0.82");
    }

    const leftOn = state.modules.has("clignotants") && state.turnSignal === "left" && blinkPhase;
    const rightOn = state.modules.has("clignotants") && state.turnSignal === "right" && blinkPhase;

    const chevL = el("fb-chev-left");
    const chevR = el("fb-chev-right");
    if (chevL) {
      chevL.setAttribute("stroke", leftOn ? "#ffb020" : "#6b370b");
      chevL.setAttribute("filter", leftOn ? "url(#fb-glow-amber)" : "none");
    }
    if (chevR) {
      chevR.setAttribute("stroke", rightOn ? "#ffb020" : "#6b370b");
      chevR.setAttribute("filter", rightOn ? "url(#fb-glow-amber)" : "none");
    }

    const remL = el("fb-rem-l");
    const remR = el("fb-rem-r");
    if (remL) remL.setAttribute("fill", leftOn ? "#78350f" : "#262e3d");
    if (remR) remR.setAttribute("fill", rightOn ? "#78350f" : "#262e3d");

    const shell = el("fb-pouch-shell");
    const interior = el("fb-pouch-interior");
    if (shell && interior) {
      shell.setAttribute("fill-opacity", state.pouchXray ? "0.26" : "1");
      interior.setAttribute("opacity", state.pouchXray ? "1" : "0");
    }
  }

  return {
    mode: "2d-fallback",
    updateState(state) {
      paint(state);
    },
    resetCamera() {
      // No-op en mode 2.5D vectoriel
    },
    dispose() {
      window.clearInterval(blinkInterval);
    },
  };
}

/**
 * Initialise la scène 3D Three.js interactive ou bascule proprement sur le rendu 2.5D fallback.
 */
export async function createProductStage({ canvasHost, fallbackHost, onModeReady }) {
  try {
    const [THREE, { OrbitControls }] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
    ]);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(320, canvasHost.clientWidth || 680);
    const height = Math.max(320, canvasHost.clientHeight || 480);
    renderer.setSize(width, height, false);
    renderer.domElement.className = "three-canvas";
    canvasHost.innerHTML = "";
    canvasHost.appendChild(renderer.domElement);
    fallbackHost.hidden = true;

    const scene = new THREE.Scene();
    const nightBg = new THREE.Color(0x090c14);
    const studioBg = new THREE.Color(0xe6ebf3);
    scene.background = nightBg.clone();
    scene.fog = new THREE.Fog(nightBg.clone(), 55, 130);
    scene.environment = createStudioEnvironment(THREE, renderer);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.5, 220);
    const defaultCamPos = new THREE.Vector3(-22.5, 8.6, 34.5);
    const explodedCamPos = new THREE.Vector3(-27.0, 10.2, 41.5);
    const defaultTarget = new THREE.Vector3(-0.6, 0.5, 2.2);
    const explodedTarget = new THREE.Vector3(-0.6, 0.2, 2.2);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 16;
    controls.maxDistance = 62;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI * 0.55;
    controls.update();

    // --- Éclairage studio calibré (lisibilité maximale en mode Nuit & Studio) ---
    const hemiLight = new THREE.HemisphereLight(0xe2ecff, 0x161f32, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(-18, 26, 22);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 5;
    keyLight.shadow.camera.far = 85;
    keyLight.shadow.camera.left = -24;
    keyLight.shadow.camera.right = 24;
    keyLight.shadow.camera.top = 24;
    keyLight.shadow.camera.bottom = -24;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 1.95);
    rimLight.position.set(16, 20, -16);
    scene.add(rimLight);

    const underFillLight = new THREE.DirectionalLight(0x94a3b8, 1.15);
    underFillLight.position.set(-12, -10, 20);
    scene.add(underFillLight);

    const fillLight = new THREE.PointLight(0xff2a3c, 1.25, 28);
    fillLight.position.set(0, 1.2, 13.5);
    scene.add(fillLight);

    // --- Sol studio cyclorama + projection lumineuse au freinage ---
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090c14,
      roughness: 0.9,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(54, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -12.6;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorGrid = new THREE.PolarGridHelper(26, 12, 5, 64, 0x1b2436, 0x121826);
    floorGrid.position.y = -12.56;
    scene.add(floorGrid);

    // Projection rouge discrète au sol lors du freinage STOP
    const redGlowTex = createGlowTexture(THREE, "rgba(255,48,68,0.88)", "rgba(255,20,40,0.32)");
    const amberGlowTex = createGlowTexture(
      THREE,
      "rgba(255,176,32,0.95)",
      "rgba(255,140,10,0.32)"
    );
    const brakeFloorMat = new THREE.MeshBasicMaterial({
      map: redGlowTex,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const brakeFloorGlow = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), brakeFloorMat);
    brakeFloorGlow.rotation.x = -Math.PI / 2;
    brakeFloorGlow.position.set(0, -12.52, 7.2);
    scene.add(brakeFloorGlow);

    // --- Matériaux partagés haut de gamme ---
    const carbonTex = createWeaveTexture(THREE, {
      baseHex: "#151922",
      accentHex: "#242a38",
      cell: 8,
      repeatX: 4,
      repeatY: 12,
    });
    const corduraTex = createWeaveTexture(THREE, {
      baseHex: "#2a3140",
      accentHex: "#3e485c",
      cell: 4,
      repeatX: 10,
      repeatY: 10,
    });

    const matCarbon = new THREE.MeshStandardMaterial({
      map: carbonTex,
      roughness: 0.42,
      metalness: 0.2,
    });
    const matTitanium = new THREE.MeshStandardMaterial({
      color: 0x9aa5b6,
      roughness: 0.26,
      metalness: 0.88,
    });
    const matDarkAlu = new THREE.MeshStandardMaterial({
      color: 0x2d3546,
      roughness: 0.34,
      metalness: 0.78,
    });
    const matBodyMatte = new THREE.MeshStandardMaterial({
      color: 0x1e2430,
      roughness: 0.52,
      metalness: 0.18,
    });
    const matElastomer = new THREE.MeshStandardMaterial({
      color: 0x101217,
      roughness: 0.85,
      metalness: 0.04,
    });
    const matStainless = new THREE.MeshStandardMaterial({
      color: 0xd1d8e3,
      roughness: 0.22,
      metalness: 0.94,
    });
    const matLensSmoked = new THREE.MeshPhysicalMaterial({
      color: 0x2b0a10,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const matGoldPin = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.25,
      metalness: 0.95,
    });

    // Root produit (centré proprement)
    const productRoot = new THREE.Group();
    scene.add(productRoot);

    // =========================================================================
    // 1. CONTEXTE VÉLO : Tige de selle carbone inclinée à 73° + selle + rails
    // =========================================================================
    const bikeGroup = new THREE.Group();
    productRoot.add(bikeGroup);

    // Géométrie vélo réelle : tige inclinée à 73° (haut vers l'arrière +Z, bas vers l'avant -Z)
    const postTiltRad = THREE.MathUtils.degToRad(16);
    const postPivotZ = -3.6;
    const seatpostAssembly = new THREE.Group();
    seatpostAssembly.position.set(0, 0, postPivotZ);
    seatpostAssembly.rotation.x = postTiltRad;
    bikeGroup.add(seatpostAssembly);

    // Tube de selle carbone Ø 3,16 cm (rayon 1,58)
    const seatpost = new THREE.Mesh(
      new THREE.CylinderGeometry(1.58, 1.58, 22.8, 36),
      matCarbon
    );
    seatpost.position.y = -1.6;
    seatpost.castShadow = true;
    seatpost.receiveShadow = true;
    seatpostAssembly.add(seatpost);

    // Tube cadre inférieur + collier cadre discret
    const frameCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.94, 1.94, 1.7, 32),
      matDarkAlu
    );
    frameCollar.position.y = -10.5;
    seatpostAssembly.add(frameCollar);

    const frameStub = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 1.96, 3.0, 32),
      matBodyMatte
    );
    frameStub.position.y = -12.4;
    seatpostAssembly.add(frameStub);

    // Tête de tige de selle + chariot rails (au sommet yLocal = +9.4)
    const seatClampHead = new THREE.Mesh(
      createBeveledBlock(THREE, 2.8, 1.5, 4.0, 0.4, 0.14),
      matDarkAlu
    );
    seatClampHead.position.set(0, 9.3, 0);
    seatClampHead.rotation.x = -postTiltRad;
    seatpostAssembly.add(seatClampHead);

    // Selle route/gravel stylisée alignée exactement sur la tête de tige
    const saddleGroup = new THREE.Group();
    saddleGroup.position.set(0, 10.0, postPivotZ + 9.4 * Math.sin(postTiltRad) - 1.2);
    bikeGroup.add(saddleGroup);

    // 2 rails titane cintrés
    [-1.65, 1.65].forEach((xOffset) => {
      const railCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(xOffset, 0.45, -7.8),
        new THREE.Vector3(xOffset, -0.5, -1.6),
        new THREE.Vector3(xOffset, -0.5, 3.2),
        new THREE.Vector3(xOffset * 1.15, 0.45, 7.0),
      ]);
      const rail = new THREE.Mesh(
        new THREE.TubeGeometry(railCurve, 28, 0.28, 12, false),
        matTitanium
      );
      rail.castShadow = true;
      saddleGroup.add(rail);
    });

    // Coque selle aérodynamique (nez vers -Z, arrière vers +Z)
    const saddleShape = new THREE.Shape();
    saddleShape.moveTo(0, -10.2);
    saddleShape.bezierCurveTo(2.0, -9.4, 2.5, -4.4, 4.6, 0.8);
    saddleShape.bezierCurveTo(6.4, 4.8, 6.0, 8.2, 3.2, 9.0);
    saddleShape.quadraticCurveTo(0, 8.0, -3.2, 9.0);
    saddleShape.bezierCurveTo(-6.0, 8.2, -6.4, 4.8, -4.6, 0.8);
    saddleShape.bezierCurveTo(-2.5, -4.4, -2.0, -9.4, 0, -10.2);

    const saddleGeom = new THREE.ExtrudeGeometry(saddleShape, {
      depth: 0.95,
      bevelEnabled: true,
      bevelThickness: 0.46,
      bevelSize: 0.4,
      bevelSegments: 5,
    });
    saddleGeom.rotateX(Math.PI / 2);
    saddleGeom.center();
    const saddleMesh = new THREE.Mesh(saddleGeom, matElastomer);
    saddleMesh.position.set(0, 1.3, -0.4);
    saddleMesh.castShadow = true;
    saddleGroup.add(saddleMesh);

    // =========================================================================
    // 2. BASE INCLUSE (49 € TTC) : Collier Alu CNC + Bras + Boîtier + Stop + 4 LED
    // =========================================================================
    const collarY = 1.45;
    const collarZ = postPivotZ + collarY * Math.tan(postTiltRad);
    const collarGroup = new THREE.Group();
    collarGroup.position.set(0, collarY, collarZ);
    productRoot.add(collarGroup);

    const collarTilted = new THREE.Group();
    collarTilted.rotation.x = postTiltRad;
    collarGroup.add(collarTilted);

    // Insert élastomère intérieur
    const collarInsert = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.78, 3.3, 32),
      matElastomer
    );
    collarTilted.add(collarInsert);

    // Double bride CNC aluminium brossé
    [-0.82, 0.82].forEach((yPos) => {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(2.26, 2.26, 1.32, 36),
        matTitanium
      );
      ring.position.y = yPos;
      ring.castShadow = true;
      collarTilted.add(ring);
    });

    // Pattes de serrage avant + 2 vis antivol Torx inox
    const clampLug = new THREE.Mesh(
      createBeveledBlock(THREE, 1.6, 2.9, 1.5, 0.25, 0.08),
      matTitanium
    );
    clampLug.position.set(0, 0, -2.1);
    collarTilted.add(clampLug);

    [-0.78, 0.78].forEach((yPos) => {
      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 1.9, 16),
        matStainless
      );
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(0, yPos, -2.25);
      collarTilted.add(bolt);
    });

    // Bras rigide court (liaison IMU sans vibration)
    const armGroup = new THREE.Group();
    armGroup.position.set(0, 1.6, 0.8);
    productRoot.add(armGroup);

    const armMesh = new THREE.Mesh(
      createBeveledBlock(THREE, 2.8, 2.1, 4.2, 0.35, 0.14),
      matDarkAlu
    );
    armMesh.castShadow = true;
    armGroup.add(armMesh);

    // Boîtier principal Signal R1
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 1.3, 5.1);
    productRoot.add(coreGroup);

    const coreBody = new THREE.Mesh(
      createBeveledBlock(THREE, 9.2, 4.6, 5.4, 0.85, 0.24),
      matBodyMatte
    );
    coreBody.castShadow = true;
    coreBody.receiveShadow = true;
    coreGroup.add(coreBody);

    // Cadre optique arrière chanfreiné + fond réflecteur rouge rubis
    const bezelFrame = new THREE.Mesh(
      createBeveledBlock(THREE, 8.4, 3.8, 0.65, 0.65, 0.12),
      matDarkAlu
    );
    bezelFrame.position.set(0, 0, 2.55);
    coreGroup.add(bezelFrame);

    const reflectorBackMat = new THREE.MeshStandardMaterial({
      color: 0x5c0914,
      emissive: 0x8f0d1c,
      emissiveIntensity: 0.85,
      roughness: 0.25,
      metalness: 0.3,
    });
    const reflectorBack = new THREE.Mesh(
      createBeveledBlock(THREE, 7.5, 3.0, 0.14, 0.5, 0.03),
      reflectorBackMat
    );
    reflectorBack.position.set(0, 0, 2.74);
    coreGroup.add(reflectorBack);

    // 3 barrettes LED rouge haute intensité (Feu position / STOP)
    const stopLedMat = new THREE.MeshStandardMaterial({
      color: 0xff3b4c,
      emissive: 0xff192e,
      emissiveIntensity: 2.6,
      roughness: 0.12,
      metalness: 0.02,
    });

    const stopBarsGroup = new THREE.Group();
    stopBarsGroup.position.set(0, 0, 2.84);
    coreGroup.add(stopBarsGroup);

    [-0.78, 0, 0.78].forEach((yRow, idx) => {
      const barWidth = idx === 1 ? 6.7 : 5.9;
      const bar = new THREE.Mesh(
        createBeveledBlock(THREE, barWidth, 0.44, 0.2, 0.14, 0.04),
        stopLedMat
      );
      bar.position.y = yRow;
      stopBarsGroup.add(bar);
    });

    // Optique polycarbonate translucide brillante devant les LED
    const frontLens = new THREE.Mesh(
      createBeveledBlock(THREE, 7.6, 3.1, 0.14, 0.52, 0.04),
      matLensSmoked
    );
    frontLens.position.set(0, 0, 2.98);
    coreGroup.add(frontLens);

    // Halo lumineux plan aligné sur la face optique (zéro Z-clipping en vue 3/4 !)
    const stopGlowMat = new THREE.MeshBasicMaterial({
      map: redGlowTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    const stopGlowPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 6.2), stopGlowMat);
    stopGlowPlane.position.set(0, 0, 3.09);
    coreGroup.add(stopGlowPlane);

    // Face supérieure : Témoin batterie 4 LED vertes
    const batBezel = new THREE.Mesh(
      createBeveledBlock(THREE, 4.4, 0.24, 1.2, 0.2, 0.05),
      matElastomer
    );
    batBezel.position.set(0, 2.32, 1.35);
    coreGroup.add(batBezel);

    const batLedMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    for (let i = 0; i < 4; i++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.44), batLedMat);
      led.position.set(-1.35 + i * 0.9, 2.43, 1.35);
      coreGroup.add(led);
    }

    // Bouchon USB-C étanche sur le flanc inférieur-arrière
    const usbFlap = new THREE.Mesh(
      createBeveledBlock(THREE, 1.5, 0.62, 0.2, 0.14, 0.03),
      matElastomer
    );
    usbFlap.position.set(-2.9, -1.65, -2.68);
    coreGroup.add(usbFlap);

    // Rail inférieur aluminium (pour la pochette clippable)
    const bottomRail = new THREE.Mesh(
      createBeveledBlock(THREE, 5.2, 0.36, 4.4, 0.12, 0.04),
      matTitanium
    );
    bottomRail.position.set(0, -2.38, -0.1);
    coreGroup.add(bottomRail);

    // =========================================================================
    // 3. MODULE CLIGNOTANTS DIRECTIONNELS + TÉLÉCOMMANDE GUIDON (+25 €)
    // =========================================================================
    const turnLeftMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0xff9f0a,
      emissiveIntensity: 0.45,
      roughness: 0.18,
    });
    const turnRightMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0xff9f0a,
      emissiveIntensity: 0.45,
      roughness: 0.18,
    });

    function buildTurnPod(side) {
      const isLeft = side === "left";
      // Note : vu de l'arrière (+Z regardant vers -Z), gauche du cycliste = -X, droite = +X !
      const sign = isLeft ? -1 : 1;
      const podGroup = new THREE.Group();

      // Ailette profilée biseautée
      const housing = new THREE.Mesh(
        createBeveledBlock(THREE, 3.1, 3.6, 3.4, 0.55, 0.18),
        matDarkAlu
      );
      housing.castShadow = true;
      podGroup.add(housing);

      // Visière optique fumée
      const visor = new THREE.Mesh(
        createBeveledBlock(THREE, 2.6, 2.9, 0.16, 0.35, 0.04),
        matLensSmoked
      );
      visor.position.set(0, 0, 1.74);
      podGroup.add(visor);

      // 2 chevrons LED ambre imbriqués
      const ledMat = isLeft ? turnLeftMat : turnRightMat;
      const chevGeom = createChevronGeometry(THREE, side, 0.82, 0.24);
      [-0.55, 0.45].forEach((offsetX) => {
        const chev = new THREE.Mesh(chevGeom, ledMat);
        chev.position.set(offsetX * sign, 0, 1.58);
        podGroup.add(chev);
      });

      // Halo ambre plan parallèle à la visière (zéro Z-clipping !)
      const glowMat = new THREE.MeshBasicMaterial({
        map: amberGlowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
      });
      const glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.2), glowMat);
      glowPlane.position.set(0, 0, 1.88);
      podGroup.add(glowPlane);

      return { podGroup, glowMat };
    }

    const leftPod = buildTurnPod("left");
    const rightPod = buildTurnPod("right");
    productRoot.add(leftPod.podGroup);
    productRoot.add(rightPod.podGroup);

    // Télécommande sans fil guidon flottante dans l'angle bas-avant (visible quand Clignotants actif)
    const remoteGroup = new THREE.Group();
    productRoot.add(remoteGroup);

    const miniBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 7.6, 24),
      matCarbon
    );
    miniBar.rotation.z = Math.PI / 2;
    miniBar.position.set(0, -0.55, 0);
    remoteGroup.add(miniBar);

    const remoteShell = new THREE.Mesh(
      createBeveledBlock(THREE, 4.1, 1.5, 2.5, 0.36, 0.12),
      matBodyMatte
    );
    remoteShell.position.set(0, 0.55, 0);
    remoteShell.castShadow = true;
    remoteGroup.add(remoteShell);

    const remoteBtnLeftMat = new THREE.MeshStandardMaterial({
      map: createArrowCapTexture(THREE, "left"),
      emissive: 0xff9f0a,
      emissiveIntensity: 0.12,
      roughness: 0.45,
    });
    const remoteBtnRightMat = new THREE.MeshStandardMaterial({
      map: createArrowCapTexture(THREE, "right"),
      emissive: 0xff9f0a,
      emissiveIntensity: 0.12,
      roughness: 0.45,
    });

    const btnMeshL = new THREE.Mesh(
      createBeveledBlock(THREE, 1.55, 0.42, 1.65, 0.22, 0.06),
      remoteBtnLeftMat
    );
    btnMeshL.position.set(-0.92, 1.32, 0);
    remoteGroup.add(btnMeshL);

    const btnMeshR = new THREE.Mesh(
      createBeveledBlock(THREE, 1.55, 0.42, 1.65, 0.22, 0.06),
      remoteBtnRightMat
    );
    btnMeshR.position.set(0.92, 1.32, 0);
    remoteGroup.add(btnMeshR);

    remoteGroup.rotation.set(0.32, 0.48, -0.05);

    // =========================================================================
    // 4. MODULE POCHETTE ÉTANCHE CORDURA (+20 €) + INTÉRIEUR X-RAY
    // =========================================================================
    const pouchGroup = new THREE.Group();
    productRoot.add(pouchGroup);

    const pouchShellMat = new THREE.MeshStandardMaterial({
      map: corduraTex,
      bumpMap: corduraTex,
      bumpScale: 0.1,
      roughness: 0.72,
      metalness: 0.1,
      transparent: true,
      opacity: 1,
    });

    // Corps sacoche profilé sous le boîtier (ne masque JAMAIS la face LED arrière)
    const pouchShell = new THREE.Mesh(
      createBeveledBlock(THREE, 7.6, 5.2, 8.8, 1.15, 0.35),
      pouchShellMat
    );
    pouchShell.castShadow = true;
    pouchShell.receiveShadow = true;
    pouchGroup.add(pouchShell);

    // Bande zippée étanche contrastée + liseré réfléchissant + double curseur inox
    const zipBand = new THREE.Mesh(
      createBeveledBlock(THREE, 7.76, 0.42, 8.96, 0.9, 0.05),
      matTitanium
    );
    zipBand.position.y = 0.72;
    pouchGroup.add(zipBand);

    const pouchTrimBottom = new THREE.Mesh(
      createBeveledBlock(THREE, 7.35, 0.22, 8.55, 0.85, 0.04),
      matTitanium
    );
    pouchTrimBottom.position.y = -2.05;
    pouchGroup.add(pouchTrimBottom);

    [-0.55, 0.55].forEach((zZip) => {
      [-3.94, 3.94].forEach((xSide) => {
        const pull = new THREE.Mesh(
          createBeveledBlock(THREE, 0.34, 0.95, 0.48, 0.08, 0.03),
          matStainless
        );
        pull.position.set(xSide, 0.48, zZip);
        pull.rotation.z = xSide > 0 ? 0.2 : -0.2;
        pouchGroup.add(pull);
      });
    });

    // Rail d'accroche supérieur de la pochette
    const pouchLatch = new THREE.Mesh(
      createBeveledBlock(THREE, 4.8, 0.5, 4.0, 0.14, 0.05),
      matDarkAlu
    );
    pouchLatch.position.set(0, 2.75, 1.2);
    pouchGroup.add(pouchLatch);

    // Contenu interne (visible en vue X-Ray / transparence !)
    const pouchInterior = new THREE.Group();
    pouchGroup.add(pouchInterior);

    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x262930,
      roughness: 0.78,
      metalness: 0.05,
    });
    // Chambre à air enroulée (3 spires caoutchouc + valve Presta laiton)
    [-1.4, 0, 1.4].forEach((zCoil) => {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.55, 14, 28), tubeMat);
      coil.rotation.y = Math.PI / 2;
      coil.position.set(-1.35, -0.15, zCoil);
      pouchInterior.add(coil);
    });
    const prestaValve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1.8, 12),
      matGoldPin
    );
    prestaValve.position.set(-1.35, 1.2, 1.5);
    prestaValve.rotation.z = -0.3;
    pouchInterior.add(prestaValve);

    // 2 démonte-pneus orange sport
    const leverMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.35,
      metalness: 0.08,
    });
    [-0.55, 0.35].forEach((yLev) => {
      const lever = new THREE.Mesh(
        createBeveledBlock(THREE, 0.85, 0.32, 5.8, 0.14, 0.05),
        leverMat
      );
      lever.position.set(1.75, yLev, 0.2);
      pouchInterior.add(lever);
    });

    // Cartouche CO2 aluminium brossé
    const co2Body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 4.4, 20),
      matStainless
    );
    co2Body.rotation.x = Math.PI / 2;
    co2Body.position.set(1.65, -1.25, -0.4);
    pouchInterior.add(co2Body);

    // =========================================================================
    // 5. MODULE ADAPTATEUR BATTERIE SRAM AXS (+15 €)
    // =========================================================================
    const axsGroup = new THREE.Group();
    productRoot.add(axsGroup);

    // Berceau dock supérieur verrouillé avec liseré aluminium CNC bien lisible
    const axsCradle = new THREE.Mesh(
      createBeveledBlock(THREE, 5.1, 1.05, 3.7, 0.35, 0.1),
      matTitanium
    );
    axsCradle.castShadow = true;
    axsGroup.add(axsCradle);

    // 2 broches dorées de contact secours mutuel
    [-0.55, 0.55].forEach((xPin) => {
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.48, 12),
        matGoldPin
      );
      pin.position.set(xPin, 0.55, 1.05);
      axsGroup.add(pin);
    });

    // Cartouche batterie SRAM eTap AXS clipsée (badge lisible dessus ET face arrière/flanc)
    const axsBadgeTex = createAxsBadgeTexture(THREE);
    const axsBadgeMat = new THREE.MeshStandardMaterial({
      map: axsBadgeTex,
      roughness: 0.35,
      metalness: 0.2,
    });
    const axsSideMat = new THREE.MeshStandardMaterial({
      color: 0x2c3445,
      roughness: 0.38,
      metalness: 0.32,
    });
    const axsCartridgeMat = [
      axsBadgeMat,
      axsBadgeMat,
      axsBadgeMat,
      axsSideMat,
      axsBadgeMat,
      axsSideMat,
    ];
    const axsCartridge = new THREE.Mesh(
      new THREE.BoxGeometry(3.95, 1.65, 2.65),
      axsCartridgeMat
    );
    axsCartridge.position.set(0, 1.18, -0.1);
    axsCartridge.castShadow = true;
    axsGroup.add(axsCartridge);

    // Loquet de verrouillage arrière AXS + barre LED statut verte
    const axsLatch = new THREE.Mesh(
      createBeveledBlock(THREE, 1.7, 1.25, 0.45, 0.12, 0.04),
      matStainless
    );
    axsLatch.position.set(0, 1.08, -1.52);
    axsGroup.add(axsLatch);

    const axsLedBar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 0.14), batLedMat);
    axsLedBar.position.set(0, 0.22, 1.88);
    axsGroup.add(axsLedBar);

    // =========================================================================
    // 6. MODULE GPS ANTIVOL GNSS + ALARME 85 dB (+45 €)
    // =========================================================================
    const gpsGroup = new THREE.Group();
    productRoot.add(gpsGroup);

    // Aileron GNSS discret avec coque gris titane contrastée
    const gpsFin = new THREE.Mesh(
      createBeveledBlock(THREE, 3.4, 1.65, 3.5, 0.42, 0.14),
      matTitanium
    );
    gpsFin.castShadow = true;
    gpsGroup.add(gpsFin);

    // Capot supérieur anthracite + bandeau cyan GNSS lumineux
    const gpsCap = new THREE.Mesh(
      createBeveledBlock(THREE, 2.8, 0.45, 2.8, 0.3, 0.08),
      matDarkAlu
    );
    gpsCap.position.y = 0.85;
    gpsGroup.add(gpsCap);

    const piezoMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 2.6,
      roughness: 0.2,
    });
    const gpsBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.28, 24), piezoMat);
    gpsBeacon.position.set(0, 1.12, 0);
    gpsGroup.add(gpsBeacon);

    // Bandeau latéral cyan visible en vue 3/4 (alarme 85 dB)
    const gpsSideStrip = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.24, 1.8), piezoMat);
    gpsSideStrip.position.set(0, 0.05, 0);
    gpsGroup.add(gpsSideStrip);

    // Anneaux radar antivol cyan pulsants au-dessus du module GNSS
    const gpsRings = [];
    for (let i = 0; i < 2; i++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.28, 44), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 1.32, 0);
      gpsGroup.add(ring);
      gpsRings.push({ mesh: ring, mat: ringMat, phase: i * 0.5 });
    }

    // Lignes d'axes CAO en vue éclatée
    const guideLineMat = new THREE.LineDashedMaterial({
      color: 0x60a5fa,
      dashSize: 0.45,
      gapSize: 0.3,
      transparent: true,
      opacity: 0,
    });
    const guidePoints = [
      // Axe X clignotants
      new THREE.Vector3(-12, 1.3, 5.1),
      new THREE.Vector3(12, 1.3, 5.1),
      // Axe Y pochette + AXS
      new THREE.Vector3(0, -10.5, 4.2),
      new THREE.Vector3(0, 9.2, 4.2),
      // Axe Z collier -> boîtier
      new THREE.Vector3(0, 1.5, -5.5),
      new THREE.Vector3(0, 1.5, 10.5),
    ];
    const guideGeom = new THREE.BufferGeometry().setFromPoints(guidePoints);
    const guideLines = new THREE.LineSegments(guideGeom, guideLineMat);
    guideLines.computeLineDistances();
    productRoot.add(guideLines);

    // =========================================================================
    // ÉTAT ANIMÉ & INTERPOLATION FLUIDE
    // =========================================================================
    const state = {
      modules: new Set(),
      braking: false,
      turnSignal: null, // null | 'left' | 'right'
      exploded: false,
      pouchXray: false,
      lighting: "night", // 'night' | 'studio'
      motionPaused: false,
    };

    const anim = {
      clignotants: 0,
      pochette: 0,
      adaptateur_axs: 0,
      gps: 0,
      exploded: 0,
      pouchOpacity: 1,
      lightBlend: 0, // 0 = night, 1 = studio
      cameraResetT: 1,
      camStartPos: defaultCamPos.clone(),
      camStartTarget: defaultTarget.clone(),
      camGoalPos: defaultCamPos.clone(),
      camGoalTarget: defaultTarget.clone(),
    };

    function tweenCameraTo(goalPos, goalTarget) {
      anim.camStartPos.copy(camera.position);
      anim.camStartTarget.copy(controls.target);
      anim.camGoalPos.copy(goalPos);
      anim.camGoalTarget.copy(goalTarget);
      anim.cameraResetT = 0;
    }

    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    function applyPositions(dt) {
      const reduced = prefersReducedMotion();
      const speed = reduced ? 1 : Math.min(1, dt * 8.5);
      const lerp = (curr, target, factor) => curr + (target - curr) * factor;

      anim.clignotants = lerp(anim.clignotants, state.modules.has("clignotants") ? 1 : 0, speed);
      anim.pochette = lerp(anim.pochette, state.modules.has("pochette") ? 1 : 0, speed);
      anim.adaptateur_axs = lerp(
        anim.adaptateur_axs,
        state.modules.has("adaptateur_axs") ? 1 : 0,
        speed
      );
      anim.gps = lerp(anim.gps, state.modules.has("gps") ? 1 : 0, speed);
      anim.exploded = lerp(anim.exploded, state.exploded ? 1 : 0, speed);
      anim.pouchOpacity = lerp(anim.pouchOpacity, state.pouchXray ? 0.2 : 1.0, speed);
      anim.lightBlend = lerp(anim.lightBlend, state.lighting === "studio" ? 1 : 0, speed * 0.8);

      const exp = anim.exploded;

      // Base : collier, bras, boîtier central
      collarGroup.position.set(0, collarY, collarZ - exp * 1.8);
      armGroup.position.set(0, collarY, collarZ + 2.8 + exp * 0.4);
      coreGroup.position.set(0, 1.3, 4.4 + exp * 1.9);

      // Clignotants gauche/droite (glissent depuis l'extérieur sur l'axe X)
      const turnVis = anim.clignotants > 0.015;
      leftPod.podGroup.visible = turnVis;
      rightPod.podGroup.visible = turnVis;
      remoteGroup.visible = turnVis;
      if (turnVis) {
        const slideX = (1 - anim.clignotants) * 4.8 + exp * 2.8;
        const s = 0.84 + 0.16 * anim.clignotants;
        leftPod.podGroup.position.set(-(6.15 + slideX), 1.3, 4.7 + exp * 1.9);
        rightPod.podGroup.position.set(6.15 + slideX, 1.3, 4.7 + exp * 1.9);
        leftPod.podGroup.scale.setScalar(s);
        rightPod.podGroup.scale.setScalar(s);

        // Télécommande guidon positionnée visiblement dans le cadre bas-gauche
        const remDrop = (1 - anim.clignotants) * 3.2;
        remoteGroup.position.set(-9.6, -4.8 - remDrop, 5.6);
        remoteGroup.scale.setScalar(0.84 + 0.16 * anim.clignotants);
      }

      // Pochette étanche (se clipse par le dessous sur l'axe Y)
      const pouchVis = anim.pochette > 0.015;
      pouchGroup.visible = pouchVis;
      if (pouchVis) {
        const dropY = (1 - anim.pochette) * 5.2 + exp * 2.9;
        pouchGroup.position.set(0, -3.75 - dropY, 2.3 + exp * 1.0);
        pouchGroup.scale.setScalar(0.86 + 0.14 * anim.pochette);
        pouchShellMat.opacity = anim.pouchOpacity * Math.min(1, anim.pochette * 1.4);
        pouchShellMat.depthWrite = anim.pouchOpacity > 0.65;
        pouchInterior.visible = anim.pouchOpacity < 0.88;
      }

      // Adaptateur AXS (se verrouille au sommet du boîtier sur l'axe Y)
      const axsVis = anim.adaptateur_axs > 0.015;
      axsGroup.visible = axsVis;
      if (axsVis) {
        const liftY = (1 - anim.adaptateur_axs) * 4.2 + exp * 2.6;
        axsGroup.position.set(0, 4.15 + liftY, 3.15 + exp * 1.9);
        axsGroup.scale.setScalar(0.85 + 0.15 * anim.adaptateur_axs);
      }

      // Module GPS antivol (se clipse au-dessus du bras rigide)
      const gpsVis = anim.gps > 0.015;
      gpsGroup.visible = gpsVis;
      if (gpsVis) {
        const liftGps = (1 - anim.gps) * 4.0 + exp * 2.5;
        gpsGroup.position.set(0, 3.25 + liftGps, 0.15 - exp * 0.4);
        gpsGroup.scale.setScalar(0.84 + 0.16 * anim.gps);
      }

      // Guides CAO en vue éclatée
      guideLineMat.opacity = exp * 0.55;

      // Éclairage Night vs Studio
      scene.background.copy(nightBg).lerp(studioBg, anim.lightBlend);
      scene.fog.color.copy(scene.background);
      floorMat.color.setHex(0x090c14).lerp(new THREE.Color(0xdce3ee), anim.lightBlend);
      hemiLight.intensity = 0.85 + anim.lightBlend * 0.85;
      keyLight.intensity = 2.25 + anim.lightBlend * 0.65;
      floorGrid.visible = anim.lightBlend < 0.55;

      // Signaux lumineux : Freinage STOP (plan aligné, zéro Z-clipping)
      const brakeTargetEmissive = state.braking ? 6.2 : 2.6;
      stopLedMat.emissiveIntensity = lerp(stopLedMat.emissiveIntensity, brakeTargetEmissive, 0.25);
      stopLedMat.color.setHex(state.braking ? 0xff9aa2 : 0xff3b4c);
      reflectorBackMat.emissiveIntensity = lerp(
        reflectorBackMat.emissiveIntensity,
        state.braking ? 2.6 : 0.85,
        0.25
      );
      stopGlowMat.opacity = lerp(stopGlowMat.opacity, state.braking ? 0.92 : 0.44, 0.22);
      const glowScale = state.braking ? 1.32 : 0.96;
      stopGlowPlane.scale.set(glowScale, glowScale, 1);
      fillLight.intensity = lerp(fillLight.intensity, state.braking ? 3.5 : 1.15, 0.22);
      brakeFloorMat.opacity = lerp(
        brakeFloorMat.opacity,
        state.braking ? (state.lighting === "studio" ? 0.24 : 0.65) : 0.16,
        0.2
      );

      // Signaux lumineux : Clignotants (fréquence ~1,19 Hz < 3 flashs/s WCAG 2.3.1)
      const blinkActive =
        !state.motionPaused && state.turnSignal !== null && Math.sin(elapsed * 7.5) > 0;
      const leftLit = state.modules.has("clignotants") && state.turnSignal === "left" && blinkActive;
      const rightLit =
        state.modules.has("clignotants") && state.turnSignal === "right" && blinkActive;

      turnLeftMat.emissiveIntensity = leftLit ? 5.2 : 0.55;
      turnLeftMat.color.setHex(leftLit ? 0xffe082 : 0xd97706);
      leftPod.glowMat.opacity = leftLit ? 0.88 : 0.14;
      remoteBtnLeftMat.emissiveIntensity = leftLit ? 2.4 : 0.25;

      turnRightMat.emissiveIntensity = rightLit ? 5.2 : 0.55;
      turnRightMat.color.setHex(rightLit ? 0xffe082 : 0xd97706);
      rightPod.glowMat.opacity = rightLit ? 0.88 : 0.14;
      remoteBtnRightMat.emissiveIntensity = rightLit ? 2.4 : 0.25;

      // Pulse radar GPS antivol
      if (gpsVis) {
        gpsRings.forEach((r) => {
          const cycle = reduced || state.motionPaused ? 0.35 : (elapsed * 0.65 + r.phase) % 1;
          const sc = 0.72 + cycle * 2.3;
          r.mesh.scale.setScalar(sc);
          r.mesh.position.y = 1.25 + cycle * 1.4;
          r.mat.opacity = (1 - cycle) * 0.82 * anim.gps;
        });
      }

      // Transition caméra lissée (reset / vue éclatée)
      if (anim.cameraResetT < 1) {
        anim.cameraResetT = Math.min(1, anim.cameraResetT + (reduced ? 1 : dt * 2.6));
        const ease = 1 - Math.pow(1 - anim.cameraResetT, 3);
        camera.position.lerpVectors(anim.camStartPos, anim.camGoalPos, ease);
        controls.target.lerpVectors(anim.camStartTarget, anim.camGoalTarget, ease);
      }
    }

    function animate(now) {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!state.motionPaused) {
        elapsed += dt;
      }
      applyPositions(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(280, Math.floor(entry.contentRect.width));
        const h = Math.max(280, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(canvasHost);

    rafId = window.requestAnimationFrame(animate);
    onModeReady?.("webgl");

    return {
      mode: "webgl",
      updateState(next) {
        const prevExploded = state.exploded;
        state.modules = new Set(next.modules);
        state.braking = Boolean(next.braking);
        state.turnSignal = next.turnSignal || null;
        state.exploded = Boolean(next.exploded);
        state.pouchXray = Boolean(next.pouchXray);
        state.lighting = next.lighting === "studio" ? "studio" : "night";
        state.motionPaused = Boolean(next.motionPaused);

        if (state.exploded !== prevExploded) {
          tweenCameraTo(
            state.exploded ? explodedCamPos : defaultCamPos,
            state.exploded ? explodedTarget : defaultTarget
          );
        }
      },
      resetCamera() {
        tweenCameraTo(
          state.exploded ? explodedCamPos : defaultCamPos,
          state.exploded ? explodedTarget : defaultTarget
        );
      },
      dispose() {
        window.cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        controls.dispose();
        renderer.dispose();
      },
    };
  } catch {
    onModeReady?.("2d-fallback");
    return createFallback2DRenderer(fallbackHost);
  }
}
