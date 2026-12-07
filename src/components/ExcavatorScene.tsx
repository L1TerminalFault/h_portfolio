"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuBox,
  LuCrosshair,
  LuEye,
  LuPlay,
  LuRotateCcw,
  LuSlidersHorizontal,
  LuZoomIn,
  LuZoomOut,
} from "react-icons/lu";

type OperationMode = "dig" | "inspect" | "manual";
type CameraPreset = "hero" | "cab" | "bucket" | "top";

interface RigAngles {
  turretDeg: number;
  boomDeg: number;
  stickDeg: number;
  bucketDeg: number;
}

const DEFAULT_RIG: RigAngles = {
  turretDeg: -22,
  boomDeg: 26,
  stickDeg: -42,
  bucketDeg: -28,
};

function getPresetConfig(preset: CameraPreset, isWide: boolean) {
  // Shift target left on wide screens so excavator occupies right/center-right spotlight
  const offsetX = isWide ? -1.45 : 0;
  const map: Record<
    CameraPreset,
    { label: string; pos: [number, number, number]; target: [number, number, number] }
  > = {
    hero: {
      label: "3/4 View",
      pos: [7.4 + offsetX * 0.45, 4.1, 7.6],
      target: [offsetX, 1.35, 0.85],
    },
    cab: {
      label: "Cab",
      pos: [-3.2 + offsetX * 0.3, 2.8, 3.8],
      target: [offsetX * 0.35, 1.75, 1.2],
    },
    bucket: {
      label: "Bucket",
      pos: [3.7 + offsetX * 0.3, 2.0, 6.2],
      target: [0.2 + offsetX * 0.3, 0.85, 3.6],
    },
    top: {
      label: "Top Plan",
      pos: [offsetX * 0.5, 10.6, 2.2],
      target: [offsetX * 0.5, 0.8, 1.1],
    },
  };
  return map[preset];
}

function updateCylinderLink(
  barrel: THREE.Mesh,
  rod: THREE.Mesh,
  anchorA: THREE.Object3D,
  anchorB: THREE.Object3D,
  barrelLen: number,
  rodLen: number
) {
  const posA = new THREE.Vector3();
  const posB = new THREE.Vector3();
  anchorA.getWorldPosition(posA);
  anchorB.getWorldPosition(posB);

  const dir = new THREE.Vector3().subVectors(posB, posA);
  const dist = Math.max(dir.length(), 0.05);
  dir.normalize();

  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir
  );

  barrel.position.copy(posA).addScaledVector(dir, barrelLen * 0.5);
  barrel.quaternion.copy(quat);

  const rodStart = Math.max(dist - rodLen, barrelLen * 0.25);
  rod.position.copy(posA).addScaledVector(dir, rodStart + rodLen * 0.5);
  rod.quaternion.copy(quat);
}

export function ExcavatorScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<OperationMode>("dig");
  const [wireframe, setWireframe] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPreset>("hero");
  const [rig, setRig] = useState<RigAngles>(DEFAULT_RIG);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [telemetry, setTelemetry] = useState({
    slew: "-22°",
    boom: "26°",
    load: "18.4 t",
  });

  const modeRef = useRef<OperationMode>(mode);
  const wireframeRef = useRef<boolean>(wireframe);
  const rigRef = useRef<RigAngles>(rig);

  const sceneRefs = useRef<{
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    solidMaterials: THREE.MeshStandardMaterial[];
    wireOverlays: THREE.Mesh[];
  } | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    rigRef.current = rig;
  }, [rig]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    const refs = sceneRefs.current;
    if (!refs) return;

    for (const mat of refs.solidMaterials) {
      mat.wireframe = wireframe;
    }
    for (const overlay of refs.wireOverlays) {
      overlay.visible = wireframe;
    }
  }, [wireframe]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1024;
    const height = container.clientHeight || 720;
    const isWide = width >= 1024;
    const initialPreset = getPresetConfig("hero", isWide);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070a0e, 0.028);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...initialPreset.pos);

    let renderer;
    try {
	    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    } catch {
	    return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 4.2;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI * 0.475;
    controls.minPolarAngle = 0.18;
    controls.update();

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.6);
    keyLight.position.set(8, 13, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 32;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 8;
    keyLight.shadow.camera.bottom = -8;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x22d3ee, 1.75);
    cyanRimLight.position.set(-8, 6, -6);
    scene.add(cyanRimLight);

    const warmBounce = new THREE.PointLight(0xf59e0b, 2.1, 14);
    warmBounce.position.set(3, 2.5, 4.8);
    scene.add(warmBounce);

    const solidMaterials: THREE.MeshStandardMaterial[] = [];
    const wireOverlays: THREE.Mesh[] = [];

    const makeMat = (params: THREE.MeshStandardMaterialParameters) => {
      const m = new THREE.MeshStandardMaterial(params);
      solidMaterials.push(m);
      return m;
    };

    const yellowPaintMat = makeMat({ color: 0xf59e0b, roughness: 0.34, metalness: 0.46 });
    const darkSteelMat = makeMat({ color: 0x1e2530, roughness: 0.55, metalness: 0.72 });
    const trackRubberMat = makeMat({ color: 0x11161d, roughness: 0.78, metalness: 0.32 });
    const chromeRodMat = makeMat({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.96 });
    const bucketSteelMat = makeMat({ color: 0x334155, roughness: 0.42, metalness: 0.8 });
    const teethMat = makeMat({ color: 0x94a3b8, roughness: 0.28, metalness: 0.88 });
    const cabGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.1,
      metalness: 0.2,
      transparent: true,
      opacity: 0.42,
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.3,
      roughness: 0.2,
    });
    const headlampMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 2.0,
    });
    const hazardMat = makeMat({ color: 0xd97706, roughness: 0.4, metalness: 0.35 });
    const oreRockMat = makeMat({ color: 0x3b2f26, roughness: 0.88, metalness: 0.18 });
    const oreVeinMat = makeMat({
      color: 0xb45309,
      roughness: 0.45,
      metalness: 0.65,
      emissive: 0x451a03,
      emissiveIntensity: 0.38,
    });

    const addMesh = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number] = [0, 0, 0],
      rot: [number, number, number] = [0, 0, 0],
      castShadow = true
    ) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // --- 1. OPEN-PIT BENCH FLOOR & CAD SURVEY GRID ---
    const pitBaseGroup = new THREE.Group();
    scene.add(pitBaseGroup);

    const benchMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f15,
      roughness: 0.92,
      metalness: 0.15,
    });
    const benchRingMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.28,
    });

    [6.8, 5.4, 4.1].forEach((radius, idx) => {
      const benchGeo = new THREE.CylinderGeometry(radius, radius + 0.4, 0.14, 36);
      const bench = new THREE.Mesh(benchGeo, benchMat);
      bench.position.y = -0.07 - idx * 0.14;
      bench.receiveShadow = true;
      pitBaseGroup.add(bench);

      const edges = new THREE.EdgesGeometry(benchGeo);
      const line = new THREE.LineSegments(edges, benchRingMat);
      line.position.copy(bench.position);
      pitBaseGroup.add(line);
    });

    const polarGrid = new THREE.PolarGridHelper(7.2, 14, 6, 64, 0x1e293b, 0x0f172a);
    polarGrid.position.y = 0.005;
    pitBaseGroup.add(polarGrid);

    // Ore Pile
    const oreGroup = new THREE.Group();
    oreGroup.position.set(0.55, 0, 3.75);
    scene.add(oreGroup);

    const rockGeoA = new THREE.DodecahedronGeometry(0.45, 0);
    const rockGeoB = new THREE.OctahedronGeometry(0.32, 0);
    const oreOffsets: [number, number, number, number, boolean][] = [
      [0, 0.22, 0, 1.35, false],
      [-0.58, 0.16, 0.25, 0.95, true],
      [0.62, 0.18, 0.18, 1.05, false],
      [0.12, 0.15, -0.52, 0.9, true],
      [-0.32, 0.14, -0.35, 0.78, false],
      [0.45, 0.36, -0.1, 0.72, true],
      [-0.18, 0.42, 0.12, 0.65, false],
      [0.15, 0.12, 0.56, 0.82, true],
    ];
    oreOffsets.forEach(([ox, oy, oz, sc, isVein], i) => {
      const mesh = addMesh(
        oreGroup,
        i % 2 === 0 ? rockGeoA : rockGeoB,
        isVein ? oreVeinMat : oreRockMat,
        [ox, oy, oz],
        [i * 0.7, i * 1.1, i * 0.4]
      );
      mesh.scale.setScalar(sc);
    });

    // --- 2. EXCAVATOR UNDERCARRIAGE ---
    const excavatorRoot = new THREE.Group();
    scene.add(excavatorRoot);

    const undercarriage = new THREE.Group();
    excavatorRoot.add(undercarriage);

    [-1.12, 1.12].forEach((trackX) => {
      const trackSide = new THREE.Group();
      trackSide.position.set(trackX, 0.34, 0);
      undercarriage.add(trackSide);

      addMesh(trackSide, new THREE.BoxGeometry(0.56, 0.34, 3.05), darkSteelMat);

      [-1.52, 1.52].forEach((endZ) => {
        addMesh(
          trackSide,
          new THREE.CylinderGeometry(0.32, 0.32, 0.54, 18),
          darkSteelMat,
          [0, 0, endZ],
          [0, 0, Math.PI / 2]
        );
        addMesh(
          trackSide,
          new THREE.CylinderGeometry(0.18, 0.18, 0.6, 12),
          yellowPaintMat,
          [0, 0, endZ],
          [0, 0, Math.PI / 2]
        );
      });

      [-0.95, -0.48, 0, 0.48, 0.95].forEach((rz) => {
        addMesh(
          trackSide,
          new THREE.CylinderGeometry(0.12, 0.12, 0.58, 12),
          darkSteelMat,
          [0, -0.2, rz],
          [0, 0, Math.PI / 2]
        );
      });

      const treadGeo = new THREE.BoxGeometry(0.64, 0.06, 0.2);
      for (let z = -1.42; z <= 1.44; z += 0.26) {
        addMesh(trackSide, treadGeo, trackRubberMat, [0, 0.33, z]);
        addMesh(trackSide, treadGeo, trackRubberMat, [0, -0.33, z]);
      }

      [-1.52, 1.52].forEach((endZ) => {
        const sign = Math.sign(endZ);
        for (let a = -2; a <= 2; a++) {
          const ang = (a / 3) * (Math.PI * 0.42);
          const tz = endZ + sign * Math.cos(ang) * 0.34;
          const ty = Math.sin(ang) * 0.34;
          addMesh(
            trackSide,
            treadGeo,
            trackRubberMat,
            [0, ty, tz],
            [sign * (Math.PI / 2 - ang), 0, 0]
          );
        }
      });
    });

    addMesh(undercarriage, new THREE.BoxGeometry(1.9, 0.24, 1.35), darkSteelMat, [0, 0.42, 0]);
    addMesh(
      undercarriage,
      new THREE.CylinderGeometry(0.72, 0.78, 0.26, 24),
      darkSteelMat,
      [0, 0.64, 0]
    );

    // --- 3. SLEWING TURRET ---
    const turretGroup = new THREE.Group();
    turretGroup.position.set(0, 0.76, 0);
    excavatorRoot.add(turretGroup);

    addMesh(turretGroup, new THREE.BoxGeometry(2.1, 0.2, 2.75), darkSteelMat, [0, 0.12, -0.25]);
    addMesh(turretGroup, new THREE.BoxGeometry(2.14, 0.92, 0.92), yellowPaintMat, [0, 0.66, -1.32]);
    addMesh(turretGroup, new THREE.BoxGeometry(2.18, 0.18, 0.96), hazardMat, [0, 0.26, -1.32]);
    addMesh(turretGroup, new THREE.BoxGeometry(1.5, 0.42, 0.06), darkSteelMat, [0, 0.72, -1.78]);

    addMesh(turretGroup, new THREE.BoxGeometry(1.22, 0.78, 1.65), yellowPaintMat, [0.42, 0.6, -0.15]);
    addMesh(turretGroup, new THREE.BoxGeometry(0.9, 0.08, 1.15), darkSteelMat, [0.42, 1.01, -0.25]);
    addMesh(
      turretGroup,
      new THREE.CylinderGeometry(0.065, 0.08, 0.55, 12),
      darkSteelMat,
      [0.65, 1.24, -0.65]
    );

    // Operator Cab
    const cabGroup = new THREE.Group();
    cabGroup.position.set(-0.62, 0.22, 0.22);
    turretGroup.add(cabGroup);

    addMesh(cabGroup, new THREE.BoxGeometry(0.88, 0.24, 1.18), darkSteelMat, [0, 0.12, 0]);
    addMesh(cabGroup, new THREE.BoxGeometry(0.9, 0.1, 1.22), yellowPaintMat, [0, 1.28, 0]);
    addMesh(cabGroup, new THREE.BoxGeometry(0.86, 1.05, 0.1), yellowPaintMat, [0, 0.75, -0.54]);

    [
      [-0.4, 0.54],
      [0.4, 0.54],
      [-0.4, -0.54],
      [0.4, -0.54],
    ].forEach(([px, pz]) => {
      addMesh(cabGroup, new THREE.BoxGeometry(0.08, 1.08, 0.08), darkSteelMat, [
        px,
        0.74,
        pz,
      ]);
    });

    addMesh(cabGroup, new THREE.BoxGeometry(0.76, 0.94, 0.03), cabGlassMat, [0, 0.75, 0.54], [0, 0, 0], false);
    addMesh(cabGroup, new THREE.BoxGeometry(0.03, 0.94, 0.98), cabGlassMat, [-0.41, 0.75, 0], [0, 0, 0], false);
    addMesh(cabGroup, new THREE.BoxGeometry(0.03, 0.94, 0.98), cabGlassMat, [0.41, 0.75, 0], [0, 0, 0], false);
    addMesh(cabGroup, new THREE.BoxGeometry(0.36, 0.45, 0.36), darkSteelMat, [0, 0.48, -0.1]);

    addMesh(
      cabGroup,
      new THREE.CylinderGeometry(0.075, 0.09, 0.14, 14),
      beaconMat,
      [-0.25, 1.4, -0.35],
      [0, 0, 0],
      false
    );
    const beaconLight = new THREE.PointLight(0xf59e0b, 1.6, 4.5);
    beaconLight.position.set(-0.25, 1.55, -0.35);
    cabGroup.add(beaconLight);

    addMesh(cabGroup, new THREE.BoxGeometry(0.16, 0.08, 0.08), headlampMat, [-0.26, 1.24, 0.62], [0, 0, 0], false);
    addMesh(cabGroup, new THREE.BoxGeometry(0.16, 0.08, 0.08), headlampMat, [0.26, 1.24, 0.62], [0, 0, 0], false);

    addMesh(turretGroup, new THREE.BoxGeometry(0.56, 0.52, 0.58), darkSteelMat, [0.15, 0.45, 0.85]);

    // --- 4. ARTICULATED BOOM -> STICK -> BUCKET ---
    const boomGroup = new THREE.Group();
    boomGroup.position.set(0.15, 0.58, 0.92);
    turretGroup.add(boomGroup);

    const boomLower = new THREE.Group();
    boomGroup.add(boomLower);
    addMesh(
      boomLower,
      new THREE.BoxGeometry(0.36, 0.42, 2.15),
      yellowPaintMat,
      [0, 0.75, 0.78],
      [-0.72, 0, 0]
    );
    addMesh(
      boomLower,
      new THREE.BoxGeometry(0.32, 0.34, 1.75),
      yellowPaintMat,
      [0, 1.38, 2.22],
      [0.06, 0, 0]
    );
    addMesh(boomLower, new THREE.BoxGeometry(0.42, 0.44, 0.44), darkSteelMat, [0, 1.42, 1.48]);
    addMesh(
      boomLower,
      new THREE.BoxGeometry(0.12, 0.09, 0.1),
      headlampMat,
      [-0.22, 1.12, 1.25],
      [0, 0, 0],
      false
    );

    const stickGroup = new THREE.Group();
    stickGroup.position.set(0, 1.32, 3.05);
    boomGroup.add(stickGroup);

    addMesh(stickGroup, new THREE.BoxGeometry(0.24, 0.55, 0.28), darkSteelMat, [0, 0.24, -0.1]);
    addMesh(stickGroup, new THREE.BoxGeometry(0.26, 2.05, 0.28), yellowPaintMat, [0, -0.82, 0]);
    addMesh(
      stickGroup,
      new THREE.CylinderGeometry(0.14, 0.14, 0.34, 14),
      darkSteelMat,
      [0, -1.82, 0],
      [0, 0, Math.PI / 2]
    );

    const bucketGroup = new THREE.Group();
    bucketGroup.position.set(0, -1.84, 0);
    stickGroup.add(bucketGroup);

    const bucketBody = new THREE.Group();
    bucketGroup.add(bucketBody);
    addMesh(bucketBody, new THREE.BoxGeometry(0.84, 0.58, 0.1), bucketSteelMat, [0, -0.22, -0.28], [0.22, 0, 0]);
    addMesh(bucketBody, new THREE.BoxGeometry(0.84, 0.1, 0.72), bucketSteelMat, [0, -0.48, 0.06]);
    addMesh(bucketBody, new THREE.BoxGeometry(0.08, 0.56, 0.68), bucketSteelMat, [-0.42, -0.24, 0.04]);
    addMesh(bucketBody, new THREE.BoxGeometry(0.08, 0.56, 0.68), bucketSteelMat, [0.42, -0.24, 0.04]);
    addMesh(bucketBody, new THREE.BoxGeometry(0.88, 0.09, 0.16), darkSteelMat, [0, -0.46, 0.42]);

    [-0.32, -0.16, 0, 0.16, 0.32].forEach((tx) => {
      addMesh(
        bucketBody,
        new THREE.ConeGeometry(0.055, 0.24, 4),
        teethMat,
        [tx, -0.46, 0.58],
        [Math.PI / 2, Math.PI / 4, 0]
      );
    });

    // --- 5. TELESCOPING HYDRAULIC CYLINDERS ---
    const boomCylAnchors = [-0.26, 0.26].map((cx) => {
      const aTurret = new THREE.Object3D();
      aTurret.position.set(0.15 + cx, 0.34, 1.18);
      turretGroup.add(aTurret);

      const aBoom = new THREE.Object3D();
      aBoom.position.set(cx, 0.92, 1.32);
      boomGroup.add(aBoom);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.072, 0.95, 12),
        darkSteelMat
      );
      barrel.castShadow = true;
      scene.add(barrel);

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.042, 0.9, 12),
        chromeRodMat
      );
      rod.castShadow = true;
      scene.add(rod);

      return { aTurret, aBoom, barrel, rod };
    });

    const stickCylAnchorA = new THREE.Object3D();
    stickCylAnchorA.position.set(0, 1.62, 1.48);
    boomGroup.add(stickCylAnchorA);

    const stickCylAnchorB = new THREE.Object3D();
    stickCylAnchorB.position.set(0, 0.45, -0.16);
    stickGroup.add(stickCylAnchorB);

    const stickBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 1.05, 12),
      darkSteelMat
    );
    stickBarrel.castShadow = true;
    scene.add(stickBarrel);

    const stickRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.05, 12),
      chromeRodMat
    );
    stickRod.castShadow = true;
    scene.add(stickRod);

    const bucketCylAnchorA = new THREE.Object3D();
    bucketCylAnchorA.position.set(0, -0.18, -0.18);
    stickGroup.add(bucketCylAnchorA);

    const bucketCylAnchorB = new THREE.Object3D();
    bucketCylAnchorB.position.set(0, -0.12, -0.32);
    bucketGroup.add(bucketCylAnchorB);

    const bucketBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.95, 12),
      darkSteelMat
    );
    bucketBarrel.castShadow = true;
    scene.add(bucketBarrel);

    const bucketRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.95, 12),
      chromeRodMat
    );
    bucketRod.castShadow = true;
    scene.add(bucketRod);

    const cadHalo = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.02, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 })
    );
    cadHalo.rotation.x = Math.PI / 2;
    cadHalo.position.y = 0.05;
    cadHalo.visible = false;
    scene.add(cadHalo);
    wireOverlays.push(cadHalo);

    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = Math.random() * 6 + 0.2;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.048,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    sceneRefs.current = {
      camera,
      controls,
      solidMaterials,
      wireOverlays,
    };

    const clock = new THREE.Clock();
    let rafId = 0;
    let lastTelemetryPush = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const pulse = 0.5 + 0.5 * Math.sin(t * 7.5);
      beaconMat.emissiveIntensity = 0.9 + pulse * 2.2;
      beaconLight.intensity = 0.6 + pulse * 1.8;

      particles.rotation.y = t * 0.035;

      let turretRad = THREE.MathUtils.degToRad(rigRef.current.turretDeg);
      let boomRad = THREE.MathUtils.degToRad(rigRef.current.boomDeg);
      let stickRad = THREE.MathUtils.degToRad(rigRef.current.stickDeg);
      let bucketRad = THREE.MathUtils.degToRad(rigRef.current.bucketDeg);

      if (modeRef.current === "dig") {
        const cycle = (t * 0.42) % (Math.PI * 2);
        turretRad = Math.sin(cycle) * 0.52 - 0.18;
        boomRad = 0.34 + Math.sin(cycle * 2 + 0.5) * 0.22;
        stickRad = -0.58 + Math.cos(cycle) * 0.32;
        bucketRad = -0.35 + Math.sin(cycle + 1.1) * 0.55;
      } else if (modeRef.current === "inspect") {
        turretRad = Math.sin(t * 0.35) * 0.65 - 0.15;
        boomRad = 0.46 + Math.sin(t * 0.9) * 0.04;
        stickRad = -0.72 + Math.cos(t * 0.9) * 0.04;
        bucketRad = -0.45;
      }

      turretGroup.rotation.y = THREE.MathUtils.lerp(turretGroup.rotation.y, turretRad, 0.08);
      boomGroup.rotation.x = THREE.MathUtils.lerp(boomGroup.rotation.x, -boomRad + 0.38, 0.08);
      stickGroup.rotation.x = THREE.MathUtils.lerp(stickGroup.rotation.x, -stickRad - 0.55, 0.08);
      bucketGroup.rotation.x = THREE.MathUtils.lerp(bucketGroup.rotation.x, -bucketRad, 0.08);

      excavatorRoot.updateMatrixWorld(true);

      for (const cyl of boomCylAnchors) {
        updateCylinderLink(cyl.barrel, cyl.rod, cyl.aTurret, cyl.aBoom, 0.95, 0.9);
      }
      updateCylinderLink(stickBarrel, stickRod, stickCylAnchorA, stickCylAnchorB, 1.05, 1.05);
      updateCylinderLink(bucketBarrel, bucketRod, bucketCylAnchorA, bucketCylAnchorB, 0.95, 0.95);

      if (t - lastTelemetryPush > 0.18) {
        lastTelemetryPush = t;
        const slewDeg = Math.round(THREE.MathUtils.radToDeg(turretGroup.rotation.y));
        const boomDisplay = Math.round(THREE.MathUtils.radToDeg(boomRad));
        const loadEst = (16.5 + Math.abs(Math.sin(t * 0.8)) * 4.2).toFixed(1);
        setTelemetry({
          slew: `${slewDeg}°`,
          boom: `${boomDisplay}°`,
          load: `${loadEst} t`,
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Points ||
          obj instanceof THREE.LineSegments
        ) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, []);

  const flyToPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    const refs = sceneRefs.current;
    const container = mountRef.current;
    if (!refs || !container) return;
    const isWide = container.clientWidth >= 1024;
    const cfg = getPresetConfig(preset, isWide);

    gsap.to(refs.camera.position, {
      x: cfg.pos[0],
      y: cfg.pos[1],
      z: cfg.pos[2],
      duration: 1.0,
      ease: "power3.inOut",
    });

    gsap.to(refs.controls.target, {
      x: cfg.target[0],
      y: cfg.target[1],
      z: cfg.target[2],
      duration: 1.0,
      ease: "power3.inOut",
      onUpdate: () => refs.controls.update(),
    });
  };

  const adjustZoom = (factor: number) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const offset = new THREE.Vector3().subVectors(
      refs.camera.position,
      refs.controls.target
    );
    const nextDist = THREE.MathUtils.clamp(offset.length() * factor, 4.2, 16);
    offset.setLength(nextDist);
    const dest = new THREE.Vector3().addVectors(refs.controls.target, offset);
    gsap.to(refs.camera.position, {
      x: dest.x,
      y: dest.y,
      z: dest.z,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Full-bleed WebGL Canvas */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Mining Excavator — drag to orbit, scroll to zoom"
      />

      {/* Ambient Depth Glow Behind Rig */}
      <div className="pointer-events-none absolute inset-0 //bg-[radial-gradient(circle_at_68%_50%,rgba(245,158,11,0.12),rgba(34,211,238,0.05)_36%,transparent_72%)]" />

      {/* Left-to-Right Scrim so Overlaid Bio & SVG Name Stay Razor-Sharp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070a0e]/92 via-[#070a0e]/65 to-transparent lg:via-[#070a0e]/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070a0e] via-[#070a0e]/50 to-transparent" />

      {/* Compact Floating 3D Rig HUD (Bottom-Right above Bottom Navbar) */}
      {/* <div className="pointer-events-auto absolute bottom-24 right-4 sm:right-6 z-20 flex flex-col items-end gap-2 max-w-[92vw] sm:max-w-md">
        {/* Compact Telemetry + Quick Toggles Pill * /}
        <div className="flex flex-wrap items-center justify-end gap-1.5 rounded-2xl border border-white/12 bg-[#0a0f15]/80 px-3 py-2 backdrop-blur-xl shadow-xl text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-amber-400 mr-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>SLEW {telemetry.slew}</span>
          </span>
          <span className="hidden sm:inline text-slate-400 mr-1">
            BOOM <strong className="text-slate-200">{telemetry.boom}</strong>
          </span>
          <span className="hidden sm:inline text-slate-400 mr-2">
            LOAD <strong className="text-cyan-300">{telemetry.load}</strong>
          </span>

          <button
            type="button"
            onClick={() => setWireframe((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 transition-colors cursor-pointer ${
              wireframe
                ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50"
            }`}
          >
            <LuBox className="h-3 w-3" />
            <span>WIRE</span>
          </button>

          <button
            type="button"
            onClick={() => setControlsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 transition-colors cursor-pointer ${
              controlsOpen
                ? "border-amber-400 bg-amber-400/20 text-amber-200"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-amber-400/50"
            }`}
          >
            <LuSlidersHorizontal className="h-3 w-3" />
            <span>RIG HUD</span>
          </button>

          <button
            type="button"
            onClick={() => adjustZoom(0.85)}
            title="Zoom In"
            className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 hover:text-amber-300 cursor-pointer"
          >
            <LuZoomIn className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(1.18)}
            title="Zoom Out"
            className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 hover:text-amber-300 cursor-pointer"
          >
            <LuZoomOut className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => flyToPreset("hero")}
            title="Reset Camera"
            className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 hover:text-amber-300 cursor-pointer"
          >
            <LuRotateCcw className="h-3 w-3" />
          </button>
        </div>

        {/* Expandable Rig Controls Drawer * /}
        <AnimatePresence>
          {controlsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full rounded-2xl border border-white/12 bg-[#0a0f15]/92 p-3.5 backdrop-blur-xl shadow-2xl space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-white/8 bg-black/40 p-1">
                  {(
                    [
                      { id: "dig", label: "Auto Dig", icon: LuPlay },
                      { id: "inspect", label: "Turntable", icon: LuEye },
                      { id: "manual", label: "Manual", icon: LuSlidersHorizontal },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMode(item.id)}
                        className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-mono transition-colors cursor-pointer ${
                          active ? "text-slate-950 font-semibold" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="spotlight-rig-mode"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-amber-400"
                          />
                        )}
                        <Icon className="relative z-10 h-3 w-3" />
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  {(["hero", "cab", "bucket", "top"] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => flyToPreset(preset)}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-mono uppercase cursor-pointer ${
                        activePreset === preset
                          ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-300"
                          : "border-white/8 bg-white/4 text-slate-400 hover:text-white"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {mode === "manual" && (
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/8">
                  <label className="space-y-1 text-[10px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>SLEW</span>
                      <span className="text-amber-300">{rig.turretDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={-140}
                      max={140}
                      value={rig.turretDeg}
                      onChange={(e) =>
                        setRig((prev) => ({ ...prev, turretDeg: Number(e.target.value) }))
                      }
                      className="excavator-slider w-full"
                    />
                  </label>
                  <label className="space-y-1 text-[10px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>BOOM</span>
                      <span className="text-amber-300">{rig.boomDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={55}
                      value={rig.boomDeg}
                      onChange={(e) =>
                        setRig((prev) => ({ ...prev, boomDeg: Number(e.target.value) }))
                      }
                      className="excavator-slider w-full"
                    />
                  </label>
                  <label className="space-y-1 text-[10px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>STICK</span>
                      <span className="text-amber-300">{rig.stickDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={-75}
                      max={10}
                      value={rig.stickDeg}
                      onChange={(e) =>
                        setRig((prev) => ({ ...prev, stickDeg: Number(e.target.value) }))
                      }
                      className="excavator-slider w-full"
                    />
                  </label>
                  <label className="space-y-1 text-[10px] font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>BUCKET</span>
                      <span className="text-amber-300">{rig.bucketDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={-75}
                      max={35}
                      value={rig.bucketDeg}
                      onChange={(e) =>
                        setRig((prev) => ({ ...prev, bucketDeg: Number(e.target.value) }))
                      }
                      className="excavator-slider w-full"
                    />
                  </label>
                </div>
              )}

              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                <LuCrosshair className="h-3 w-3 text-cyan-400" />
                <span>DRAG 3D SCENE TO ORBIT • SCROLL TO ZOOM</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div> */}
    </div>
  );
}
