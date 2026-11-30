import * as THREE from 'three';

/**
 * Evaluates a sculptural 3-lobed harmonic closed spine curve in 3D space.
 * Designed as an original architectural Möbius-inspired ribbon path rather than
 * a standard primitive or stock torus knot.
 */
function sampleRibbonSpine(t: number, target: THREE.Vector3): THREE.Vector3 {
  const baseRadius = 1.14 + 0.21 * Math.cos(3 * t);
  const x = baseRadius * Math.cos(t);
  const z = baseRadius * Math.sin(t);
  const y = 0.38 * Math.sin(3 * t) + 0.08 * Math.cos(2 * t);
  return target.set(x, y, z);
}

/**
 * Generates an 8-point chamfered architectural blade cross-section.
 * Sharp 45-degree bevels catch studio specular highlights along the ribbon length.
 */
function createChamferedBladeProfile(width = 0.34, thickness = 0.095, bevel = 0.028): [number, number][] {
  const hw = width * 0.5;
  const ht = thickness * 0.5;
  const b = Math.min(bevel, ht * 0.8, hw * 0.4);
  return [
    [hw - b, ht],
    [hw, ht - b],
    [hw, -(ht - b)],
    [hw - b, -ht],
    [-(hw - b), -ht],
    [-hw, -(ht - b)],
    [-hw, ht - b],
    [-(hw - b), ht],
  ];
}

interface RibbonFrames {
  points: THREE.Vector3[];
  tangents: THREE.Vector3[];
  normals: THREE.Vector3[];
  binormals: THREE.Vector3[];
}

/**
 * Computes a rotation-minimizing (Bishop) parallel-transport frame along the
 * closed spine curve and distributes holonomy evenly so t=0 and t=2pi align seamlessly.
 */
function computeClosedRibbonFrames(segments: number): RibbonFrames {
  const points: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];
  const normals: THREE.Vector3[] = [];
  const binormals: THREE.Vector3[] = [];

  const dt = (Math.PI * 2) / segments;
  const eps = 1e-4;
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i * dt;
    const p = sampleRibbonSpine(t, new THREE.Vector3());
    sampleRibbonSpine(t - eps, pA);
    sampleRibbonSpine(t + eps, pB);
    const tangent = pB.clone().sub(pA).normalize();
    points.push(p);
    tangents.push(tangent);
  }

  // Initial normal perpendicular to tangents[0]
  const up = Math.abs(tangents[0].y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const n0 = new THREE.Vector3().crossVectors(tangents[0], up).normalize();
  const b0 = new THREE.Vector3().crossVectors(tangents[0], n0).normalize();
  normals.push(n0);
  binormals.push(b0);

  const axis = new THREE.Vector3();
  const q = new THREE.Quaternion();

  for (let i = 1; i <= segments; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    const prevN = normals[i - 1];

    axis.crossVectors(prevT, currT);
    const axisLen = axis.length();
    const currN = prevN.clone();
    if (axisLen > 1e-7) {
      axis.divideScalar(axisLen);
      const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(currT), -1, 1));
      q.setFromAxisAngle(axis, angle);
      currN.applyQuaternion(q);
    }
    // Re-orthogonalize against currT
    currN.addScaledVector(currT, -currN.dot(currT)).normalize();
    const currB = new THREE.Vector3().crossVectors(currT, currN).normalize();
    normals.push(currN);
    binormals.push(currB);
  }

  // Measure closure holonomy between end frame and start frame
  const endN = normals[segments];
  const holonomy = Math.atan2(endN.dot(b0), endN.dot(n0));

  // Distribute exact closure correction plus one full sculptural 2*PI twist
  const totalTwist = Math.PI * 2 - holonomy;

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const theta = totalTwist * u;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    const n = normals[i];
    const b = binormals[i];
    const rotN = new THREE.Vector3()
      .addScaledVector(n, cosT)
      .addScaledVector(b, sinT)
      .normalize();
    const rotB = new THREE.Vector3()
      .addScaledVector(n, -sinT)
      .addScaledVector(b, cosT)
      .normalize();

    normals[i] = rotN;
    binormals[i] = rotB;
  }

  return { points, tangents, normals, binormals };
}

export interface RibbonAssemblyGeometries {
  ribbonGeometry: THREE.BufferGeometry;
  inlayGeometry: THREE.BufferGeometry;
}

/**
 * Builds the primary sculptural twisted chamfered obsidian ribbon AND a matching
 * razor-thin precision electric-lime inlay filament embedded along one single outer bevel.
 */
export function createTwistedRibbonAssembly(segments = 220): RibbonAssemblyGeometries {
  const frames = computeClosedRibbonFrames(segments);
  const profile = createChamferedBladeProfile(0.35, 0.095, 0.026);
  const profileLen = profile.length;

  // Duplicate vertices per flat/bevel face strip so edges stay architecturally crisp
  // while remaining silky-smooth along the longitudinal sweep.
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const ringStride = profileLen * 2; // 2 vertices per profile edge (sharp face normals)
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * 6.0; // tile brushed metal grain along length
    const center = frames.points[i];
    const n = frames.normals[i];
    const b = frames.binormals[i];

    for (let e = 0; e < profileLen; e++) {
      const p0 = profile[e];
      const p1 = profile[(e + 1) % profileLen];

      // Edge start vertex
      vertex
        .copy(center)
        .addScaledVector(n, p0[0])
        .addScaledVector(b, p0[1]);
      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(u, e / profileLen);

      // Edge end vertex
      vertex
        .copy(center)
        .addScaledVector(n, p1[0])
        .addScaledVector(b, p1[1]);
      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(u, (e + 1) / profileLen);
    }
  }

  for (let i = 0; i < segments; i++) {
    const rowA = i * ringStride;
    const rowB = (i + 1) * ringStride;
    for (let e = 0; e < profileLen; e++) {
      const a0 = rowA + e * 2;
      const a1 = rowA + e * 2 + 1;
      const b0 = rowB + e * 2;
      const b1 = rowB + e * 2 + 1;

      indices.push(a0, b0, a1);
      indices.push(a1, b0, b1);
    }
  }

  const ribbonGeometry = new THREE.BufferGeometry();
  ribbonGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  ribbonGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  ribbonGeometry.setIndex(indices);
  ribbonGeometry.computeVertexNormals();
  ribbonGeometry.computeBoundingSphere();

  // Single precision hairline inlay tracing one beveled edge of the twisted ribbon
  const inlayPts: THREE.Vector3[] = [];
  const edgeOffsetX = 0.35 * 0.5 + 0.008;
  const edgeOffsetY = 0.0;
  for (let i = 0; i < segments; i++) {
    const pt = frames.points[i]
      .clone()
      .addScaledVector(frames.normals[i], edgeOffsetX)
      .addScaledVector(frames.binormals[i], edgeOffsetY);
    inlayPts.push(pt);
  }
  const inlayCurve = new THREE.CatmullRomCurve3(inlayPts, true, 'centripetal');
  const inlayGeometry = new THREE.TubeGeometry(inlayCurve, segments, 0.011, 8, true);

  return { ribbonGeometry, inlayGeometry };
}

/**
 * Machined inner architectural gimbal ring using stepped LatheGeometry.
 */
export function createMachinedGimbalGeometry(): THREE.BufferGeometry {
  const rIn = 0.68;
  const rOut = 0.81;
  const h = 0.055;
  const b = 0.014;

  const profile: THREE.Vector2[] = [
    new THREE.Vector2(rIn + b, h),
    new THREE.Vector2(rOut - b, h),
    new THREE.Vector2(rOut, h - b),
    new THREE.Vector2(rOut, -(h - b)),
    new THREE.Vector2(rOut - b, -h),
    new THREE.Vector2(rIn + b, -h),
    new THREE.Vector2(rIn, -(h - b)),
    new THREE.Vector2(rIn, h - b),
    new THREE.Vector2(rIn + b, h),
  ];

  const geo = new THREE.LatheGeometry(profile, 72);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Faceted smoked obsidian bipyramidal core monolith with truncated architectural crowns.
 */
export function createObsidianCoreGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.54),
    new THREE.Vector2(0.11, -0.51),
    new THREE.Vector2(0.36, -0.09),
    new THREE.Vector2(0.39, 0.0),
    new THREE.Vector2(0.36, 0.09),
    new THREE.Vector2(0.11, 0.51),
    new THREE.Vector2(0.0, 0.54),
  ];

  const geo = new THREE.LatheGeometry(profile, 8);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted brushed-titanium structural caliper rib bridging the inner gimbal.
 */
export function createCaliperArcGeometry(sign: 1 | -1): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 28;
  const startAngle = -Math.PI * 0.34;
  const endAngle = Math.PI * 0.34;
  const radius = 0.56;

  for (let i = 0; i <= steps; i++) {
    const a = THREE.MathUtils.lerp(startAngle, endAngle, i / steps);
    pts.push(
      new THREE.Vector3(
        sign * Math.cos(a) * radius,
        Math.sin(a) * radius,
        sign * Math.sin(a * 2) * 0.06
      )
    );
  }

  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 36, 0.017, 10, false);
}

/**
 * Fine outer architectural meridian calibration track.
 */
export function createMeridianRingGeometry(): THREE.BufferGeometry {
  return new THREE.TorusGeometry(1.52, 0.0055, 8, 128);
}

/**
 * Precision datum index pin set into the machined gimbal ring.
 */
export function createDatumPinGeometry(): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(0.016, 0.016, 0.145, 12);
}
