// Adapted from Julian Garnier's Anime.js Fireworks (https://codepen.io/juliangarnier/pen/gmOwJX).
(() => {
  const canvas = document.querySelector('canvas.fireworks');
  const anime = window.anime;
  if (!canvas || !anime || canvas.dataset.ready) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.dataset.ready = 'true';

  function setCanvasSize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function getColors() {
    const hue = Number(document.documentElement.style.getPropertyValue('--hue'));
    return [
      `oklch(70% 0.14 ${hue} / .85)`,
      `oklch(80% 0.11 ${hue} / .72)`,
      `oklch(86% 0.08 ${hue} / .58)`,
      `oklch(79% 0.10 ${hue + 40} / .75)`,
    ];
  }

  function createParticule(x, y, colors) {
    const color = colors[anime.random(0, colors.length - 1)];
    const radius = anime.random(7, 13);
    const angle = anime.random(0, 360) * Math.PI / 180;
    const distance = [-1, 1][anime.random(0, 1)] * anime.random(24, 76);
    return {
      x, y, color, radius,
      endPos: { x: x + distance * Math.cos(angle), y: y + distance * Math.sin(angle) },
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();
      },
    };
  }

  function createCircle(x, y) {
    return {
      x, y, radius: 0.1, alpha: 0.4, lineWidth: 2,
      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.lineWidth = this.lineWidth;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        ctx.globalAlpha = 1;
      },
    };
  }

  // 连续点击共用一轮绘制，最后一组动画结束后清空并停止。
  const bursts = new Set();
  let frame = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const { particles, circle } of bursts) {
      for (const p of particles) p.draw();
      circle.draw();
    }
    frame = bursts.size ? requestAnimationFrame(render) : 0;
  }

  function animateParticules(x, y) {
    const colors = getColors();
    const circle = createCircle(x, y);
    const particles = Array.from({ length: 12 }, () => createParticule(x, y, colors));
    const burst = { particles, circle };
    bursts.add(burst);
    anime.timeline({ complete: () => bursts.delete(burst) }).add({
      targets: particles,
      x: p => p.endPos.x,
      y: p => p.endPos.y,
      radius: 0.1,
      duration: anime.random(1200, 1800),
      easing: 'easeOutExpo',
    }).add({
      targets: circle,
      radius: anime.random(32, 58),
      lineWidth: 0,
      alpha: { value: 0, easing: 'linear', duration: anime.random(600, 800) },
      duration: anime.random(1200, 1800),
      easing: 'easeOutExpo',
      offset: 0,
    });
    if (!frame) frame = requestAnimationFrame(render);
  }

  setCanvasSize();
  window.addEventListener('resize', setCanvasSize);
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button === 0) {
      animateParticules(event.clientX, event.clientY);
    }
  }, { capture: true, passive: true });
})();
