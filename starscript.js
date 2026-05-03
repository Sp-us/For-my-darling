
const cursorEl = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursorEl.style.left = e.clientX + 'px';
  cursorEl.style.top  = e.clientY + 'px';
});

const SPARKS = ['✨','💕','⭐','💫','🌸'];
let lastSp = 0;
document.addEventListener('mousemove', e => {
  if (Date.now() - lastSp < 85 || Math.random() > 0.4) return;
  lastSp = Date.now();
  const el = document.createElement('div');
  el.className = 'spark-p';
  el.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';
  el.style.fontSize = (Math.random() * 9 + 9) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 680);
});


const canvas = document.getElementById('space');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);


const BG_STARS = [];
function initBgStars() {
  BG_STARS.length = 0;
  for (let i = 0; i < 320; i++) {
    BG_STARS.push({
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      r:    Math.random() * 1.4 + 0.2,
      a:    Math.random(),
      speed: Math.random() * 0.012 + 0.004,
      phase: Math.random() * Math.PI * 2,
    });
  }
}
initBgStars();
window.addEventListener('resize', initBgStars);


const SHOTS = [];
function spawnShot() {
  SHOTS.push({
    x:    Math.random() * canvas.width,
    y:    Math.random() * canvas.height * 0.5,
    len:  Math.random() * 120 + 60,
    spd:  Math.random() * 8 + 6,
    a:    1,
    ang:  Math.PI / 4 + (Math.random() - 0.5) * 0.3,
  });
}
setInterval(() => { if (Math.random() > 0.45) spawnShot(); }, 2400);


function heartPts(cx, cy, scale, n) {
  const pts = [];
  for (let k = 0; k <= n; k++) {
    const t = (k / n) * Math.PI * 2;
    const x = cx + scale * 16 * Math.pow(Math.sin(t), 3);
    const y = cy - scale * (13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t));
    pts.push({ x, y });
  }
  return pts;
}


let mx = 0, my = 0;
document.addEventListener('mousemove', e => {
  mx = (e.clientX / canvas.width  - 0.5) * 2;
  my = (e.clientY / canvas.height - 0.5) * 2;
});


let constellProg = 0;   

function drawFrame(ts) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

 
  const t = ts * 0.0001;
  [
    [0.15, 0.25, 300, 'rgba(60,10,40,0.55)'],
    [0.88, 0.55, 260, 'rgba(40,5,60,0.45)'],
    [0.50, 0.80, 220, 'rgba(55,8,35,0.40)'],
    [0.72, 0.18, 180, 'rgba(30,5,50,0.35)'],
  ].forEach(([rx, ry, r, c]) => {
    const gx = canvas.width  * rx + Math.sin(t + rx * 5) * 30 + mx * 12;
    const gy = canvas.height * ry + Math.cos(t + ry * 5) * 25 + my * 10;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
    g.addColorStop(0, c); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });

 
  const gcx = canvas.width * 0.5 + mx * 8;
  const gcy = canvas.height * 0.5 + my * 8;
  const gRose = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, 280);
  gRose.addColorStop(0, 'rgba(201,116,138,0.07)');
  gRose.addColorStop(1, 'transparent');
  ctx.fillStyle = gRose;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

 
  const now = ts * 0.001;
  BG_STARS.forEach(s => {
    const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(now * s.speed * 10 + s.phase));
    ctx.beginPath();
    ctx.arc(s.x + mx * 4, s.y + my * 3, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,245,247,${alpha * 0.9})`;
    ctx.fill();
  });

  
  for (let i = SHOTS.length - 1; i >= 0; i--) {
    const s = SHOTS[i];
    ctx.save();
    ctx.globalAlpha = s.a;
    ctx.strokeStyle = `rgba(232,196,160,${s.a})`;
    ctx.lineWidth = 1.5;
    const grad = ctx.createLinearGradient(
      s.x, s.y,
      s.x - Math.cos(s.ang) * s.len,
      s.y - Math.sin(s.ang) * s.len
    );
    grad.addColorStop(0, `rgba(255,245,247,${s.a})`);
    grad.addColorStop(1, 'transparent');
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - Math.cos(s.ang) * s.len, s.y - Math.sin(s.ang) * s.len);
    ctx.stroke();
    ctx.restore();
    s.x += Math.cos(s.ang) * s.spd;
    s.y += Math.sin(s.ang) * s.spd;
    s.a -= 0.018;
    if (s.a <= 0) SHOTS.splice(i, 1);
  }

  
  const scale = Math.min(canvas.width, canvas.height) * 0.028;
  const cx    = canvas.width  * 0.5  + mx * 10;
  const cy    = canvas.height * 0.455 + my * 8;
  const pts   = heartPts(cx, cy, scale, 80);

 
  constellProg = Math.min(1, constellProg + 0.004);
  const drawUpTo = Math.floor(pts.length * constellProg);

  if (drawUpTo > 1) {
    ctx.save();
    ctx.lineWidth = 1.2;
  
    ctx.shadowColor = 'rgba(201,116,138,0.8)';
    ctx.shadowBlur  = 14;
    ctx.strokeStyle = 'rgba(201,116,138,0.55)';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < drawUpTo; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();

   
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(201,116,138,0.28)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  }

 
  if (constellProg < 1 && drawUpTo > 0) {
    const lp = pts[drawUpTo - 1];
    ctx.save();
    ctx.beginPath();
    ctx.arc(lp.x, lp.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(232,196,160,0.95)';
    ctx.shadowColor = 'rgba(232,196,160,1)';
    ctx.shadowBlur  = 18;
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(drawFrame);
}
requestAnimationFrame(drawFrame);


const overlay  = document.getElementById('modal-overlay');
const modalEm  = document.getElementById('modal-em');
const modalLbl = document.getElementById('modal-label');
const modalMsg = document.getElementById('modal-message');
const modalCloseBtn = document.getElementById('modal-close');

document.querySelectorAll('.love-star').forEach(star => {
  star.addEventListener('click', () => {
    modalEm.textContent  = star.dataset.em;
    modalLbl.textContent = star.dataset.label;
    modalMsg.textContent = star.dataset.note;
    overlay.classList.add('open');
  });
});

function closeModal() { overlay.classList.remove('open'); }
modalCloseBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });