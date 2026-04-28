// ============================================================
//  HomeScene.js — Particle background + scene logic
// ============================================================

// ── PARTICLE SYSTEM ──────────────────────────────────────────
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
const particles = [];

const COLORS = ['#FF2D78','#FFD700','#00C8FF','#9B59FF','#FF6BA8'];

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function randomParticle() {
  return {
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 3 + 1,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vx:    (Math.random() - 0.5) * 0.6,
    vy:    (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.6 + 0.2,
    pulse: Math.random() * Math.PI * 2,
  };
}

for (let i = 0; i < 120; i++) particles.push(randomParticle());

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.pulse += 0.03;
    p.alpha  = 0.3 + Math.sin(p.pulse) * 0.3;
    p.x += p.vx;
    p.y += p.vy;

    // wrap around edges
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  // occasional sparkle bursts
  if (Math.random() < 0.03) spawnSparkle();

  requestAnimationFrame(drawParticles);
}

const sparkles = [];

function spawnSparkle() {
  sparkles.push({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    size:  Math.random() * 4 + 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    life:  1.0,
  });
}

function drawSparkles() {
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const s = sparkles[i];
    s.life -= 0.04;
    if (s.life <= 0) { sparkles.splice(i, 1); continue; }

    ctx.save();
    ctx.globalAlpha = s.life;
    ctx.strokeStyle = s.color;
    ctx.lineWidth   = 2;

    // draw a 4-point star
    for (let a = 0; a < 4; a++) {
      ctx.beginPath();
      const angle = (a / 4) * Math.PI * 2;
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(
        s.x + Math.cos(angle) * s.size * (2 - s.life),
        s.y + Math.sin(angle) * s.size * (2 - s.life)
      );
      ctx.stroke();
    }
    ctx.restore();
  }
}

// Override drawParticles to include sparkles
(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.pulse += 0.03;
    p.alpha  = 0.3 + Math.sin(p.pulse) * 0.3;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  if (Math.random() < 0.04) spawnSparkle();
  drawSparkles();

  requestAnimationFrame(loop);
})();


// ── SCENE LOGIC ───────────────────────────────────────────────
function enterPark() {
  const overlay = document.getElementById('transitionOverlay');
  overlay.classList.add('active');
  setTimeout(() => {
    window.location.href = 'map.html';
  }, 500);
}

// Entry animation — fade in the whole scene
window.addEventListener('DOMContentLoaded', () => {
  const scene = document.getElementById('homeScene');
  scene.style.opacity = '0';
  scene.style.transition = 'opacity 0.8s ease';
  setTimeout(() => { scene.style.opacity = '1'; }, 100);
});