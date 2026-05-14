import { THREE, scene } from './scene.js';
import { player } from './player.js';
import { bullets } from './bullets.js';
import { explosion } from './effects.js';

export const enemies = [];

export function spawnEnemy() {

  const enemy = new THREE.Mesh(

    new THREE.BoxGeometry(6, 2, 6),

    new THREE.MeshStandardMaterial({
      color: 0x111111,
      emissive: 0xff2200,
      metalness: 1
    })
  );

  enemy.position.set(
    (Math.random() - 0.5) * 300,
    Math.random() * 80 + 20,
    -1000
  );

  enemies.push(enemy);

  scene.add(enemy);
}

export function updateEnemies(onHit, onKill) {

  enemies.forEach((enemy, ei) => {

    enemy.position.z += 2;

    enemy.lookAt(player.position);

    ////////////////////////////////////////////////////
    // PLAYER HIT
    ////////////////////////////////////////////////////

    if(enemy.position.distanceTo(player.position) < 8) {

      explosion(enemy.position);

      scene.remove(enemy);

      enemies.splice(ei, 1);

      onHit();
    }

    ////////////////////////////////////////////////////
    // BULLET HIT
    ////////////////////////////////////////////////////

    bullets.forEach((bullet, bi) => {

      if(enemy.position.distanceTo(bullet.position) < 5) {

        explosion(enemy.position);

        scene.remove(enemy);
        scene.remove(bullet);

        enemies.splice(ei, 1);

        bullets.splice(bi, 1);

        onKill();
      }
    });
  });
}