import { THREE, scene } from './scene.js';

const explosions = [];

export function explosion(position) {

  const group = new THREE.Group();

  for(let i = 0; i < 60; i++) {

    const p = new THREE.Mesh(

      new THREE.SphereGeometry(0.4),

      new THREE.MeshBasicMaterial({
        color: new THREE.Color(
          1,
          Math.random() * 0.5,
          0
        )
      })
    );

    p.position.copy(position);

    p.velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5
    );

    group.add(p);
  }

  explosions.push({
    group,
    life: 60
  });

  scene.add(group);
}

export function updateEffects() {

  explosions.forEach((e, i) => {

    e.life--;

    e.group.children.forEach(p => {
      p.position.add(p.velocity);
    });

    if(e.life <= 0) {

      scene.remove(e.group);

      explosions.splice(i, 1);
    }
  });
}