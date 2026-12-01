import { SCENIC_FRAMES, SCENIC_SEED } from '../data/works.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededPermutation(items, seed) {
  const rand = mulberry32(seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function initPixelFallCanvas() {
  const canvas = document.getElementById('scene-canvas');
  const heroShell = document.querySelector('.hero-shell');
  const heroSticky = document.querySelector('.hero-sticky');
  if (!canvas || !heroShell || !heroSticky || !SCENIC_FRAMES.length) return;

  const ctx = canvas.getContext('2d');
  const sourceCanvas = document.createElement('canvas');
  const sourceCtx = sourceCanvas.getContext('2d');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(window.location.search);
  const urlSeed = Number(params.get('seed'));
  const seed = Number.isFinite(urlSeed) && params.has('seed') ? urlSeed : SCENIC_SEED;

  const order = seededPermutation(SCENIC_FRAMES, seed);
  const loadedImages = new Map();
  let frameIndex = 0;
  let activeImg = null;
  let tiles = [];
  let tileSize = 16;
  let scrollTarget = 0;
  let scrollCurrent = 0;
  let rafId = null;
  let lastTime = 0;
  let hasDissolved = false;

  function drawCover(targetCtx, source, w, h) {
    const srcRatio = source.width / source.height;
    const dstRatio = w / h;
    let drawW = w;
    let drawH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (dstRatio > srcRatio) {
      drawH = w / srcRatio;
      offsetY = (h - drawH) / 2;
    } else {
      drawW = h * srcRatio;
      offsetX = (w - drawW) / 2;
    }
    targetCtx.drawImage(source, offsetX, offsetY, drawW, drawH);
  }

  function paintSource(img) {
    if (!img || !canvas.width || !canvas.height) return;
    sourceCanvas.width = canvas.width;
    sourceCanvas.height = canvas.height;
    sourceCtx.imageSmoothingEnabled = true;
    sourceCtx.imageSmoothingQuality = 'high';
    sourceCtx.clearRect(0, 0, canvas.width, canvas.height);
    drawCover(sourceCtx, img, canvas.width, canvas.height);
  }

  function buildTiles(w, h) {
    const targetCols = Math.min(96, Math.max(48, Math.round(w / 18)));
    tileSize = Math.max(10, Math.ceil(w / targetCols));
    const cols = Math.ceil(w / tileSize);
    const rows = Math.ceil(h / tileSize);

    tiles = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * tileSize;
        const y = r * tileSize;
        const rowNorm = r / Math.max(1, rows - 1);
        const colNorm = c / Math.max(1, cols - 1);
        const hash = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
        const rand = hash - Math.floor(hash);

        const delay = (1 - rowNorm) * 0.42 + rand * 0.24 + Math.abs(colNorm - 0.5) * 0.08;
        const speed = 0.78 + rand * 0.75;
        const driftX = (rand - 0.5) * tileSize * 2.2;

        tiles.push({ x, y, delay, speed, driftX });
      }
    }
  }

  function advanceFrame() {
    if (order.length < 2) return;
    for (let step = 1; step <= order.length; step++) {
      const nextIndex = (frameIndex + step) % order.length;
      const img = loadedImages.get(order[nextIndex]);
      if (img && img.naturalWidth > 0) {
        frameIndex = nextIndex;
        activeImg = img;
        paintSource(activeImg);
        return;
      }
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const nextW = Math.max(1, Math.round(rect.width * dpr));
    const nextH = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
      buildTiles(canvas.width, canvas.height);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (activeImg) {
      paintSource(activeImg);
      render(scrollCurrent);
    }
  }

  function render(progress) {
    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h || !activeImg) return;

    if (progress >= 1.02) {
      ctx.clearRect(0, 0, w, h);
      if (!hasDissolved) {
        hasDissolved = true;
        advanceFrame();
      }
      return;
    }

    if (hasDissolved && progress < 0.92) {
      hasDissolved = false;
    }

    ctx.clearRect(0, 0, w, h);

    if (prefersReducedMotion || progress <= 0.002) {
      ctx.globalAlpha = prefersReducedMotion ? Math.max(0, 1 - progress * 1.2) : 1;
      ctx.drawImage(sourceCanvas, 0, 0);
      ctx.globalAlpha = 1;
      return;
    }

    const fallDistance = h * 1.18;

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const local = (progress - tile.delay * 0.62) / 0.55;

      if (local <= 0) {
        ctx.globalAlpha = 1;
        ctx.drawImage(
          sourceCanvas,
          tile.x,
          tile.y,
          tileSize,
          tileSize,
          tile.x,
          tile.y,
          tileSize + 0.5,
          tileSize + 0.5
        );
        continue;
      }

      if (local >= 1.15) continue;

      const t = Math.min(1.15, local);
      const dy = t * t * fallDistance * tile.speed;
      const dx = t * tile.driftX;
      const alpha = Math.max(0, 1 - Math.pow(t / 1.05, 1.8));
      if (alpha <= 0.01) continue;

      const destY = tile.y + dy;
      if (destY > h) continue;

      ctx.globalAlpha = alpha;
      ctx.drawImage(
        sourceCanvas,
        tile.x,
        tile.y,
        tileSize,
        tileSize,
        tile.x + dx,
        destY,
        tileSize + 0.5,
        tileSize + 0.5
      );
    }
    ctx.globalAlpha = 1;
  }

  function updateTarget() {
    const cover = Math.max(1, heroShell.offsetHeight - heroSticky.offsetHeight);
    scrollTarget = Math.max(0, Math.min(1.15, window.scrollY / cover));
    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    const ease = 1 - Math.exp(-dt * 8.5);
    scrollCurrent += (scrollTarget - scrollCurrent) * ease;

    if (Math.abs(scrollTarget - scrollCurrent) < 0.0005) {
      scrollCurrent = scrollTarget;
      render(scrollCurrent);
      rafId = null;
      return;
    }

    render(scrollCurrent);
    rafId = requestAnimationFrame(tick);
  }

  order.forEach((src, idx) => {
    const img = new Image();
    const onLoad = () => {
      loadedImages.set(src, img);
      if (idx === 0 && !activeImg) {
        activeImg = img;
        resize();
        updateTarget();
      }
    };
    img.onload = onLoad;
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      onLoad();
    }
  });

  window.addEventListener('scroll', updateTarget, { passive: true });
  window.addEventListener('resize', resize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(heroSticky);
  }
}
