const cursor = document.getElementById('cursor');
let mx = -100, my = -100;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});


const SPARKS = ['✨','💕','⭐','🌸','💫'];
let lastSpark = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastSpark < 80) return;
  lastSpark = now;
  if (Math.random() > 0.55) return;
  const el = document.createElement('div');
  el.className = 'spark-particle';
  el.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';
  el.style.fontSize = (Math.random() * 10 + 9) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 760);
});


const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const EMOJIS = ['💗','💕','✨','🌸','💖','🌷','⭐','💫','🦋'];
const COUNT  = 55;
const parts  = [];

class P {
  constructor(init) {
    this.reset(init);
  }
  reset(init) {
    this.x    = Math.random() * canvas.width;
    this.y    = init ? Math.random() * canvas.height : canvas.height + 30;
    this.em   = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    this.sz   = Math.random() * 18 + 9;
    this.vy   = Math.random() * 1.2 + 0.4;
    this.vx   = (Math.random() - 0.5) * 0.6;
    this.a    = Math.random() * 0.45 + 0.15;
    this.rot  = Math.random() * Math.PI * 2;
    this.rSpd = (Math.random() - 0.5) * 0.025;
    this.life = 1;
    this.fade = Math.random() * 0.0008 + 0.0003;
  }
  tick() {
    this.y   -= this.vy;
    this.x   += this.vx;
    this.rot += this.rSpd;
    this.a   -= this.fade;
    if (this.y < -35 || this.a <= 0) this.reset(false);
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.a);
    ctx.font = this.sz + 'px serif';
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.fillText(this.em, -this.sz * 0.5, this.sz * 0.5);
    ctx.restore();
  }
}

for (let i = 0; i < COUNT; i++) parts.push(new P(true));


function drawGlow() {
  const t = Date.now() / 6000;

  const gx1 = canvas.width * 0.18 + Math.sin(t) * 50;
  const gy1 = canvas.height * 0.35 + Math.cos(t * 0.7) * 40;
  const g1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, 260);
  g1.addColorStop(0, 'rgba(201,116,138,0.09)');
  g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const gx2 = canvas.width * 0.82 + Math.cos(t * 1.1) * 50;
  const gy2 = canvas.height * 0.6 + Math.sin(t * 0.9) * 40;
  const g2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, 220);
  g2.addColorStop(0, 'rgba(232,160,180,0.07)');
  g2.addColorStop(1, 'transparent');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGlow();
  parts.forEach(p => { p.tick(); p.draw(); });
  requestAnimationFrame(loop);
}
loop();


function enterHeart() {
  const overlay = document.getElementById('page-out');
  overlay.style.pointerEvents = 'all';
  overlay.classList.add('active');
  setTimeout(() => window.location.href = 'page2.html', 720);
}