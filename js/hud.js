export let hp = 100;
export let score = 0;

export function damage() {

  hp -= 10;

  document.getElementById('hp').textContent = hp;

  if(hp <= 0) {

    alert('GAME OVER');

    location.reload();
  }
}

export function addScore() {

  score += 100;

  document.getElementById('score').textContent = score;
}