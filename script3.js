
const REASONS = [
  { icon: '👁️',  text: 'The way your eyes light up when you smile it undoes me every single time.' },
  { icon: '😂',  text: 'Your laugh the real one, the uncontrollable one, the most cutest one  it is the best sound in the entire world.' },
  { icon: '🤍',  text: 'How purely and completely you love. You love with your whole heart, always.' },
  { icon: '🌙',  text: 'The way you look when you sleep  so peaceful, like an angel who chose to stay.' },
  { icon: '💪',  text: 'Your strength. Even on your hardest days, you keep going. That inspires me more than you know.' },
  { icon: '🌸',  text: 'The warmth you bring into every room everyone feel safe around you without knowing why.' },
  { icon: '✋',  text: 'The way your hand fits perfectly inside mine, like it was made to be there.' },
  { icon: '🧠',  text: 'Your mind the way you think, the way you see things. You are extraordinary.' },
  { icon: '🏠',  text: 'Being with you feels like being home. Wherever you are, that is where I want to be.' },
  { icon: '🌟',  text: 'Your dreams watching you chase them, seeing you believe in yourself, it fills me with so much pride.' },
  { icon: '🫂',  text: 'How you understand me without words a look, a silence, and you already know.' },
  { icon: '🌹',  text: 'How beautiful you are. Not just outside every layer of you is breathtaking.' },
  { icon: '💫',  text: 'The little things you do, the ones you never even notice they mean everything to me.' },
  { icon: '🎵',  text: 'Your voice. The most beautiful sweetest cutest magnificent sound i have ever heard in the entire universe. I could close my eyes and listen to it for the rest of my life.' },
  { icon: '🦋',  text: 'The way you make my ordinary moments feel like something worth remembering forever.' },
  { icon: '🛡️',  text: 'Your courage even when you are scared, even when it is hard, you show up.' },
  { icon: '🌊',  text: 'How deeply you feel everything. Your sensitivity is not weakness it is your superpower.' },
  { icon: '🌺',  text: 'Your kindness. The way you care for others, quietly, without needing anyone to notice.' },
  { icon: '🌙',  text: 'How you make me want to be better, just because of how special you are.' },
  { icon: '♾️',  text: 'Simply because you are you. There is no one like you. There never will be. And I am the luckiest person alive to have you.' },
];


const canvas = document.getElementById('sky');
const ctx    = canvas.getContext('2d');
let W, H;
function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
  buildStars();
}
window.addEventListener('resize', resize);


let stars = [];
let hovered = -1;
let discovered = new Set();

function buildStars() {
  stars = [];
  const count = Math.min(REASONS.length, 20);
  const grid  = Math.ceil(Math.sqrt(count));
  const cw    = W / grid;
  const ch    = (H * 0.8) / grid;

  
  for (let i = 0; i < REASONS.length; i++) {
    const col = i % grid;
    const row = Math.floor(i / grid);
    stars.push({
      x:       cw * col + cw * (0.2 + Math.random() * 0.6),
      y:       ch * row + ch * (0.2 + Math.random() * 0.6) + H * 0.15,
      r:       Math.random() * 2.5 + 2,
      pulse:   Math.random() * Math.PI * 2,
      pulseSpd: Math.random() * 0.04 + 0.02,
      twinkle: Math.random() * Math.PI * 2,
      twinkSpd: Math.random() * 0.06 + 0.02,
      reason:  i,
      type:    'reason',
      color:   i % 3 === 0 ? '#e8c4a0' : i % 3 === 1 ? '#e8a0b4' : '#b0c8e8',
    });
  }

  
  for (let i = 0; i < 200; i++) {
    stars.push({
      x:       Math.random() * W,
      y:       Math.random() * H,
      r:       Math.random() * 1.2 + 0.3,
      pulse:   Math.random() * Math.PI * 2,
      pulseSpd: Math.random() * 0.03 + 0.01,
      twinkle: Math.random() * Math.PI * 2,
      twinkSpd: Math.random() * 0.05 + 0.01,
      type:    'deco',
      color:   ['#ffffff','#e8e0ff','#ffeef5','#e8f0ff'][Math.floor(Math.random()*4)],
    });
  }
}


let shoots = [];
function spawnShoot() {
  shoots.push({
    x:  Math.random() * W * 0.7,
    y:  Math.random() * H * 0.4,
    vx: Math.random() * 6 + 5,
    vy: Math.random() * 3 + 2,
    len: Math.random() * 120 + 60,
    a:  1,
  });
}
setInterval(() => { if (Math.random() > 0.45) spawnShoot(); }, 2200);


function drawNebula() {
  const t = Date.now() / 12000;


  const grad = ctx.createLinearGradient(0, H * 0.2, W, H * 0.8);
  grad.addColorStop(0,   'transparent');
  grad.addColorStop(0.3, 'rgba(100,80,180,0.04)');
  grad.addColorStop(0.5, 'rgba(120,90,200,0.07)');
  grad.addColorStop(0.7, 'rgba(80,60,160,0.04)');
  grad.addColorStop(1,   'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);


  const blobs = [
    [W*0.2, H*0.3, 300, 'rgba(201,116,138,0.04)'],
    [W*0.8, H*0.5, 260, 'rgba(100,80,200,0.04)'],
    [W*0.5, H*0.75, 220, 'rgba(232,196,160,0.03)'],
  ];
  blobs.forEach(([bx, by, br, bc]) => {
    const gx = bx + Math.sin(t * 2.1 + bx) * 30;
    const gy = by + Math.cos(t * 1.7 + by) * 22;
    const g  = ctx.createRadialGradient(gx, gy, 0, gx, gy, br);
    g.addColorStop(0, bc); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  });
}


function drawStar(s, now) {
  const twink  = 0.6 + 0.4 * Math.sin(s.twinkle + now * s.twinkSpd * 60);
  const pScale = s.type === 'reason'
    ? 1 + 0.35 * Math.sin(s.pulse + now * s.pulseSpd * 60)
    : 1;
  const isHov  = hovered === s.reason && s.type === 'reason';
  const isDone = s.type === 'reason' && discovered.has(s.reason);

  let r = s.r * pScale;
  if (isHov) r *= 2.2;

  ctx.save();
  ctx.globalAlpha = twink * (isHov ? 1 : isDone ? 0.9 : 0.75);


  if (s.type === 'reason' || isHov) {
    const gSize = isHov ? r * 8 : r * 4;
    const gCol  = isHov ? 'rgba(201,116,138,' : (isDone ? 'rgba(232,196,160,' : 'rgba(255,255,255,');
    const g     = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, gSize);
    g.addColorStop(0,   gCol + (isHov ? '0.5)' : '0.2)'));
    g.addColorStop(0.4, gCol + (isHov ? '0.15)': '0.05)'));
    g.addColorStop(1,   'transparent');
    ctx.fillStyle = g;
    ctx.globalAlpha = twink;
    ctx.beginPath();
    ctx.arc(s.x, s.y, gSize, 0, Math.PI * 2);
    ctx.fill();
  }


  ctx.globalAlpha = twink;
  ctx.fillStyle = isHov ? '#ffffff' : s.color;
  ctx.beginPath();
  ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
  ctx.fill();


  if (s.type === 'reason') {
    ctx.strokeStyle = isHov ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth   = isHov ? 1 : 0.5;
    const arm = isHov ? r * 3.5 : r * 2;
    ctx.beginPath();
    ctx.moveTo(s.x - arm, s.y); ctx.lineTo(s.x + arm, s.y);
    ctx.moveTo(s.x, s.y - arm); ctx.lineTo(s.x, s.y + arm);
    ctx.stroke();
  }

  ctx.restore();
}

let last = 0;
function loop(ts) {
  const now = ts / 1000;
  ctx.clearRect(0, 0, W, H);

  drawNebula();

 
  ctx.save();
  shoots = shoots.filter(sh => sh.a > 0);
  shoots.forEach(sh => {
    ctx.globalAlpha = sh.a * 0.85;
    const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len * 0.7, sh.y - sh.len * 0.35);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(1, 'transparent');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.5);
    ctx.stroke();
    sh.x += sh.vx; sh.y += sh.vy; sh.a -= 0.018;
  });
  ctx.restore();

  
  stars.filter(s => s.type === 'deco').forEach(s => drawStar(s, now));
  stars.filter(s => s.type === 'reason').forEach(s => drawStar(s, now));

  
  if (hovered >= 0) {
    const s = stars.find(st => st.reason === hovered && st.type === 'reason');
    if (s) {
      const rippleR = 14 + 20 * ((now % 1.2) / 1.2);
      const rippleA = 1 - (now % 1.2) / 1.2;
      ctx.save();
      ctx.strokeStyle = `rgba(201,116,138,${rippleA * 0.5})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, rippleR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  requestAnimationFrame(loop);
}


const tooltip   = document.getElementById('tooltip');
const tipIcon   = document.getElementById('tip-icon');
const tipNum    = document.getElementById('tip-num');
const tipText   = document.getElementById('tip-text');
const countEl   = document.getElementById('starCount');

let mx = 0, my = 0;
const HIT_R = 28; 

function findHovered(px, py) {
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    if (s.type !== 'reason') continue;
    const dx = px - s.x, dy = py - s.y;
    if (dx*dx + dy*dy < HIT_R*HIT_R) return s.reason;
  }
  return -1;
}

function showTooltip(reasonIdx, px, py) {
  const r = REASONS[reasonIdx];
  tipIcon.textContent = r.icon;
  tipNum.textContent  = `reason no. ${reasonIdx + 1} of ${REASONS.length}`;
  tipText.textContent = r.text;

 
  const tw = 280, th = 120;
  let tx = px - tw / 2;
  let ty = py - th - 24;
  if (tx < 10) tx = 10;
  if (tx + tw > W - 10) tx = W - tw - 10;
  if (ty < 10) ty = py + 30;
  tooltip.style.left = tx + 'px';
  tooltip.style.top  = ty + 'px';
  tooltip.classList.add('show');
}

function hideTooltip() { tooltip.classList.remove('show'); }

function updateCount() {
  const n = discovered.size;
  if (n === 0) {
    countEl.textContent = 'hover a star to discover ✦';
  } else if (n === REASONS.length) {
    countEl.textContent = `✨ all ${n} reasons discovered — and still counting, forever ✨`;
    countEl.classList.add('pop');
  } else {
    countEl.textContent = `${n} of ${REASONS.length} reasons discovered ✦`;
    countEl.classList.remove('pop');
  }
}

canvas.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  const h = findHovered(mx, my);
  if (h !== hovered) {
    hovered = h;
    if (h >= 0) {
      discovered.add(h);
      showTooltip(h, mx, my);
      updateCount();
      canvas.style.cursor = 'none';
    } else {
      hideTooltip();
    }
  } else if (h >= 0) {
    showTooltip(h, mx, my);
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = -1;
  hideTooltip();
});


canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  const t = e.touches[0];
  const h = findHovered(t.clientX, t.clientY);
  if (h !== hovered) {
    hovered = h;
    if (h >= 0) {
      discovered.add(h);
      showTooltip(h, t.clientX, t.clientY);
      updateCount();
    } else {
      hideTooltip();
    }
  }
}, { passive: false });

canvas.addEventListener('touchend', () => {
  hovered = -1;
  hideTooltip();
});


const cur = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top  = e.clientY + 'px';
});

const SPARKS = ['✨','💫','⭐','🌟','💕'];
let lastSp = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastSp < 100 || Math.random() > 0.4) return;
  lastSp = now;
  const el = document.createElement('div');
  el.className = 'spark-p';
  el.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  el.style.left = e.clientX + 'px';
  el.style.top  = e.clientY + 'px';
  el.style.fontSize = (Math.random() * 10 + 8) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 720);
});


resize();
requestAnimationFrame(loop);