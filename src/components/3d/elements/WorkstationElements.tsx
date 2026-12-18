/**
 * Procedural workstation furniture & equipment.
 * Built from real 3D geometry (boxes, cylinders, spheres) with PBR materials
 * — no flat images, no CSS stand-ins. Every object casts shadows and
 * receives environmental reflections.
 */

import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Points,
  PointsMaterial,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from "three";

const OBSIDIAN = 0x050506;
const GRAPHITE = 0x3a3f48;
const METAL_DARK = 0x4a505c;
const GLASS_DARK = 0x2a303a;
const EMBER = 0xff5c1a;
const FROST = 0x8ad4f8;
const CHARCOAL_FLOOR = 0x1a1d24;

/** Shared desk surface material — bright graphite metal for contrast */
const deskMat = new MeshStandardMaterial({
  color: GRAPHITE,
  roughness: 0.3,
  metalness: 0.9,
});

/** Metal frame material */
const frameMat = new MeshStandardMaterial({
  color: METAL_DARK,
  roughness: 0.3,
  metalness: 0.95,
});

/** Glass panel material (monitor glass, tower glass) */
const glassMat = new MeshPhysicalMaterial({
  color: GLASS_DARK,
  metalness: 0.9,
  roughness: 0.08,
  transmission: 0.45,
  thickness: 0.8,
  transparent: true,
  opacity: 0.95,
});

/** Screen emissive material — glowing dark display */
const screenMat = new MeshStandardMaterial({
  color: 0x050506,
  emissive: 0x2a4a6a,
  emissiveIntensity: 5,
  roughness: 0.1,
  metalness: 0.4,
});

/** Emissive accent strip material — defines object edges */
const emberEmissive = new MeshStandardMaterial({
  color: 0xff5c1a,
  emissive: 0xff5c1a,
  emissiveIntensity: 4,
  roughness: 0.1,
  metalness: 0.6,
});

/** Frost emissive accent strip material — defines object edges */
const frostEmissive = new MeshStandardMaterial({
  color: 0x8ad4f8,
  emissive: 0x8ad4f8,
  emissiveIntensity: 3,
  roughness: 0.1,
  metalness: 0.6,
});

/** Plastic / keycap material — lighter for visibility */
const keycapMat = new MeshStandardMaterial({
  color: 0x2a303a,
  roughness: 0.45,
  metalness: 0.15,
});

/**
 * Large detailed desk with drawers, legs, and cable management.
 */
export function Desk() {
  const group = new Group();

  // Desktop
  const top = new Mesh(
    new BoxGeometry(7, 0.5, 3.2),
    deskMat
  );
  top.position.y = 0.9;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  // Emissive edge strip along desktop front edge — defines desk shape
  const deskEdge = new Mesh(
    new BoxGeometry(7.12, 0.06, 0.06),
    emberEmissive
  );
  deskEdge.position.set(0, 1.18, -1.58);
  deskEdge.castShadow = true;
  group.add(deskEdge);

  // Desktop bevel trim (top edge)
  const trim = new Mesh(
    new BoxGeometry(7.1, 0.12, 3.3),
    frameMat
  );
  trim.position.y = 1.06;
  trim.receiveShadow = true;
  group.add(trim);

  // Frost accent strip along desktop back edge
  const deskEdgeBack = new Mesh(
    new BoxGeometry(7.12, 0.06, 0.06),
    frostEmissive
  );
  deskEdgeBack.position.set(0, 1.18, 1.58);
  deskEdgeBack.castShadow = true;
  group.add(deskEdgeBack);

  // Legs (4)
  const legMat = frameMat;
  const legGeo = new CylinderGeometry(0.14, 0.14, 0.9, 8);
  const legPositions: [number, number, number][] = [
    [-3.1, 0.45, -1.4],
    [3.1, 0.45, -1.4],
    [-3.1, 0.45, 1.4],
    [3.1, 0.45, 1.4],
  ];
  legPositions.forEach((pos) => {
    const leg = new Mesh(legGeo, legMat);
    leg.position.set(pos[0], pos[1], pos[2]);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);
  });

  // Stretcher beams between legs
  const beamGeo = new BoxGeometry(6.2, 0.06, 0.06);
  const beamY = 0.45;
  const beams: { pos: [number, number, number]; rot: [number, number, number] }[] = [
    { pos: [0, beamY, -1.4], rot: [0, 0, 0] },
    { pos: [0, beamY, 1.4], rot: [0, 0, 0] },
    { pos: [-3.1, beamY, 0], rot: [0, 0, Math.PI / 2] },
    { pos: [3.1, beamY, 0], rot: [0, 0, Math.PI / 2] },
  ];
  beams.forEach(({ pos, rot }) => {
    const beam = new Mesh(beamGeo, frameMat);
    beam.position.set(pos[0], pos[1], pos[2]);
    beam.rotation.set(rot[0], rot[1], rot[2]);
    beam.castShadow = true;
    group.add(beam);
  });

  // Drawer unit under left side
  const drawer = new Mesh(new BoxGeometry(1.6, 0.7, 2.6), deskMat);
  drawer.position.set(-2.1, 0.55, 0);
  drawer.castShadow = true;
  drawer.receiveShadow = true;
  group.add(drawer);

  const drawerHandle = new Mesh(
    new BoxGeometry(0.04, 0.1, 0.3),
    new MeshStandardMaterial({ color: 0x888888, metalness: 1, roughness: 0.2 })
  );
  drawerHandle.position.set(-1.25, 0.55, 0.01);
  drawerHandle.castShadow = true;
  group.add(drawerHandle);

  return group;
}

/**
 * Dual-monitor setup on a shared arm stand.
 */
export function Monitors() {
  const group = new Group();

  // Monitor stand base
  const base = new Mesh(
    new CylinderGeometry(0.25, 0.35, 0.4, 16),
    frameMat
  );
  base.position.set(0, 0.95, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Stand arm
  const arm = new Mesh(
    new CylinderGeometry(0.06, 0.06, 1.6, 12),
    frameMat
  );
  arm.position.set(0, 1.75, 0.2);
  arm.rotation.x = -0.15;
  arm.castShadow = true;
  group.add(arm);

  // Two monitors
  const monitorW = 1.9;
  const monitorH = 1.15;
  const monitorD = 0.12;

  [-1.05, 1.05].forEach((x) => {
    const monitor = new Group();

    // Bezel frame
    const frame = new Mesh(
      new BoxGeometry(monitorW, monitorH, monitorD + 0.02),
      frameMat
    );
    frame.position.set(x, 2.55, 0.05);
    frame.castShadow = true;
    monitor.add(frame);

    // Frost emissive rim around monitor bezel — defines screen shape
    const monitorRim = new Mesh(
      new BoxGeometry(monitorW + 0.04, monitorH + 0.04, monitorD + 0.02),
      frostEmissive
    );
    monitorRim.position.set(x, 2.55, 0.04);
    monitor.add(monitorRim);

    // Screen glass
    const screen = new Mesh(
      new BoxGeometry(monitorW - 0.08, monitorH - 0.08, monitorD),
      glassMat
    );
    screen.position.set(x, 2.55, 0.08);
    screen.castShadow = true;
    monitor.add(screen);

    // Screen emissive content (dark active display)
    const content = new Mesh(
      new BoxGeometry(monitorW - 0.1, monitorH - 0.1, monitorD + 0.001),
      screenMat
    );
    content.position.set(x, 2.55, 0.135);
    monitor.add(content);

    // Thin monitor stand neck
    const neck = new Mesh(
      new CylinderGeometry(0.05, 0.05, 0.25, 10),
      frameMat
    );
    neck.position.set(x, 1.95, 0.15);
    neck.rotation.x = 0.2;
    neck.castShadow = true;
    monitor.add(neck);

    group.add(monitor);
  });

  return group;
}

/**
 * Mechanical keyboard — base + rows of keycaps.
 */
export function Keyboard() {
  const group = new Group();

  // Base chassis
  const base = new Mesh(
    new BoxGeometry(1.75, 0.14, 0.7),
    frameMat
  );
  base.position.set(0, 0.97, -0.45);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Keycap grid (stylized mechanical keys)
  const keyGeo = new BoxGeometry(0.135, 0.05, 0.135);
  const rows = 5;
  const cols = 14;
  const pitchX = 0.155;
  const pitchY = 0.155;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = new Mesh(keyGeo, keycapMat);
      key.position.set(
        -((cols - 1) * pitchX) / 2 + c * pitchX,
        1.045,
        -0.45 + r * pitchY + 0.02
      );
      key.castShadow = true;
      key.receiveShadow = true;
      group.add(key);
    }
  }

  // Spacebar (wider)
  const space = new Mesh(
    new BoxGeometry(0.75, 0.05, 0.135),
    keycapMat
  );
  space.position.set(0, 1.045, -0.45 + 4 * pitchY + 0.02);
  space.castShadow = true;
  space.receiveShadow = true;
  group.add(space);

  return group;
}

/**
 * Mouse + mousepad.
 */
export function Mouse() {
  const group = new Group();

  // Mousepad
  const pad = new Mesh(
    new BoxGeometry(0.95, 0.02, 0.75),
    new MeshStandardMaterial({ color: 0x080a0f, roughness: 0.8, metalness: 0.1 })
  );
  pad.position.set(1.3, 0.98, 0);
  pad.receiveShadow = true;
  group.add(pad);

  // Mouse body
  const mouse = new Mesh(
    new BoxGeometry(0.26, 0.16, 0.45),
    new MeshStandardMaterial({ color: 0x0f1117, roughness: 0.3, metalness: 0.6 })
  );
  mouse.position.set(1.3, 1.08, 0);
  mouse.castShadow = true;
  mouse.receiveShadow = true;
  group.add(mouse);

  // Mouse scroll wheel
  const wheel = new Mesh(
    new BoxGeometry(0.08, 0.05, 0.1),
    new MeshStandardMaterial({ color: EMBER, metalness: 0.8, roughness: 0.2 })
  );
  wheel.position.set(1.3 + 0.13, 1.11, 0.05);
  wheel.castShadow = true;
  group.add(wheel);

  return group;
}

/**
 * Computer tower with glass side panel and drive bays.
 */
export function Tower() {
  const group = new Group();

  // Main chassis
  const chassis = new Mesh(
    new BoxGeometry(0.7, 2.2, 0.55),
    deskMat
  );
  chassis.position.set(-2.4, 2.0, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);

  // Ember vertical edge strips on tower — defines vertical edges
  const towerEdgeL = new Mesh(
    new BoxGeometry(0.04, 2.24, 0.04),
    emberEmissive
  );
  towerEdgeL.position.set(-2.74, 2.0, 0);
  towerEdgeL.castShadow = true;
  group.add(towerEdgeL);

  const towerEdgeR = new Mesh(
    new BoxGeometry(0.04, 2.24, 0.04),
    emberEmissive
  );
  towerEdgeR.position.set(-2.06, 2.0, 0);
  towerEdgeR.castShadow = true;
  group.add(towerEdgeR);

  // Glass side panel
  const panel = new Mesh(
    new BoxGeometry(0.71, 2.22, 0.02),
    glassMat
  );
  panel.position.set(-2.4, 2.0, 0.276);
  panel.castShadow = true;
  group.add(panel);

  // Front drive bays
  const bayGeo = new BoxGeometry(0.04, 0.18, 0.14);
  const bayMat = new MeshStandardMaterial({ color: 0x080a0f, roughness: 0.5 });
  [-0.18, 0, 0.18].forEach((x) => {
    const bay = new Mesh(bayGeo, bayMat);
    bay.position.set(-2.4, 2.75 - 0.3, 0.28);
    bay.position.x += x;
    bay.castShadow = true;
    group.add(bay);
  });

  // Top vent
  const vent = new Mesh(
    new BoxGeometry(0.5, 0.06, 0.4),
    frameMat
  );
  vent.position.set(-2.4, 3.16, 0);
  vent.castShadow = true;
  group.add(vent);

  return group;
}

/**
 * Office chair — seat, back, base, wheels.
 */
export function Chair() {
  const group = new Group();

  // Seat
  const seat = new Mesh(
    new BoxGeometry(0.75, 0.1, 0.65),
    new MeshStandardMaterial({ color: 0x2a303a, roughness: 0.6, metalness: 0.3 })
  );
  seat.position.set(-1.6, 1.0, 0.9);
  seat.castShadow = true;
  seat.receiveShadow = true;
  group.add(seat);

  // Frost edge strip along seat front edge — defines chair shape
  const chairEdge = new Mesh(
    new BoxGeometry(0.79, 0.06, 0.69),
    frostEmissive
  );
  chairEdge.position.set(-1.6, 1.06, 0.9);
  chairEdge.castShadow = true;
  group.add(chairEdge);

  // Backrest
  const back = new Mesh(
    new BoxGeometry(0.75, 0.8, 0.08),
    new MeshStandardMaterial({ color: 0x2a303a, roughness: 0.6, metalness: 0.3 })
  );
  back.position.set(-1.6, 1.55, 1.25);
  back.rotation.x = 0.15;
  back.castShadow = true;
  group.add(back);

  // Frost edge strip along backrest outer edge
  const backEdge = new Mesh(
    new BoxGeometry(0.04, 0.84, 0.88),
    frostEmissive
  );
  backEdge.position.set(-1.97, 1.55, 1.25);
  backEdge.rotation.x = 0.15;
  backEdge.castShadow = true;
  group.add(backEdge);

  // Central column
  const column = new Mesh(
    new CylinderGeometry(0.07, 0.07, 0.55, 12),
    frameMat
  );
  column.position.set(-1.6, 0.72, 0.9);
  column.castShadow = true;
  group.add(column);

  // Base star
  const base = new Mesh(
    new CylinderGeometry(0.5, 0.5, 0.05, 5),
    frameMat
  );
  base.position.set(-1.6, 0.42, 0.9);
  base.rotation.x = Math.PI / 2;
  base.castShadow = true;
  group.add(base);

  // Wheels
  const wheelGeo = new SphereGeometry(0.06, 8, 8);
  const wheelMat = new MeshStandardMaterial({ color: 0x050506, roughness: 0.2 });
  const wheelAngles = [0, 72, 144, 216, 288].map((a) => (a * Math.PI) / 180);
  wheelAngles.forEach((a) => {
    const wheel = new Mesh(wheelGeo, wheelMat);
    const x = -1.6 + Math.cos(a) * 0.42;
    const z = 0.9 + Math.sin(a) * 0.42;
    wheel.position.set(x, 0.38, z);
    wheel.castShadow = true;
    group.add(wheel);
  });

  return group;
}

/**
 * Floating holographic display — emissive plane with a subtle grid texture.
 */
export function HolographicDisplay({ x = 0, y = 0, z = 0, rx = 0, ry = 0, scale = 1 }: { x?: number; y?: number; z?: number; rx?: number; ry?: number; scale?: number }) {
  const group = new Group();

  // Hologram plane
  const holo = new Mesh(
    new BoxGeometry(1.4 * scale, 1.0 * scale, 0.02),
    new MeshBasicMaterial({
      color: FROST,
      transparent: true,
      opacity: 0.35,
    })
  );
  holo.position.set(x, y, z);
  holo.rotation.set(rx, ry, 0);
  group.add(holo);

  // Hologram border frame
  const frame = new Mesh(
    new BoxGeometry(1.42 * scale, 1.02 * scale, 0.04),
    new MeshBasicMaterial({ color: FROST, transparent: true, opacity: 0.6 })
  );
  frame.position.set(x, y, z);
  frame.rotation.set(rx, ry, 0);
  group.add(frame);

  // Corner accent markers (ember)
  const cornerGeo = new BoxGeometry(0.05 * scale, 0.05 * scale, 0.06);
  const cornerMat = new MeshBasicMaterial({ color: EMBER });
  const corners = [
    [-0.68, 0.48, 0.04],
    [0.68, 0.48, 0.04],
    [-0.68, -0.48, 0.04],
    [0.68, -0.48, 0.04],
  ];
  corners.forEach(([cx, cy, cz]) => {
    const corner = new Mesh(cornerGeo, cornerMat);
    corner.position.set(x + cx * scale, y + cy * scale, z + cz);
    corner.rotation.set(rx, ry, 0);
    group.add(corner);
  });

  return group;
}

/**
 * Desk accessories — coffee mug, notepad, pen holder.
 */
export function Accessories() {
  const group = new Group();

  // Coffee mug
  const mug = new Mesh(
    new CylinderGeometry(0.13, 0.13, 0.28, 16),
    new MeshStandardMaterial({ color: 0x0f1117, roughness: 0.4, metalness: 0.5 })
  );
  mug.position.set(-0.6, 1.07, -0.9);
  mug.castShadow = true;
  mug.receiveShadow = true;
  group.add(mug);

  const mugRim = new Mesh(
    new RingGeometry(0.13, 0.145, 16),
    new MeshStandardMaterial({ color: EMBER, metalness: 0.8, roughness: 0.2 })
  );
  mugRim.position.set(-0.6, 1.21, -0.9);
  mugRim.rotation.x = Math.PI / 2;
  group.add(mugRim);

  // Notepad
  const pad = new Mesh(
    new BoxGeometry(0.35, 0.04, 0.5),
    new MeshStandardMaterial({ color: 0x14161b, roughness: 0.8, metalness: 0.1 })
  );
  pad.position.set(0.6, 0.99, -0.85);
  pad.rotation.y = 0.3;
  pad.castShadow = true;
  pad.receiveShadow = true;
  group.add(pad);

  // Pen
  const pen = new Mesh(
    new CylinderGeometry(0.015, 0.015, 0.14, 8),
    new MeshStandardMaterial({ color: EMBER, metalness: 0.7, roughness: 0.3 })
  );
  pen.position.set(0.62, 1.03, -0.85);
  pen.rotation.y = 0.3;
  pen.rotation.z = 0.2;
  pen.castShadow = true;
  group.add(pen);

  return group;
}

/**
 * Ambient particle field floating above the desk.
 * Returns an imperative Three.js Points object (works outside R3F JSX).
 */
export function DeskParticles() {
  const count = 400;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = 1.5 + Math.random() * 6;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

    const ember = Math.random() < 0.3;
    colors[i * 3] = ember ? 1 : 138 / 255;
    colors[i * 3 + 1] = ember ? 92 / 255 : 212 / 255;
    colors[i * 3 + 2] = ember ? 26 / 255 : 248 / 255;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("color", new BufferAttribute(colors, 3));

  const material = new PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  return new Points(geometry, material);
}
