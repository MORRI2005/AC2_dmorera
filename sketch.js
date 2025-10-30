let particles = [];
let victorySound;
let winner;
let showPrompt = false;
let showResult = false;
let loser = false;
let start = false;
let sign;
let confettis = [];
let osc;
let audioStarted = false;

function preload() {
  victorySound = loadSound("daWasEpic.mp3");
  loserSound = loadSound("sonido.mp3");
  colSound = loadSound("hitmarker_2.mp3");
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

  osc = new p5.Oscillator("sine");
  osc.freq(440);
  osc.amp(0);
  osc.start();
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

      if (audioStarted && !showPrompt) playCollisionTone();
      if (this.nam == "Tijeras") {
        if (other.nam == "Papel") {
          other.color = color(0, 0, 255);
          other.nam = "Tijeras";
          spawnConfetti(other.x, other.y, other.color);
        }
        if (other.nam == "Piedra") {
          this.color = color(0, 255, 0);
          this.nam = "Piedra";
          spawnConfetti(this.x, this.y, this.color);
        }
      }
      if (this.nam == "Piedra") {
        if (other.nam == "Tijeras") {
          other.color = color(0, 255, 0);
          other.nam = "Piedra";
          spawnConfetti(other.x, other.y, other.color);
        }
        if (other.nam == "Papel") {
          this.color = color(255, 0, 0);
          this.nam = "Papel";
          spawnConfetti(this.x, this.y, this.color);
        }
      }
      if (this.nam == "Papel") {
        if (other.nam == "Tijeras") {
          this.color = color(0, 0, 255);
          this.nam = "Tijeras";
          spawnConfetti(this.x, this.y, this.color);
        }
        if (other.nam == "Piedra") {
          other.color = color(255, 0, 0);
          other.nam = "Papel";
          spawnConfetti(other.x, other.y, other.color);
        }
      }
    }
  }

  draw() {
    fill(this.color);
    ellipse(this.x, this.y, this.r, this.r);
  }
}

function playCollisionTone() {
  let freq = random(300, 600);
  osc.freq(freq);
  osc.amp(0.3, 0.05);
  setTimeout(() => osc.amp(0, 0.2), 150);
}

class Confetti {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.vx = random(-3, 3);
    this.vy = random(-6, -1);
    this.size = random(3, 7);
    this.col = col;
    this.life = random(20, 40);
    this.angle = random(360);
    this.spin = random(-0.2, 0.2);
  }

  update() {
    this.vy += 0.12;
    this.x += this.vx;
    this.y += this.vy;
    this.angle += this.spin;
    this.life--;
  }

  draw() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);
    noStroke();
    fill(this.col);
    rectMode(CENTER);
    rect(0, 0, this.size, this.size * 0.6);
    pop();
  }

  isDead() {
    return this.life <= 0 || this.y > height + 50;
  }
}

function spawnConfetti(x, y, col) {
  for (let i = 0; i < 10; i++) {
    confettis.push(new Confetti(x, y, col));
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
  if (start == false) {
    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("¡Clicka para comenzar!", width / 2, height / 2);
  }

  if (start == true) {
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
    drawCounters();

    checkWinner();

    for (let i = confettis.length - 1; i >= 0; i--) {
      confettis[i].update();
      confettis[i].draw();
      if (confettis[i].isDead()) confettis.splice(i, 1);
    }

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
  if (start == false) {
    start = true;
  }
  if (!audioStarted) {
    userStartAudio();
    audioStarted = true;
    console.log("Audio activado ✅");
  }
}

function drawCounters() {
  let count = { Piedra: 0, Papel: 0, Tijeras: 0 };
  for (let p of particles) {
    count[p.nam]++;
  }
  textAlign(LEFT, TOP);
  textSize(20);
  fill(255);
  text(`Piedra (Verde): ${count.Piedra}`, 10, 10);
  text(`Papel (Rojo): ${count.Papel}`, 10, 35);
  text(`Tijeras (Azul): ${count.Tijeras}`, 10, 60);
}
