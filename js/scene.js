import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';

export let scene;
export let camera;
export let renderer;

export function initScene() {

  scene = new THREE.Scene();

  scene.fog = new THREE.Fog(0x87ceeb, 100, 800);

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    5000
  );

  renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);

  renderer.shadowMap.enabled = true;

  document.body.appendChild(renderer.domElement);

  ////////////////////////////////////////////////////
  // LIGHT
  ////////////////////////////////////////////////////

  const sun = new THREE.DirectionalLight(0xffffff, 2);

  sun.position.set(200, 300, 100);

  sun.castShadow = true;

  scene.add(sun);

  scene.add(new THREE.AmbientLight(0x404040, 2));

  ////////////////////////////////////////////////////
  // SKY
  ////////////////////////////////////////////////////

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(3000, 64, 64),
    new THREE.MeshBasicMaterial({
      color: 0x87ceeb,
      side: THREE.BackSide
    })
  );

  scene.add(sky);

  ////////////////////////////////////////////////////
  // CAMERA
  ////////////////////////////////////////////////////

  camera.position.set(0, 15, 40);

  ////////////////////////////////////////////////////
  // RESIZE
  ////////////////////////////////////////////////////

  window.addEventListener('resize', () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  });
}

export { THREE };