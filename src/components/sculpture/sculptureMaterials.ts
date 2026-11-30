import * as THREE from 'three';

export interface SculptureMaterialSet {
  obsidianRibbon: THREE.MeshPhysicalMaterial;
  graphiteGimbal: THREE.MeshStandardMaterial;
  smokedCore: THREE.MeshPhysicalMaterial;
  brushedTitanium: THREE.MeshPhysicalMaterial;
  meridianWire: THREE.MeshStandardMaterial;
  limeInlay: THREE.MeshPhysicalMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  textures: THREE.Texture[];
  dispose: () => void;
}

/**
 * Generates a fine procedural brushed-titanium grain map on an offscreen 2D canvas.
 * Kept in linear color space for roughness/bump channel modulation.
 */
function createBrushedGrainTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    // Deterministic pseudo-random brushed streaks (zero external assets)
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < size; y++) {
      const base = 116 + Math.floor(rand() * 26);
      ctx.fillStyle = `rgb(${base},${base},${base})`;
      ctx.fillRect(0, y, size, 1);

      // Subtle micro-grooves
      if (rand() > 0.72) {
        const streakVal = 96 + Math.floor(rand() * 56);
        const startX = Math.floor(rand() * size);
        const len = 60 + Math.floor(rand() * 220);
        ctx.fillStyle = `rgba(${streakVal},${streakVal},${streakVal},0.45)`;
        ctx.fillRect(startX, y, len, 1);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft studio radial contact-shadow falloff texture so the sculpture
 * reads as physically grounded inside the hero stage.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const grad = ctx.createRadialGradient(cx, cx, 4, cx, cx, cx);
    grad.addColorStop(0.0, 'rgba(0, 0, 0, 0.78)');
    grad.addColorStop(0.32, 'rgba(0, 0, 0, 0.42)');
    grad.addColorStop(0.66, 'rgba(0, 0, 0, 0.14)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSculptureMaterials(maxAnisotropy: number): SculptureMaterialSet {
  const brushedGrain = createBrushedGrainTexture(maxAnisotropy);
  const shadowTex = createContactShadowTexture();

  // Primary silhouette: dark brushed obsidian titanium with clearcoat highlights
  const obsidianRibbon = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#141816'),
    metalness: 0.9,
    roughness: 0.24,
    roughnessMap: brushedGrain,
    bumpMap: brushedGrain,
    bumpScale: 0.0045,
    clearcoat: 0.68,
    clearcoatRoughness: 0.14,
    anisotropy: 0.72,
    envMapIntensity: 1.45,
  });

  // Secondary structure: matte satin bead-blasted graphite (>= 0.24 roughness contrast)
  const graphiteGimbal = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#272C29'),
    metalness: 0.76,
    roughness: 0.5,
    bumpMap: brushedGrain,
    bumpScale: 0.0025,
    envMapIntensity: 1.05,
  });

  // Central monolith: deep faceted smoked obsidian crystal with sharp clearcoat speculars
  const smokedCore = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#060807'),
    metalness: 0.48,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    ior: 1.72,
    reflectivity: 1.0,
    flatShading: true,
    envMapIntensity: 1.38,
  });

  // Structural accents: polished cool titanium caliper ribs
  const brushedTitanium = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#5A625D'),
    metalness: 0.95,
    roughness: 0.19,
    anisotropy: 0.65,
    envMapIntensity: 1.35,
  });

  // Hairline calibration meridian
  const meridianWire = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#474E4A'),
    metalness: 0.84,
    roughness: 0.34,
    transparent: true,
    opacity: 0.68,
    envMapIntensity: 1.0,
  });

  // Restrained anodized electric-lime architectural inlay (zero neon glow)
  const limeInlay = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#B9F928'),
    emissive: new THREE.Color('#7EB510'),
    emissiveIntensity: 0.34,
    metalness: 0.48,
    roughness: 0.22,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.1,
  });

  // Grounding studio contact shadow
  const contactShadow = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.58,
  });

  const textures = [brushedGrain, shadowTex];
  const materials: THREE.Material[] = [
    obsidianRibbon,
    graphiteGimbal,
    smokedCore,
    brushedTitanium,
    meridianWire,
    limeInlay,
    contactShadow,
  ];

  return {
    obsidianRibbon,
    graphiteGimbal,
    smokedCore,
    brushedTitanium,
    meridianWire,
    limeInlay,
    contactShadow,
    textures,
    dispose: () => {
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
