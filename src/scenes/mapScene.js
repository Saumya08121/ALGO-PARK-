// ============================================================
//  MapScene.js — Map interactions + particle background
// ============================================================

// ── REUSE PARTICLE SYSTEM FROM HomeScene ─────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const COLORS    = ['#FF2D78','#FFD700','#00C8FF','#9B59FF','#FF6BA8'];
const particles = [];

for (let i = 0; i < 80; i++) {
  particles.push({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 2 + 1,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vx:    (Math.random() - 0.5) * 0.4,
    vy:    (Math.random() - 0.5) * 0.4,
    pulse: Math.random() * Math.PI * 2,
  });
}

(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.pulse += 0.025;
    const alpha = 0.2 + Math.sin(p.pulse) * 0.2;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });
  requestAnimationFrame(loop);
})();


// ── ZONE INTERACTIONS ─────────────────────────────────────────
let openZoneId = null;

function openZone(zoneId) {
  // if already open — do nothing (let close btn handle it)
  if (openZoneId === zoneId) return;

  // close previous if any
  if (openZoneId) _closeZone(openZoneId);

  openZoneId = zoneId;

  const card  = document.getElementById('zone-' + zoneId);
  const rides = document.getElementById('rides-' + zoneId);
  const tag   = card.querySelector('.zone-tag');
  const desc  = card.querySelector('.zone-desc');

  card.classList.add('open');
  if (tag)  tag.style.display  = 'none';
  if (desc) desc.style.display = 'none';
  rides.classList.add('visible');
}

function closeZone(event, zoneId) {
  event.stopPropagation();
  _closeZone(zoneId);
  openZoneId = null;
}

function _closeZone(zoneId) {
  const card  = document.getElementById('zone-' + zoneId);
  const rides = document.getElementById('rides-' + zoneId);
  const tag   = card.querySelector('.zone-tag');
  const desc  = card.querySelector('.zone-desc');

  card.classList.remove('open');
  rides.classList.remove('visible');
  if (tag)  tag.style.display  = '';
  if (desc) desc.style.display = '';
}


// ── NAVIGATION ───────────────────────────────────────────────
function goToRide(event, algoId) {
  event.stopPropagation();
  transition(() => {
    window.location.href = 'ride.html?algo=' + algoId;
  });
}

function goToArena() {
  transition(() => {
    window.location.href = 'arena.html';
  });
}

function goBack() {
  transition(() => {
    window.location.href = 'index.html';
  });
}

function transition(callback) {
  const overlay = document.getElementById('transitionOverlay');
  overlay.classList.add('active');
  setTimeout(callback, 500);
}


// ── ENTRY ANIMATION ──────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const scene = document.getElementById('mapScene');
  scene.style.opacity = '0';
  scene.style.transform = 'translateY(20px)';
  scene.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  setTimeout(() => {
    scene.style.opacity   = '1';
    scene.style.transform = 'translateY(0)';
  }, 100);
});