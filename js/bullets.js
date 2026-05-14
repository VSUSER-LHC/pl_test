import { THREE, scene, camera } from './scene.js';

export let player;

export function createPlayer() {

  player = new THREE.Group();

  ////////////////////////////////////////////////////
  // BODY
  ////////////////////////////////////////////////////

  const body = new THREE.Mesh(

    new THREE.CylinderGeometry(
      0.8,
      1.2,
      12,
      16
    ),

    new THREE.MeshStandardMaterial({
      color: 0x777777,
      metalness: 1,
      roughness: 0.2
    })
  );

  body.rotation.z = Math.PI / 2;

  ////////////////////////////////////////////////////
  // WINGS
  ////////////////////////////////////////////////////

  const wings = new THREE.Mesh(

    new THREE.BoxGeometry(
      10,
      0.3,
      3
    ),

    new THREE.MeshStandardMaterial({
      color: 0x999999,
      metalness: 1
    })
  );

  ////////////////////////////////////////////////////
  // TAIL
  ////////////////////////////////////////////////////

  const tail = new THREE.Mesh(

    new THREE.BoxGeometry(
      1,
      3,
      0.3
    ),

    new THREE.MeshStandardMaterial({
      color: 0x888888
    })
  );

  tail.position.set(-5, 1.5, 0);

  player.add(body);
  player.add(wings);
  player.add(tail);

  player.position.y = 20;

  scene.add(player);
}

export function updatePlayer(keys) {

  const speed = 1;

  if(keys['KeyW']) player.position.z -= speed;
  if(keys['KeyS']) player.position.z += speed;

  if(keys['KeyA']) {
    player.position.x -= speed;
    player.rotation.z = 0.2;
  }

  if(keys['KeyD']) {
    player.position.x += speed;
    player.rotation.z = -0.2;
  }

  if(!keys['KeyA'] && !keys['KeyD']) {
    player.rotation.z *= 0.9;
  }

  if(keys['ArrowUp']) {
    player.position.y += speed;
  }

  if(keys['ArrowDown']) {
    player.position.y -= speed;
  }

  ////////////////////////////////////////////////////
  // CAMERA FOLLOW
  ////////////////////////////////////////////////////

  camera.position.x +=
    (player.position.x - camera.position.x) * 0.05;

  camera.position.y +=
    ((player.position.y + 10) - camera.position.y) * 0.05;

  camera.position.z +=
    ((player.position.z + 40) - camera.position.z) * 0.05;

  camera.lookAt(player.position);
}