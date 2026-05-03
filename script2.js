
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});


const SPARKS = ['✨','💕','⭐','🌸','💫','🌷'];
let lastSpark = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastSpark < 90 || Math.random() > 0.45) return;
  lastSpark = now;
  const el = document.createElement('div');
  el.className = 'spark-p';
  el.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';
  el.style.fontSize = (Math.random() * 10 + 9) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 720);
});


const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const EMOJIS = ['💗','💕','✨','🌸','💖','🌷','💫','🦋','⭐'];
const parts  = [];

class P {
  constructor(init) { this.reset(init); }
  reset(init) {
    this.x    = Math.random() * canvas.width;
    this.y    = init ? Math.random() * canvas.height : canvas.height + 25;
    this.em   = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    this.sz   = Math.random() * 16 + 8;
    this.vy   = Math.random() * 1.0 + 0.35;
    this.vx   = (Math.random() - 0.5) * 0.5;
    this.a    = Math.random() * 0.38 + 0.1;
    this.rot  = Math.random() * Math.PI * 2;
    this.rSpd = (Math.random() - 0.5) * 0.022;
    this.fade = Math.random() * 0.0006 + 0.00025;
  }
  tick() {
    this.y -= this.vy;
    this.x += this.vx;
    this.rot += this.rSpd;
    this.a -= this.fade;
    if (this.y < -30 || this.a <= 0) this.reset(false);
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
for (let i = 0; i < 60; i++) parts.push(new P(true));


function drawGlow() {
  const t = Date.now() / 7000;
  [[0.15, 0.3, 280, 'rgba(201,116,138,0.08)'],
   [0.85, 0.65, 240, 'rgba(232,160,180,0.06)'],
   [0.5,  0.85, 200, 'rgba(232,196,160,0.05)']
  ].forEach(([rx, ry, r, c]) => {
    const gx = canvas.width  * rx + Math.sin(t + rx * 3) * 45;
    const gy = canvas.height * ry + Math.cos(t + ry * 3) * 35;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
    g.addColorStop(0, c); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });
}

(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGlow();
  parts.forEach(p => { p.tick(); p.draw(); });
  requestAnimationFrame(loop);
})();


const revealEls = document.querySelectorAll('.reveal, .promise-card');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay ? parseInt(e.target.dataset.delay) : 0;
      setTimeout(() => e.target.classList.add('visible'), delay);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));


const FULL_MESSAGE =
  "From the moment you came into my life, everything felt brighter. " +
  "You make my ordinary days extraordinary. " +
  "Your smile, your laugh, your heart — they mean more to me than words can ever explain. " +
  "I am grateful for you every single day. " +
  "You are not just my partner; you are my home, my peace, my favourite person in every universe. " +
  "Thank you for being you. Thank you for choosing me." +
  " I love you so much piya, always and forever. 💕";

let i = 0, typing = false;
const typingEl  = document.getElementById('typingText');

function startTyping() {
  if (typing) return;
  typing = true;
  typingEl.innerHTML = '';
  const blink = document.createElement('span');
  blink.className = 'cursor-blink';
  function tick() {
    if (i < FULL_MESSAGE.length) {
      typingEl.insertBefore(document.createTextNode(FULL_MESSAGE[i]), blink);
      i++;
      setTimeout(tick, 32);
    }
  }
  typingEl.appendChild(blink);
  tick();
}


const letterCard = document.querySelector('.letter-card');
new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) startTyping();
}, { threshold: 0.3 }).observe(letterCard);