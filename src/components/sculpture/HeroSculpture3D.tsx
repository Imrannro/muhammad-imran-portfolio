import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  createTwistedRibbonAssembly,
  createMachinedGimbalGeometry,
  createObsidianCoreGeometry,
  createCaliperArcGeometry,
  createMeridianRingGeometry,
  createDatumPinGeometry,
} from './sculptureGeometry';
import { createSculptureMaterials } from './sculptureMaterials';

interface HeroSculpture3DProps {
  reducedMotion: boolean;
  onReady: () => void;
  onFallback: () => void;
}

// Pre-allocated math helpers at module scope (zero GC inside animation loop)
const _camBase = new THREE.Vector3(0, 0.22, 5.75);

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, WARP) purely from the
 * GPU renderer string so rendering cost adapts without changing scene composition.
 */
function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const HeroSculpture3D: React.FC<HeroSculpture3DProps> = ({
  reducedMotion,
  onReady,
  onFallback,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(reducedMotion);
  const onReadyRef = useRef(onReady);
  const onFallbackRef = useRef(onFallback);

  reducedMotionRef.current = reducedMotion;
  onReadyRef.current = onReady;
  onFallbackRef.current = onFallback;

  const syncMotionRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    syncMotionRef.current?.();
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallbackRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height, false);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.copy(_camBase);
    camera.lookAt(0, 0, 0);

    // Procedural Studio Environment Map (RoomEnvironment + PMREMGenerator)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Balanced 3-Point Studio Lighting Rig + Restrained Lime Edge Reflection
    const hemiLight = new THREE.HemisphereLight(0xc2d0dc, 0x101411, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 2.7);
    keyLight.position.set(3.8, 5.2, 4.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 2.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.radius = 4;
    }
    scene.add(keyLight);

    // Cool architectural rim light to carve obsidian edges from the dark canvas
    const rimLight = new THREE.DirectionalLight(0xd9e6f2, 1.85);
    rimLight.position.set(-4.6, 2.8, -3.2);
    scene.add(rimLight);

    // Subtle warm-neutral fill from lower-front-left
    const fillLight = new THREE.DirectionalLight(0x9fb0a8, 0.55);
    fillLight.position.set(-3.0, -2.0, 3.2);
    scene.add(fillLight);

    // Restrained electric-lime underside bounce accent (kisses bevels, zero neon wash)
    const limeBounce = new THREE.PointLight(0xb9f928, 0.72, 8.5, 2);
    limeBounce.position.set(1.9, -1.6, 1.4);
    scene.add(limeBounce);

    // Studio Softbox RectAreaLight on hardware GPU for elongated metallic highlights
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xf6faf7, 3.2, 3.6, 1.1);
      softbox.position.set(2.4, 3.0, 2.6);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Build Materials & Composite Multi-Part Procedural Sculpture (8 distinct parts)
    const materials = createSculptureMaterials(renderer.capabilities.getMaxAnisotropy());
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableExtraMaterials: THREE.Material[] = [];

    const sculptureRoot = new THREE.Group();
    sculptureRoot.position.set(0, 0.08, 0);
    scene.add(sculptureRoot);

    // 1. Primary Silhouette: Twisted Chamfered Obsidian Ribbon + Precision Lime Inlay
    const primaryAssembly = new THREE.Group();
    primaryAssembly.rotation.set(0.32, 0.24, -0.18);
    sculptureRoot.add(primaryAssembly);

    const { ribbonGeometry, inlayGeometry } = createTwistedRibbonAssembly(220);
    disposableGeometries.push(ribbonGeometry, inlayGeometry);

    const ribbonMesh = new THREE.Mesh(ribbonGeometry, materials.obsidianRibbon);
    ribbonMesh.castShadow = !isSoftwareGl;
    ribbonMesh.receiveShadow = !isSoftwareGl;
    primaryAssembly.add(ribbonMesh);

    const inlayMesh = new THREE.Mesh(inlayGeometry, materials.limeInlay);
    primaryAssembly.add(inlayMesh);

    // 2. Secondary Read: Inner Machined Graphite Gimbal Ring + 3 Datum Pins
    const gimbalGroup = new THREE.Group();
    gimbalGroup.rotation.set(Math.PI * 0.36, 0.22, -0.34);
    sculptureRoot.add(gimbalGroup);

    const gimbalGeo = createMachinedGimbalGeometry();
    disposableGeometries.push(gimbalGeo);
    const gimbalMesh = new THREE.Mesh(gimbalGeo, materials.graphiteGimbal);
    gimbalMesh.castShadow = !isSoftwareGl;
    gimbalMesh.receiveShadow = !isSoftwareGl;
    gimbalGroup.add(gimbalMesh);

    const pinGeo = createDatumPinGeometry();
    disposableGeometries.push(pinGeo);
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3 + 0.4;
      const pinMat = i < 2 ? materials.limeInlay : materials.brushedTitanium;
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.set(Math.cos(angle) * 0.745, 0, Math.sin(angle) * 0.745);
      gimbalGroup.add(pinMesh);
    }

    // 3. Secondary Read: Two Opposing Brushed-Titanium Caliper Bridge Arcs + Collar Caps
    const caliperGroup = new THREE.Group();
    caliperGroup.rotation.set(-0.2, 0.5, 0.24);
    sculptureRoot.add(caliperGroup);

    const arcGeoLeft = createCaliperArcGeometry(-1);
    const arcGeoRight = createCaliperArcGeometry(1);
    const collarGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.042, 16);
    disposableGeometries.push(arcGeoLeft, arcGeoRight, collarGeo);

    const leftArc = new THREE.Mesh(arcGeoLeft, materials.brushedTitanium);
    const rightArc = new THREE.Mesh(arcGeoRight, materials.brushedTitanium);
    leftArc.castShadow = !isSoftwareGl;
    rightArc.castShadow = !isSoftwareGl;
    caliperGroup.add(leftArc, rightArc);

    const topCollar = new THREE.Mesh(collarGeo, materials.brushedTitanium);
    topCollar.position.set(0, 0.56, 0);
    const bottomCollar = new THREE.Mesh(collarGeo, materials.brushedTitanium);
    bottomCollar.position.set(0, -0.56, 0);
    caliperGroup.add(topCollar, bottomCollar);

    // 4. Central Anchor: Faceted Smoked Obsidian Monolith Core + Machined Equatorial Collar
    const coreGroup = new THREE.Group();
    sculptureRoot.add(coreGroup);

    const coreGeo = createObsidianCoreGeometry();
    const coreCollarGeo = new THREE.TorusGeometry(0.398, 0.011, 10, 48);
    disposableGeometries.push(coreGeo, coreCollarGeo);
    const coreMesh = new THREE.Mesh(coreGeo, materials.smokedCore);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    const coreCollarMesh = new THREE.Mesh(coreCollarGeo, materials.brushedTitanium);
    coreCollarMesh.rotation.x = Math.PI / 2;
    coreGroup.add(coreMesh, coreCollarMesh);

    // 5. Outer Architectural Meridian Hairline Ring
    const meridianGeo = createMeridianRingGeometry();
    disposableGeometries.push(meridianGeo);
    const meridianMesh = new THREE.Mesh(meridianGeo, materials.meridianWire);
    meridianMesh.rotation.set(Math.PI * 0.39, -0.22, 0.38);
    sculptureRoot.add(meridianMesh);

    // 6. Grounding Contact Shadow Plane + Subtle GPU Shadow Catcher
    const shadowPlaneGeo = new THREE.PlaneGeometry(3.4, 3.4);
    disposableGeometries.push(shadowPlaneGeo);
    const contactShadowMesh = new THREE.Mesh(shadowPlaneGeo, materials.contactShadow);
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.set(0, -1.68, 0);
    scene.add(contactShadowMesh);

    if (!isSoftwareGl) {
      const shadowCatcherMat = new THREE.ShadowMaterial({ opacity: 0.24 });
      disposableExtraMaterials.push(shadowCatcherMat);
      const shadowCatcher = new THREE.Mesh(shadowPlaneGeo, shadowCatcherMat);
      shadowCatcher.rotation.x = -Math.PI / 2;
      shadowCatcher.position.set(0, -1.66, 0);
      shadowCatcher.receiveShadow = true;
      scene.add(shadowCatcher);
    }

    // Pre-warm shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer state (normalized -1..1, gently damped toward resting 0)
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    // Context Loss / Restore Guards
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      onFallbackRef.current();
    };
    const handleContextRestored = () => {
      renderFrame(0);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);

    // Lifecycle & Frame Pacing State
    let disposed = false;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let rafId = 0;
    let timeoutId = 0;
    let elapsed = 0;
    let lastTimestamp = performance.now();

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
        timeoutId = 0;
      }
    }

    function afterSoftwareDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = typeof gl.fenceSync === 'function'
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      gl.flush();

      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 80);
        }
      };
      timeoutId = window.setTimeout(poll, 6);
    }

    function applyPose(timeSec: number, dt: number) {
      // Smooth exponential damping so pointer influence carries natural physical mass
      pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 3.0, dt);
      pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 3.0, dt);

      // Restrained sculptural idle rotation + subtle pointer response (never aggressive)
      sculptureRoot.rotation.y = timeSec * 0.14 + pointerSmooth.x * 0.28;
      sculptureRoot.rotation.x = Math.sin(timeSec * 0.42) * 0.055 + pointerSmooth.y * 0.16;
      sculptureRoot.rotation.z = Math.cos(timeSec * 0.31) * 0.03 - pointerSmooth.x * 0.04;
      sculptureRoot.position.y = 0.08 + Math.sin(timeSec * 0.65) * 0.045;

      // Counter-harmonic internal kinematics
      gimbalGroup.rotation.z = -0.34 - timeSec * 0.11;
      gimbalGroup.rotation.y = 0.22 + Math.sin(timeSec * 0.38) * 0.12;

      caliperGroup.rotation.y = 0.5 + timeSec * 0.085;

      coreGroup.rotation.y = -timeSec * 0.22;
      coreGroup.rotation.x = Math.sin(timeSec * 0.52) * 0.09;

      meridianMesh.rotation.z = 0.38 + timeSec * 0.04;

      // Subtle camera micro-parallax for genuine depth perception
      camera.position.x = _camBase.x + pointerSmooth.x * 0.16;
      camera.position.y = _camBase.y - pointerSmooth.y * 0.11;
      camera.lookAt(0, 0.02, 0);
    }

    function renderFrame(dt: number) {
      if (disposed) return;
      if (!reducedMotionRef.current) {
        elapsed += dt;
        applyPose(elapsed, dt);
      } else {
        // Static curated hero composition when reduced motion is requested
        sculptureRoot.rotation.set(0.08, 0.34, -0.04);
        sculptureRoot.position.set(0, 0.08, 0);
        camera.position.copy(_camBase);
        camera.lookAt(0, 0.02, 0);
      }
      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed || !isVisible || !isPageVisible || reducedMotionRef.current) {
        rafId = 0;
        timeoutId = 0;
        return;
      }

      const now = performance.now();
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      renderFrame(dt);

      if (isSoftwareGl) {
        afterSoftwareDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function startLoopIfActive() {
      if (disposed || !isVisible || !isPageVisible || reducedMotionRef.current) return;
      if (rafId || timeoutId) return;
      lastTimestamp = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    // ResizeObserver for exact responsive framing
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const nextW = Math.max(Math.round(entry.contentRect.width), 1);
        const nextH = Math.max(Math.round(entry.contentRect.height), 1);
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
        if (reducedMotionRef.current) {
          renderFrame(0);
        }
      }
    });
    resizeObserver.observe(container);

    // Pause WebGL loop automatically once Hero scrolls out of view
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoopIfActive();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoopIfActive();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    syncMotionRef.current = () => {
      if (disposed) return;
      if (reducedMotionRef.current) {
        stopLoop();
        pointerTarget.x = 0;
        pointerTarget.y = 0;
        pointerSmooth.x = 0;
        pointerSmooth.y = 0;
        renderFrame(0);
      } else {
        startLoopIfActive();
      }
    };

    // Draw initial curated frame synchronously before signalling ready
    renderFrame(0);
    onReadyRef.current();

    if (!reducedMotionRef.current) {
      startLoopIfActive();
    }

    return () => {
      disposed = true;
      syncMotionRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      disposableGeometries.forEach((g) => g.dispose());
      disposableExtraMaterials.forEach((m) => m.dispose());
      materials.dispose();
      envRT.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default HeroSculpture3D;
