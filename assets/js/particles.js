import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

const mountNode = document.getElementById("particle-canvas");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!mountNode || reducedMotionQuery.matches) {
  if (mountNode) {
    mountNode.style.display = "none";
  }
} else {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 160);
  camera.position.set(0, 0.5, 22);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const state = {
    frameId: 0,
    running: false
  };

  function setRendererSize() {
    const width = Math.max(mountNode.clientWidth, 1);
    const height = Math.max(mountNode.clientHeight, 1);
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  mountNode.appendChild(renderer.domElement);
  setRendererSize();

  const width = Math.max(mountNode.clientWidth, 1);
  const height = Math.max(mountNode.clientHeight, 1);
  const areaFactor = Math.floor((width * height) / 3300);
  const particleCount = Math.min(900, Math.max(420, areaFactor));

  const particlesGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i += 1) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 56;
    positions[i3 + 1] = (Math.random() - 0.5) * 30;
    positions[i3 + 2] = (Math.random() - 0.5) * 28;
  }

  particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    color: "#8cff6b",
    size: 0.14,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  const terrainGeometry = new THREE.PlaneGeometry(54, 28, 28, 18);
  const terrainMaterial = new THREE.MeshBasicMaterial({
    color: "#36e0c8",
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
  terrain.rotation.x = -1.15;
  terrain.position.set(0, -7.8, -11.5);
  scene.add(terrain);

  const terrainPositions = terrainGeometry.attributes.position;
  const clock = new THREE.Clock();

  function updateTerrain(time) {
    for (let i = 0; i < terrainPositions.count; i += 1) {
      const x = terrainPositions.getX(i);
      const y = terrainPositions.getY(i);
      const wave = Math.sin((x + time * 8.2) * 0.12) + Math.cos((y + time * 6.4) * 0.1);
      terrainPositions.setZ(i, wave * 0.4);
    }
    terrainPositions.needsUpdate = true;
  }

  function renderFrame() {
    if (!state.running) {
      return;
    }

    const elapsed = clock.getElapsedTime();
    particles.rotation.y = elapsed * 0.055;
    particles.rotation.x = Math.sin(elapsed * 0.3) * 0.08;
    particles.position.y = Math.sin(elapsed * 0.42) * 0.36;

    updateTerrain(elapsed);
    renderer.render(scene, camera);

    state.frameId = window.requestAnimationFrame(renderFrame);
  }

  function stopAnimation() {
    if (!state.running) {
      return;
    }
    state.running = false;
    if (state.frameId) {
      window.cancelAnimationFrame(state.frameId);
      state.frameId = 0;
    }
  }

  function startAnimation() {
    if (state.running || reducedMotionQuery.matches || document.hidden) {
      return;
    }
    state.running = true;
    clock.getDelta();
    renderFrame();
  }

  function handleVisibility() {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  }

  function handleMotionPreference(event) {
    if (event.matches) {
      stopAnimation();
      mountNode.style.display = "none";
    } else {
      mountNode.style.display = "block";
      setRendererSize();
      startAnimation();
    }
  }

  window.addEventListener("resize", setRendererSize);
  window.addEventListener("blur", stopAnimation);
  window.addEventListener("focus", startAnimation);
  document.addEventListener("visibilitychange", handleVisibility);
  reducedMotionQuery.addEventListener("change", handleMotionPreference);

  startAnimation();
}
