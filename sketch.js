let particles = [];
let victorySound;
let winner;
let showPrompt = false;
let showResult = false;
let loser = false;
let sign;

function preload() {
  victorySound = loadSound("daWasEpic.mp3");
  loserSound = loadSound("sonido.mp3");
}

function setup() {
  sign = prompt("Quien crees que va a ganar?");
  const s = min(windowWidth, windowHeight) * 0.9;
  createCanvas(s, s);
  angleMode(DEGREES);
  noStroke();
  generateParticles("Tijeras", color(0, 0, 255));
  generateParticles("Piedra", color(0, 255, 0));
  generateParticles("Papel", color(255, 0, 0));
}

function generateParticles(nam, col) {
  for (let i = 0; i < 50; i++) {
    particles.push(new Particles(nam, col));
  }
}

const CONSTANTE = 10;

class Particles {
  constructor(nam, col) {
    this.nam = nam;
    this.color = col;

    this.x = random(width);
    this.y = random(height);
    this.r = 10;

    this.vx = random(-3, 3);
    this.vy = random(-3, 3);
  }

  move() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x - this.r < 0 || this.x + this.r > width) {
      this.vx *= -1;
      this.x = constrain(this.x, this.r, width - this.r);
    }

    if (this.y - this.r < 0 || this.y + this.r > height) {
      this.vy *= -1;
      this.y = constrain(this.y, this.r, height - this.r);
    }
  }

  checkCollision(other) {
    let dx = other.x - this.x;
    let dy = other.y - this.y;
    let distSq = dx * dx + dy * dy;
    let minDist = this.r + other.r;

    if (distSq < minDist * minDist) {
      let angle = atan2(dy, dx);
      let tempVx = this.vx;
      let tempVy = this.vy;
      this.vx = other.vx;
      this.vy = other.vy;
      other.vx = tempVx;
      other.vy = tempVy;

      let overlap = minDist - sqrt(distSq);
      this.x -= (cos(angle) * overlap) / 2;
      this.y -= (sin(angle) * overlap) / 2;
      other.x += (cos(angle) * overlap) / 2;
      other.y += (sin(angle) * overlap) / 2;

      if (this.nam == "Tijeras") {
        if (other.nam == "Papel") {
          other.color = color(0, 0, 255);
          other.nam = "Tijeras";
        }
        if (other.nam == "Piedra") {
          this.color = color(0, 255, 0);
          this.nam = "Piedra";
        }
      }
      if (this.nam == "Piedra") {
        if (other.nam == "Tijeras") {
          other.color = color(0, 255, 0);
          other.nam = "Piedra";
        }
        if (other.nam == "Papel") {
          this.color = color(255, 0, 0);
          this.nam = "Papel";
        }
      }
      if (this.nam == "Papel") {
        if (other.nam == "Tijeras") {
          this.color = color(0, 0, 255);
          this.nam = "Tijeras";
        }
        if (other.nam == "Piedra") {
          other.color = color(255, 0, 0);
          other.nam = "Papel";
        }
      }
    }
  }

  draw() {
    fill(this.color);
    ellipse(this.x, this.y, this.r, this.r);
  }
}

function windowResized() {
  const s = min(windowWidth, windowHeight) * 0.9;
  resizeCanvas(s, s);
  redraw();
}

function draw() {
  background(0, 0, 0);
  let t = 0,
    p = 0,
    d = 0;

  for (let i = 0; i < particles.length; i++) {
    let p1 = particles[i];
    p1.move();

    for (let j = i + 1; j < particles.length; j++) {
      p1.checkCollision(particles[j]);
    }
  }

  for (let p of particles) {
    p.draw();
  }

  checkWinner();

  if (showPrompt && !showResult) {
    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("¡Clicka para saber el resultado!", width / 2, height / 2);
  }

  if (showResult && loser == false) {
    showWinner(winner);
  }

  if (showResult && loser) {
    showLoser(winner);
  }
}

function checkWinner() {
  let count = { Piedra: 0, Papel: 0, Tijeras: 0 };
  for (let p of particles) {
    count[p.nam]++;
  }

  for (let [nam, num] of Object.entries(count)) {
    if (num === particles.length && !winner) {
      winner = nam;
      if (winner != sign) {
        loser = true;
      }
      showPrompt = true;
    }
  }
}

function showWinner(winner) {
  textSize(50);
  fill(255);
  textAlign(CENTER, CENTER);
  text(`${winner} es el ganador!!`, width / 2, height / 2);
}

function showLoser(winner) {
  textSize(50);
  fill(255);
  textAlign(CENTER, CENTER);
  text(`${winner} es el ganador, has perdido!!`, width / 2, height / 2);
}

function mousePressed() {
  if (showPrompt && !showResult) {
    showResult = true;
    if (loser === false) {
      victorySound.play();
    } else {
      loserSound.play();
    }
  }
}
