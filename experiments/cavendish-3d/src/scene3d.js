/**
 * Interactive 3D Three.js Cavendish Torsion Balance Viewport
 * Features:
 * - Realistic grounded enclosure with toggleable Inside Cutaway View
 * - Suspended tungsten dumbbell, BeCu torsion ribbon, upper chuck & front-surface mirror
 * - Concentric rotating boom with two large lead spheres (live r radius update)
 * - 632.8 nm HeNe laser diode, incident + reflected 2*theta laser beam, and graduated optical screen
 * - Smooth OrbitControls + animated camera presets
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Visual scene scale: 1 world unit = 10 cm (0.10 m) for crisp camera clipping & depth precision
const SCALE = 10; // 1 m = 10 scene units (so L = 5 cm = 0.50 units)

function createScaleTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#111927';
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle horizontal centerline
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, c.height / 2);
  ctx.lineTo(c.width, c.height / 2);
  ctx.stroke();

  // Graduated millimeter / centimeter ruler ticks (-200 mm to +200 mm)
  const ticks = 40; // every 10 mm
  for (let i = 0; i <= ticks; i++) {
    const x = (i / ticks) * c.width;
    const mm = -200 + i * 10;
    const isMajor = mm % 50 === 0;
    ctx.strokeStyle = mm === 0 ? '#38bdf8' : isMajor ? '#cbd5e1' : '#475569';
    ctx.lineWidth = mm === 0 ? 3 : isMajor ? 2 : 1;
    const tickH = isMajor ? 46 : 24;
    ctx.beginPath();
    ctx.moveTo(x, c.height / 2 - tickH);
    ctx.lineTo(x, c.height / 2 + tickH);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = mm === 0 ? '#38bdf8' : '#cbd5e1';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${mm > 0 ? '+' : ''}${mm} mm`, x, c.height / 2 + 76);
    }
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OPTICAL LEVER SCALE  ·  s(θ) = D tan(2θ)', c.width / 2, 30);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

export class CavendishScene3D {
  constructor(container) {
    this.container = container;
    this.cutawayOn = true;
    this.exaggerateAngle = true;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    container.appendChild(this.renderer.domElement);

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c121d');
    this.scene.fog = new THREE.Fog('#0c121d', 16, 42);

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.05,
      80
    );
    this.camera.position.set(2.8, 2.35, 3.9);

    // OrbitControls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.target.set(0, 0.72, 0.3);
    this.controls.minDistance = 0.8;
    this.controls.maxDistance = 16;

    // Smooth camera animation target
    this.camAnim = null;

    // Build lighting, lab bench, apparatus, and optical lever
    this._setupLights();
    this._buildLabBench();
    this._buildApparatus();
    this._buildOpticalLever();

    this.setCutaway(true);

    // Resize observer
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(4.5, 7.0, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rim.position.set(-4.5, 3.0, -3.5);
    this.scene.add(rim);

    // Subtle internal warm inspection light inside the draft enclosure
    const interior = new THREE.PointLight(0x93c5fd, 0.65, 3.5);
    interior.position.set(0, 1.15, 0.15);
    this.scene.add(interior);
  }

  _buildLabBench() {
    // Optical breadboard table
    const tableGeo = new THREE.BoxGeometry(11, 0.16, 12);
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x141c28,
      roughness: 0.75,
      metalness: 0.2,
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.set(0, -0.08, 1.8);
    table.receiveShadow = true;
    this.scene.add(table);

    // Subtle breadboard grid
    const grid = new THREE.GridHelper(11, 22, 0x26354d, 0x1b2638);
    grid.position.set(0, 0.002, 1.8);
    this.scene.add(grid);
  }

  _buildApparatus() {
    this.apparatusGroup = new THREE.Group();
    this.scene.add(this.apparatusGroup);

    const matMetalDark = new THREE.MeshStandardMaterial({
      color: 0x2a3547,
      roughness: 0.42,
      metalness: 0.78,
    });
    const matAluminum = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.32,
      metalness: 0.85,
    });
    const matTungsten = new THREE.MeshStandardMaterial({
      color: 0xf5b942, // warm gold/brass-tinted tungsten finish for clear visual contrast
      roughness: 0.25,
      metalness: 0.88,
    });
    const matLead = new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.45,
      metalness: 0.68,
    });
    const matRibbon = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.9,
    });

    // Heavy circular leveling tripod baseplate
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.12, 48), matMetalDark);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    this.apparatusGroup.add(base);

    // 3 brass leveling feet
    const footMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.85 });
    for (let i = 0; i < 3; i++) {
      const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.08, 16), footMat);
      foot.position.set(Math.cos(ang) * 1.02, 0.04, Math.sin(ang) * 1.02);
      this.apparatusGroup.add(foot);
    }

    // Center pedestal beneath enclosure
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.32, 32), matMetalDark);
    ped.position.y = 0.28;
    this.apparatusGroup.add(ped);

    // Enclosure floor (y = 0.44) & roof (y = 1.04) — centered at y = 0.74
    const boxW = 1.48; // along X (dumbbell axis)
    const boxH = 0.60;
    const boxD = 0.25; // narrow depth (half-width 12.5 mm < 14.9 mm lead sphere clearance)
    const boxY = 0.74;

    // Grounded Aluminum frame floor + end pillars (always visible)
    const encFloor = new THREE.Mesh(new THREE.BoxGeometry(boxW, 0.04, boxD), matMetalDark);
    encFloor.position.set(0, boxY - boxH / 2, 0);
    encFloor.receiveShadow = true;
    this.apparatusGroup.add(encFloor);

    // Back conductive glass panel (always visible)
    const backGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.16,
      roughness: 0.12,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(boxW - 0.04, boxH - 0.04), backGlassMat);
    backGlass.position.set(0, boxY, -boxD / 2 + 0.01);
    this.apparatusGroup.add(backGlass);

    // Side end caps (left/right)
    const sideCapGeo = new THREE.BoxGeometry(0.035, boxH, boxD);
    const leftCap = new THREE.Mesh(sideCapGeo, matMetalDark);
    leftCap.position.set(-boxW / 2, boxY, 0);
    const rightCap = new THREE.Mesh(sideCapGeo, matMetalDark);
    rightCap.position.set(boxW / 2, boxY, 0);
    this.apparatusGroup.add(leftCap, rightCap);

    // Cutaway-toggleable panels (front glass + top roof + front frame)
    this.cutawayPanels = new THREE.Group();
    const frontGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(boxW - 0.04, boxH - 0.04), frontGlassMat);
    frontGlass.position.set(0, boxY, boxD / 2 - 0.01);
    this.cutawayPanels.add(frontGlass);

    const encRoof = new THREE.Mesh(new THREE.BoxGeometry(boxW, 0.04, boxD), matMetalDark);
    encRoof.position.set(0, boxY + boxH / 2, 0);
    this.cutawayPanels.add(encRoof);
    this.apparatusGroup.add(this.cutawayPanels);

    // Cutaway glowing section outline (visible ONLY when cutaway is ON)
    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(boxW, boxH, boxD));
    this.cutawayOutline = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
    );
    this.cutawayOutline.position.set(0, boxY, 0);
    this.apparatusGroup.add(this.cutawayOutline);

    // Upper vertical torsion tube housing (half-cutaway cylinder!)
    const tubeHeight = 1.15;
    const tubeY = boxY + boxH / 2 + tubeHeight / 2;
    this.fullTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.085, tubeHeight, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.35,
        metalness: 0.8,
        side: THREE.DoubleSide,
      })
    );
    this.fullTube.position.y = tubeY;
    this.apparatusGroup.add(this.fullTube);

    // Back half-shell of upper tube shown during cutaway so the internal BeCu ribbon is clearly exposed!
    this.cutawayTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.085, tubeHeight, 24, 1, true, Math.PI * 0.25, Math.PI * 1.5),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.35,
        metalness: 0.8,
        side: THREE.DoubleSide,
      })
    );
    this.cutawayTube.position.y = tubeY;
    this.apparatusGroup.add(this.cutawayTube);

    // Top zero-adjuster micrometer chuck
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 24), matAluminum);
    topCap.position.y = boxY + boxH / 2 + tubeHeight + 0.07;
    this.apparatusGroup.add(topCap);

    // Suspended Torsion Ribbon (vertical along Y from top chuck down to dumbbell)
    const ribbonLen = tubeHeight + boxH / 2;
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.012, ribbonLen, 0.004), matRibbon);
    ribbon.position.y = boxY + ribbonLen / 2;
    this.apparatusGroup.add(ribbon);

    // === ROTATING DUMBBELL ASSEMBLY (rotates by theta around Y) ===
    this.dumbbellGroup = new THREE.Group();
    this.dumbbellGroup.position.set(0, boxY, 0);
    this.apparatusGroup.add(this.dumbbellGroup);

    // Aluminum crossbar (length 2L = 1.00 scene units)
    const L_vis = 0.05 * SCALE; // 0.50
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 2 * L_vis, 16), matAluminum);
    rod.rotation.z = Math.PI / 2;
    rod.castShadow = true;
    this.dumbbellGroup.add(rod);

    // Central stem connecting ribbon to crossbar + mirror mount
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.18, 16), matAluminum);
    stem.position.y = 0.09;
    this.dumbbellGroup.add(stem);

    // Two tungsten small test spheres (R_m = 7.80 mm -> 0.078 units, exact physical scale)
    const rSmallVis = 0.078;
    const smallGeo = new THREE.SphereGeometry(rSmallVis, 28, 28);
    const m1 = new THREE.Mesh(smallGeo, matTungsten);
    m1.position.set(L_vis, 0, 0);
    m1.castShadow = true;
    const m2 = new THREE.Mesh(smallGeo, matTungsten);
    m2.position.set(-L_vis, 0, 0);
    m2.castShadow = true;
    this.dumbbellGroup.add(m1, m2);

    // Front-surface precision mirror mounted on central stem facing +Z
    const mirrorBacking = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.018), matMetalDark);
    mirrorBacking.position.set(0, 0.09, 0.014);
    const mirrorFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.096, 0.096),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        roughness: 0.04,
        metalness: 1.0,
      })
    );
    mirrorFace.position.set(0, 0.09, 0.024);
    this.dumbbellGroup.add(mirrorBacking, mirrorFace);

    this.mirrorWorldY = boxY + 0.09;

    // === CONCENTRIC ROTATING SOURCE BOOM (rotates by phi around Y) ===
    this.boomGroup = new THREE.Group();
    this.boomGroup.position.set(0, boxY, 0);
    this.apparatusGroup.add(this.boomGroup);

    // Swivel arm underneath enclosure (y = -0.37 relative to boxY)
    this.boomBar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.045, 0.14), matMetalDark);
    this.boomBar.position.y = -0.37;
    this.boomBar.castShadow = true;
    this.boomGroup.add(this.boomBar);

    // Vertical support stalks & lead spheres M (updated dynamically when M or r changes)
    const stalkGeo = new THREE.CylinderGeometry(0.028, 0.036, 0.37, 16);
    this.stalk1 = new THREE.Mesh(stalkGeo, matAluminum);
    this.stalk2 = new THREE.Mesh(stalkGeo, matAluminum);
    this.boomGroup.add(this.stalk1, this.stalk2);

    const leadGeo = new THREE.SphereGeometry(0.316, 36, 36); // 31.6 mm * 10
    this.lead1 = new THREE.Mesh(leadGeo, matLead);
    this.lead1.castShadow = true;
    this.lead2 = new THREE.Mesh(leadGeo, matLead);
    this.lead2.castShadow = true;
    this.boomGroup.add(this.lead1, this.lead2);

    // Gravitational force vector arrows (small cyan indicators on small spheres)
    this.forceArrow1 = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(L_vis, 0, 0),
      0.28,
      0x34d399,
      0.07,
      0.045
    );
    this.forceArrow2 = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, -1),
      new THREE.Vector3(-L_vis, 0, 0),
      0.28,
      0x34d399,
      0.07,
      0.045
    );
    this.dumbbellGroup.add(this.forceArrow1, this.forceArrow2);
  }

  _buildOpticalLever() {
    // Center laser strictly at x = 0 with a slight vertical pitch so theta = 0 lands at exact x = 0 (0 mm)!
    this.screenZ = 4.2;
    this.laserPos = new THREE.Vector3(0, this.mirrorWorldY - 0.14, 2.35);
    this.mirrorPos = new THREE.Vector3(0, this.mirrorWorldY, 0.025);

    // HeNe Laser Diode Module on optical post
    const postMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.8 });
    const laserBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.32, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.7 })
    );
    laserBody.position.copy(this.laserPos);
    laserBody.lookAt(this.mirrorPos);
    laserBody.rotateX(Math.PI / 2);
    this.scene.add(laserBody);

    const laserPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.026, this.laserPos.y, 16),
      postMat
    );
    laserPost.position.set(this.laserPos.x, this.laserPos.y / 2, this.laserPos.z);
    this.scene.add(laserPost);

    // Compute exact zero-deflection hit height so screen centers directly on the reflected ray
    const zeroHit = this._computeReflectedHit(0);
    const screenCenterY = zeroHit.y;

    // Translucent Graduated Optical Screen (PlaneGeometry facing +Z with DoubleSide so spot & scale show from both sides)
    const screenW = 3.2;
    const screenH = 0.85;
    const scaleTex = createScaleTexture();
    const screenMat = new THREE.MeshStandardMaterial({
      map: scaleTex,
      transparent: true,
      opacity: 0.82,
      roughness: 0.55,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    this.screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), screenMat);
    this.screenMesh.position.set(0, screenCenterY, this.screenZ);
    this.scene.add(this.screenMesh);

    // Metallic perimeter frame around the translucent screen
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.8 });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(screenW + 0.06, 0.04, 0.05), frameMat);
    topBar.position.set(0, screenCenterY + screenH / 2 + 0.02, this.screenZ);
    const botBar = new THREE.Mesh(new THREE.BoxGeometry(screenW + 0.06, 0.04, 0.05), frameMat);
    botBar.position.set(0, screenCenterY - screenH / 2 - 0.02, this.screenZ);
    this.scene.add(topBar, botBar);

    // Screen support feet
    for (const sx of [-1.25, 1.25]) {
      const legH = Math.max(0.1, screenCenterY - screenH / 2);
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.035, legH, 16),
        postMat
      );
      leg.position.set(sx, legH / 2, this.screenZ);
      this.scene.add(leg);
    }

    // Incident Laser Ray (laser -> mirror)
    const laserMat = new THREE.LineBasicMaterial({ color: 0xff3b5c, linewidth: 2 });
    const incGeo = new THREE.BufferGeometry().setFromPoints([this.laserPos, this.mirrorPos]);
    this.incidentBeam = new THREE.Line(incGeo, laserMat);
    this.scene.add(this.incidentBeam);

    // Glowing cylinder for reflected laser beam (mirror -> screen)
    const beamGeo = new THREE.CylinderGeometry(0.008, 0.008, 1, 8);
    beamGeo.translate(0, 0.5, 0);
    beamGeo.rotateX(Math.PI / 2);
    this.reflectedBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: 0xff3b5c, transparent: true, opacity: 0.92 })
    );
    this.reflectedBeam.position.copy(this.mirrorPos);
    this.scene.add(this.reflectedBeam);

    // Reference zero beam (theta = 0 dashed cyan guide)
    const zeroGeo = new THREE.BufferGeometry().setFromPoints([this.mirrorPos, zeroHit]);
    this.zeroRefRay = new THREE.Line(
      zeroGeo,
      new THREE.LineDashedMaterial({
        color: 0x38bdf8,
        dashSize: 0.08,
        gapSize: 0.06,
        transparent: true,
        opacity: 0.45,
      })
    );
    this.zeroRefRay.computeLineDistances();
    this.scene.add(this.zeroRefRay);

    // Glowing laser spot centered right on the translucent screen plane (visible from both +Z and -Z!)
    this.laserSpot = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xff2e55 })
    );
    this.scene.add(this.laserSpot);

    this.spotHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.046, 0.082, 24),
      new THREE.MeshBasicMaterial({
        color: 0xff3b5c,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
      })
    );
    this.scene.add(this.spotHalo);
  }

  _computeReflectedHit(visualTheta) {
    // Incident unit vector from laserPos to mirrorPos
    const inc = new THREE.Vector3().subVectors(this.mirrorPos, this.laserPos).normalize();
    // Mirror normal rotated by visualTheta around +Y (+Y rotation maps +Z -> +X)
    const normal = new THREE.Vector3(Math.sin(visualTheta), 0, Math.cos(visualTheta)).normalize();
    // Law of reflection: r = d - 2*(d·n)*n
    const refl = inc.clone().sub(normal.clone().multiplyScalar(2 * inc.dot(normal))).normalize();
    const tHit = (this.screenZ - this.mirrorPos.z) / Math.max(refl.z, 0.1);
    const hit = this.mirrorPos.clone().add(refl.multiplyScalar(tHit));
    hit.x = Math.max(-1.54, Math.min(1.54, hit.x));
    return hit;
  }

  setCutaway(enabled) {
    this.cutawayOn = enabled;
    this.cutawayPanels.visible = !enabled;
    this.cutawayOutline.visible = enabled;
    this.fullTube.visible = !enabled;
    this.cutawayTube.visible = enabled;
  }

  setExaggerate(enabled) {
    this.exaggerateAngle = enabled;
  }

  setCameraPreset(preset) {
    const presets = {
      overview: { pos: [2.8, 2.35, 3.9], target: [0, 0.72, 0.55] },
      cutaway: { pos: [0.95, 1.08, 1.52], target: [0, 0.76, 0] },
      optical: { pos: [1.55, 2.05, 5.55], target: [0, 0.96, 2.1] },
      top: { pos: [0.01, 3.6, 0.01], target: [0, 0.74, 0] },
    };
    const p = presets[preset];
    if (!p) return;
    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      progress: 0,
    };
  }

  /**
   * Synchronize 3D apparatus geometry with current RK4 physics state.
   * Note coordinate mapping: physics (x, y) horizontal plane -> Three.js (x, -z)
   * so counter-clockwise +theta around +z_phys corresponds to +Y rotation in Three.js!
   */
  syncFromSim(sim) {
    const p = sim.params;
    const d = sim.derived;

    // 1. Update concentric boom radius R_b and lead sphere scale from M
    const R_b_vis = d.R_b * SCALE;
    const leadScale = Math.cbrt(p.M / 1.5);
    this.lead1.scale.setScalar(leadScale);
    this.lead2.scale.setScalar(leadScale);

    this.lead1.position.set(R_b_vis, 0, 0);
    this.lead2.position.set(-R_b_vis, 0, 0);
    this.stalk1.position.set(R_b_vis, -0.185, 0);
    this.stalk2.position.set(-R_b_vis, -0.185, 0);
    this.boomBar.scale.x = (2 * R_b_vis + 0.16) / 1.4;

    // Boom angle phi (physics angle around +z -> Three.js rotation.y)
    this.boomGroup.rotation.y = sim.phi;

    // 2. Dumbbell deflection angle (optional 7x visual magnifier, clamped strictly inside glass enclosure)
    const mag = this.exaggerateAngle ? 7 : 1;
    const visualTheta = Math.max(-0.088, Math.min(0.088, sim.theta * mag));
    this.dumbbellGroup.rotation.y = visualTheta;

    // 3. Gravitational torque indicator arrows on test masses
    const tau = sim.getInstantGravTorque();
    const arrowLen = Math.min(0.45, Math.abs(tau) * 1.8e9);
    const showArrows = arrowLen > 0.025;
    this.forceArrow1.visible = showArrows;
    this.forceArrow2.visible = showArrows;
    if (showArrows) {
      const sign = Math.sign(tau);
      // Tangential direction at (+L, 0, 0) for +Y rotation is (0, 0, -sign)
      this.forceArrow1.setDirection(new THREE.Vector3(0, 0, -sign));
      this.forceArrow1.setLength(arrowLen, Math.min(0.08, arrowLen * 0.35), 0.04);
      this.forceArrow2.setDirection(new THREE.Vector3(0, 0, sign));
      this.forceArrow2.setLength(arrowLen, Math.min(0.08, arrowLen * 0.35), 0.04);
    }

    // 4. Reflected laser ray (exact 2*theta reflection geometry, zero-centered on 0 mm)
    const hit = this._computeReflectedHit(visualTheta);
    const dist = this.mirrorPos.distanceTo(hit);
    this.reflectedBeam.lookAt(hit);
    this.reflectedBeam.scale.set(1, 1, dist);

    this.laserSpot.position.copy(hit);
    this.spotHalo.position.set(hit.x, hit.y, hit.z + 0.008);
  }

  render() {
    if (this.camAnim) {
      this.camAnim.progress = Math.min(1, this.camAnim.progress + 0.065);
      const t = 1 - Math.pow(1 - this.camAnim.progress, 3); // ease-out cubic
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, t);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, t);
      if (this.camAnim.progress >= 1) this.camAnim = null;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  resize() {
    const w = this.container.clientWidth;
    const h = Math.max(this.container.clientHeight, 1);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
