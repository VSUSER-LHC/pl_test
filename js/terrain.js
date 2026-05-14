import { THREE, scene } from './scene.js';

export let ocean;

export function createTerrain() {

  ocean = new THREE.Mesh(

    new THREE.PlaneGeometry(
      10000,
      10000,
      256,
      256
    ),

    new THREE.MeshPhongMaterial({
      color: 0x0a3d62,
      shininess: 100
    })
  );

  ocean.rotation.x = -Math.PI / 2;

  ocean.position.y = -30;

  ocean.receiveShadow = true;

  scene.add(ocean);
}

export function updateTerrain(time) {

  const pos = ocean.geometry.attributes.position;

  for(let i = 0; i < pos.count; i++) {

    const x = pos.getX(i);
    const y = pos.getY(i);

    const wave =
      Math.sin((x + time) * 0.01) * 2 +
      Math.cos((y + time) * 0.01) * 2;

    pos.setZ(i, wave);
  }

  pos.needsUpdate = true;
}