import * as THREE from "three";

const STEEL_COLOR = 0x9aa1a8;
const ACCENT_COLOR = 0xff4d1c;
const BG_COLOR = 0x0c0d0f;

export function initHeroScene(canvas) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.innerWidth < 760;

  if (reduceMotion || isSmall) {
    return { destroy() {} };
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BG_COLOR, 0.05);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 16);

  const ambient = new THREE.AmbientLight(0x556066, 1.1);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(6, 8, 10);
  scene.add(key);

  const rim = new THREE.PointLight(ACCENT_COLOR, 40, 30, 2);
  rim.position.set(-6, -2, 6);
  scene.add(rim);

  const rim2 = new THREE.PointLight(0x5b7a99, 18, 30, 2);
  rim2.position.set(5, 4, -4);
  scene.add(rim2);

  // group of abstract steel-stud beams arranged as a loose structural field
  const group = new THREE.Group();
  scene.add(group);

  const steelMat = new THREE.MeshStandardMaterial({
    color: STEEL_COLOR,
    metalness: 0.85,
    roughness: 0.32,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: ACCENT_COLOR,
    metalness: 0.4,
    roughness: 0.4,
    emissive: new THREE.Color(ACCENT_COLOR),
    emissiveIntensity: 0.35,
  });

  const beamGeo = new THREE.BoxGeometry(0.22, 6, 0.22);
  const trackGeo = new THREE.BoxGeometry(2.6, 0.22, 0.22);

  const COLS = 7;
  const ROWS = 3;
  const spacingX = 2.3;
  const spacingY = 5.2;
  const beams = [];

  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const isAccent = Math.random() < 0.08;
      const mesh = new THREE.Mesh(beamGeo, isAccent ? accentMat : steelMat);
      const x = (c - (COLS - 1) / 2) * spacingX + (Math.random() - 0.5) * 0.4;
      const y = (r - (ROWS - 1) / 2) * spacingY + (Math.random() - 0.5) * 0.6;
      const z = (Math.random() - 0.5) * 8;
      mesh.position.set(x, y, z);
      mesh.rotation.z = (Math.random() - 0.5) * 0.05;
      group.add(mesh);
      beams.push({ mesh, baseY: y, phase: Math.random() * Math.PI * 2 });
    }
  }

  for (let r = 0; r < 4; r++) {
    const isAccent = Math.random() < 0.2;
    const mesh = new THREE.Mesh(trackGeo, isAccent ? accentMat : steelMat);
    mesh.position.set((Math.random() - 0.5) * 6, (r - 1.5) * 4.2, (Math.random() - 0.5) * 6);
    mesh.rotation.y = Math.PI / 2;
    group.add(mesh);
    beams.push({ mesh, baseY: mesh.position.y, phase: Math.random() * Math.PI * 2 });
  }

  group.rotation.x = 0.15;
  group.rotation.y = -0.25;

  let mouseX = 0;
  let mouseY = 0;
  let targetRotY = group.rotation.y;
  let targetRotX = group.rotation.x;

  function onPointerMove(e) {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  }
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let rafId;
  const clock = new THREE.Clock();

  function tick() {
    const t = clock.getElapsedTime();

    targetRotY = -0.25 + mouseX * 0.25;
    targetRotX = 0.15 - mouseY * 0.15;
    group.rotation.y += (targetRotY - group.rotation.y) * 0.04;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.04;
    group.rotation.z = Math.sin(t * 0.08) * 0.02;

    beams.forEach(({ mesh, baseY, phase }) => {
      mesh.position.y = baseY + Math.sin(t * 0.4 + phase) * 0.08;
    });

    rim.position.x = Math.sin(t * 0.3) * 6;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }
  tick();

  function destroy() {
    cancelAnimationFrame(rafId);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("resize", resize);
    beamGeo.dispose();
    trackGeo.dispose();
    steelMat.dispose();
    accentMat.dispose();
    renderer.dispose();
  }

  return { destroy };
}
