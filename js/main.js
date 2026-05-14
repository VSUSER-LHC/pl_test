import {
  initScene,
  renderer,
  scene,
  camera
} from './scene.js';

import {
  createTerrain,
  updateTerrain
} from './terrain.js';

import {
  createPlayer,
  updatePlayer
} from './player.js';

import {
  shoot,
  updateBullets
} from './bullets.js';

import {
  spawnEnemy,
  updateEnemies
} from './enemy.js';

import {
  updateEffects
} from './effects.js';

import {
  initControls,
  keys
} from './controls.js';

import {
  damage,
  addScore
} from './hud.js';

/////////////////////////////////////////////////////

initScene();

createTerrain();

createPlayer();

initControls();

/////////////////////////////////////////////////////

window.addEventListener('click', shoot);

/////////////////////////////////////////////////////

setInterval(() => {

  spawnEnemy();

}, 1000);

/////////////////////////////////////////////////////

document.getElementById('loading').style.display = 'none';

/////////////////////////////////////////////////////

function animate(time = 0) {

  requestAnimationFrame(animate);

  updateTerrain(time);

  updatePlayer(keys);

  updateBullets();

  updateEnemies(
    damage,
    addScore
  );

  updateEffects();

  renderer.render(scene, camera);
}

animate();