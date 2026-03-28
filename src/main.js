/* ═══════════════════════════════════════════
   $NEVER — Main JS
   "Never Give Up."
   ═══════════════════════════════════════════ */

// ── Config ──
const CONFIG = {
  contractAddress: import.meta.env.VITE_CONTRACT_ADDRESS || '',
  xTwitterUrl: import.meta.env.VITE_X_TWITTER_URL || '#',
  get pumpUrl() { return this.contractAddress ? `https://pump.fun/coin/${this.contractAddress}` : '#'; },
  get dexScreenerUrl() { return this.contractAddress ? `https://dexscreener.com/solana/${this.contractAddress}` : '#'; },
};

const isLive = CONFIG.contractAddress && CONFIG.contractAddress.length > 10;

// ── DOM refs ──
const phases = {
  splash: document.getElementById('phase-splash'),
  main: document.getElementById('phase-main'),
};

const btnEnter = document.getElementById('btn-enter');
const btnBuy = document.getElementById('btn-buy');
const btnCopyCA = document.getElementById('btn-copy-ca');
const btnDex = document.getElementById('btn-dex');
const caDisplay = document.getElementById('ca-display');
const footerCA = document.getElementById('footer-ca');
const marketCapEl = document.getElementById('market-cap');
const dexIframe = document.getElementById('dex-iframe');
const navbar = document.getElementById('navbar');
const navXLink = document.getElementById('nav-x-link');
const navPumpLink = document.getElementById('nav-pump-link');
const footerXLink = document.getElementById('footer-x-link');

// ── Star Canvas ──
const starCanvas = document.getElementById('star-canvas');
const ctx = starCanvas.getContext('2d');
let stars = [];
let animFrameId = null;

function resizeCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}

function createStars(count) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      radius: Math.random() * 1.5 + 0.3,
      baseOpacity: Math.random() * 0.7 + 0.15,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.08 + 0.02,
    });
  }
  // Add a few bright stars
  for (let i = 0; i < 5; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      radius: Math.random() * 1.2 + 1.8,
      baseOpacity: 0.8,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.04 + 0.01,
      bright: true,
    });
  }
}

function drawStars(time) {
  ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);

  for (const star of stars) {
    const opacity = star.baseOpacity + Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3;
    const clampedOpacity = Math.max(0.05, Math.min(1, opacity));

    // Move star upward
    star.y -= star.drift;
    if (star.y < -5) {
      star.y = starCanvas.height + 5;
      star.x = Math.random() * starCanvas.width;
    }

    if (star.bright) {
      // Draw glow for bright stars
      const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 4);
      gradient.addColorStop(0, `rgba(147, 180, 255, ${clampedOpacity * 0.3})`);
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius * 4, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${clampedOpacity})`;
    ctx.fill();
  }

  animFrameId = requestAnimationFrame(drawStars);
}

function startStars() {
  resizeCanvas();
  createStars(180);
  animFrameId = requestAnimationFrame(drawStars);
}

function stopStars() {
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
}

window.addEventListener('resize', () => {
  resizeCanvas();
  if (mainCanvas.width) resizeMainCanvas();
  for (const star of stars) {
    if (star.x > starCanvas.width) star.x = Math.random() * starCanvas.width;
    if (star.y > starCanvas.height) star.y = Math.random() * starCanvas.height;
  }
  for (const star of mainStars) {
    if (star.x > mainCanvas.width) star.x = Math.random() * mainCanvas.width;
    if (star.y > mainCanvas.height) star.y = Math.random() * mainCanvas.height;
  }
});

// ── Main-Phase Star Canvas ──
const mainCanvas = document.getElementById('main-star-canvas');
const mainCtx = mainCanvas.getContext('2d');
let mainStars = [];
let mainAnimId = null;

function resizeMainCanvas() {
  mainCanvas.width = window.innerWidth;
  mainCanvas.height = window.innerHeight;
}

function createMainStars(count) {
  mainStars = [];
  for (let i = 0; i < count; i++) {
    mainStars.push({
      x: Math.random() * mainCanvas.width,
      y: Math.random() * mainCanvas.height,
      radius: Math.random() * 1.2 + 0.2,
      baseOpacity: Math.random() * 0.5 + 0.1,
      twinkleSpeed: Math.random() * 0.015 + 0.003,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.03 + 0.005,
    });
  }
  for (let i = 0; i < 2; i++) {
    mainStars.push({
      x: Math.random() * mainCanvas.width,
      y: Math.random() * mainCanvas.height,
      radius: Math.random() * 1.0 + 1.2,
      baseOpacity: 0.6,
      twinkleSpeed: Math.random() * 0.01 + 0.003,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.02 + 0.005,
      bright: true,
    });
  }
}

function drawMainStars(time) {
  mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
  for (const star of mainStars) {
    const opacity = star.baseOpacity + Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.2;
    const clampedOpacity = Math.max(0.03, Math.min(0.8, opacity));
    star.y -= star.drift;
    if (star.y < -5) {
      star.y = mainCanvas.height + 5;
      star.x = Math.random() * mainCanvas.width;
    }
    if (star.bright) {
      const gradient = mainCtx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3);
      gradient.addColorStop(0, `rgba(147, 180, 255, ${clampedOpacity * 0.2})`);
      gradient.addColorStop(1, 'transparent');
      mainCtx.beginPath();
      mainCtx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
      mainCtx.fillStyle = gradient;
      mainCtx.fill();
    }
    mainCtx.beginPath();
    mainCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    mainCtx.fillStyle = `rgba(255, 255, 255, ${clampedOpacity})`;
    mainCtx.fill();
  }
  mainAnimId = requestAnimationFrame(drawMainStars);
}

function startMainStars() {
  resizeMainCanvas();
  createMainStars(window.innerWidth < 768 ? 40 : 70);
  mainAnimId = requestAnimationFrame(drawMainStars);
}

// ── Splash → Main ──
btnEnter.addEventListener('click', () => {
  phases.splash.style.transition = 'opacity 0.8s ease, visibility 0.8s ease';
  phases.splash.classList.remove('active');
  stopStars();
  setTimeout(() => {
    phases.main.classList.add('active');
    document.body.style.overflow = '';
    startMainStars();
    runHeroTypewriter();
  }, 800);
});

// ── Wire up links ──
if (isLive) {
  btnBuy.href = CONFIG.pumpUrl;
  btnDex.href = CONFIG.dexScreenerUrl;
  navPumpLink.href = CONFIG.pumpUrl;
  caDisplay.textContent = CONFIG.contractAddress;
  footerCA.textContent = CONFIG.contractAddress;
} else {
  caDisplay.textContent = 'Contract address coming soon...';
  footerCA.textContent = 'Contract address coming soon...';
  btnCopyCA.textContent = 'CA Soon';
  btnCopyCA.classList.add('disabled');
}
navXLink.href = CONFIG.xTwitterUrl;
footerXLink.href = CONFIG.xTwitterUrl;

// ── DexScreener embed ──
const dexPlaceholder = document.getElementById('dex-placeholder');
if (isLive) {
  dexIframe.src = `https://dexscreener.com/solana/${CONFIG.contractAddress}?embed=1&theme=dark&info=0`;
  dexIframe.classList.remove('dex-iframe-hidden');
  dexPlaceholder.style.display = 'none';
}

// ── Copy CA ──
btnCopyCA.addEventListener('click', async () => {
  if (!isLive) return;
  try {
    await navigator.clipboard.writeText(CONFIG.contractAddress);
    btnCopyCA.textContent = 'Copied!';
    btnCopyCA.classList.add('copied');
    setTimeout(() => {
      btnCopyCA.textContent = 'Copy CA';
      btnCopyCA.classList.remove('copied');
    }, 2000);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = CONFIG.contractAddress;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btnCopyCA.textContent = 'Copied!';
    btnCopyCA.classList.add('copied');
    setTimeout(() => {
      btnCopyCA.textContent = 'Copy CA';
      btnCopyCA.classList.remove('copied');
    }, 2000);
  }
});

// ── Market Cap from DexScreener ──
async function fetchMarketCap() {
  if (!isLive) return;
  try {
    const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${CONFIG.contractAddress}`);
    const data = await res.json();
    const pair = data.pairs?.[0];
    const mcapRaw = pair?.marketCap ?? pair?.fdv ?? 0;
    const mcap = Number(mcapRaw);
    if (mcap > 0) {
      marketCapEl.textContent = '$' + mcap.toLocaleString('en-US', { maximumFractionDigits: 0 });
    } else {
      marketCapEl.textContent = '$\u2014';
    }
  } catch {
    marketCapEl.textContent = '$\u2014';
  }
}

if (isLive) {
  fetchMarketCap();
  setInterval(fetchMarketCap, 30_000);
}

// ── Scroll Effects (consolidated handler) ──
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;
const parallaxElements = (!prefersReducedMotion && !isMobile)
  ? document.querySelectorAll('.scene-full, .scene-img-wrap')
  : [];

let scrollTicking = false;

function onScroll() {
  // Navbar
  navbar.classList.toggle('scrolled', window.scrollY > 10);

  // Parallax
  if (parallaxElements.length) {
    const viewportCenter = window.innerHeight / 2;
    for (const el of parallaxElements) {
      const rect = el.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const offset = (elementCenter - viewportCenter) * -0.08;
      el.style.transform = `translateY(${offset}px)`;
    }
  }

  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(onScroll);
    scrollTicking = true;
  }
});

// ── Mouse-Reactive Hero Glow ──
const heroSection = document.getElementById('hero');
const heroGlow = document.querySelector('.hero-glow');
let glowX = 50, glowY = 50, targetGlowX = 50, targetGlowY = 50;
let glowAnimating = false;

if (heroSection && heroGlow) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    targetGlowX = ((e.clientX - rect.left) / rect.width) * 100;
    targetGlowY = ((e.clientY - rect.top) / rect.height) * 100;
    if (!glowAnimating) {
      glowAnimating = true;
      requestAnimationFrame(animateGlow);
    }
  });

  heroSection.addEventListener('mouseleave', () => {
    targetGlowX = 50;
    targetGlowY = 50;
    if (!glowAnimating) {
      glowAnimating = true;
      requestAnimationFrame(animateGlow);
    }
  });
}

function animateGlow() {
  glowX += (targetGlowX - glowX) * 0.08;
  glowY += (targetGlowY - glowY) * 0.08;
  heroGlow.style.setProperty('--glow-x', `${glowX}%`);
  heroGlow.style.setProperty('--glow-y', `${glowY}%`);
  if (Math.abs(targetGlowX - glowX) > 0.1 || Math.abs(targetGlowY - glowY) > 0.1) {
    requestAnimationFrame(animateGlow);
  } else {
    glowAnimating = false;
  }
}

// ── Typewriter ──
function typeWriter(element, text, speed) {
  return new Promise(resolve => {
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    element.appendChild(cursor);
    function tick() {
      if (i < text.length) {
        element.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
        setTimeout(tick, speed);
      } else {
        resolve(cursor);
      }
    }
    tick();
  });
}

async function runSplashTypewriter() {
  const line1 = document.getElementById('line1');
  const line2 = document.getElementById('line2');
  const cursor1 = await typeWriter(line1, 'They said it was over.', 55);
  cursor1.remove();
  await new Promise(r => setTimeout(r, 300));
  await typeWriter(line2, 'We never gave up.', 60);
  // Keep cursor blinking on line2, show button
  btnEnter.classList.remove('hidden');
  btnEnter.classList.add('visible');
}

// ── Hero typewriter ──
let heroTyped = false;
async function runHeroTypewriter() {
  if (heroTyped) return;
  heroTyped = true;
  const heroTitle = document.getElementById('hero-title');
  const cursor = await typeWriter(heroTitle, '$NEVER', 100);
  cursor.remove();
  // Fade in tagline, buttons, CA
  document.querySelectorAll('.hero-fade').forEach(el => el.classList.add('visible'));
}

// ── Scroll Reveal (IntersectionObserver) ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('[data-reveal], [data-reveal-left], [data-reveal-right]').forEach(el => {
  revealObserver.observe(el);
});

// ── Init ──
document.body.style.overflow = 'hidden';
startStars();
runSplashTypewriter();
