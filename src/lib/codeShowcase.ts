import { devices, phoneAngle, browserAngle } from './devices';
import { drawGlobe } from './globe';

const glyphs = '0101<>/{}[];=+()*$#%&ABCDEF';
const hold = 6000;
const transition = 1200;
const duration = hold + transition;
const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};

export function animateCode(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width, height } = canvas;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lens = { x: 0, y: 0, power: 0, target: 0 };
  // Cache the characters. The object itself supplies the alpha mask.
  const texture = document.createElement('canvas');
  texture.width = width;
  texture.height = height;
  const ink = texture.getContext('2d');
  if (!ink) return;
  const column = 14;
  ink.font = '500 18px monospace';
  for (let x = 2; x < width; x += column) {
    const offset = Math.random() * 12;
    for (let y = 16; y < height; y += 21) {
      const trail = (offset + y / 21) % 12;
      ink.fillStyle = trail < 1 ? '#d1ffed' : '#77f5c4';
      ink.globalAlpha = 0.35 + 0.64 * Math.exp(-trail / 4);
      ink.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], x, y);
    }
  }
  const pattern = ink.createPattern(texture, 'repeat');
  if (!pattern) return;

  const { phone, website } = devices(ctx);
  // A globe is the limiting case of a rounded rectangle.
  const scenes = [
    {
      draw: (t: number) => drawGlobe(ctx, t),
      w: 74,
      h: 74,
      radius: 37,
      angle: () => 0,
      rim: 0,
    },
    { draw: phone, w: 42, h: 80, radius: 9, angle: phoneAngle, rim: 0 },
    { draw: website, w: 92, h: 64, radius: 5, angle: browserAngle, rim: 1 },
  ];
  const render = (time: number) => {
    const index = Math.floor(time / duration) % scenes.length;
    const from = scenes[index];
    const to = scenes[(index + 1) % scenes.length];
    const phase = time % duration;
    const p = Math.max(0, (phase - hold) / transition);
    const outgoing = (phase + transition) / 1000;
    const incoming = (p * transition) / 1000;
    // Fade to code, reshape a single solid mask, then reveal the next scene.
    const fade = 0.2;
    const code = ease(Math.min(p, 1 - p) / fade);
    const morph = ease((p - fade) / (1 - 2 * fade));
    const mix = (a: number, b: number) => a + (b - a) * morph;
    const w = mix(from.w, to.w);
    const angle = mix(from.angle(outgoing), to.angle(incoming));
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.scale(width / 112, height / 92);
    ctx.lineJoin = ctx.lineCap = 'round';
    if (p <= fade) from.draw(outgoing);
    else if (p >= 1 - fade) to.draw(incoming);
    else {
      const h = mix(from.h, to.h);
      const radius = mix(from.radius, to.radius);
      const rim = mix(from.rim, to.rim);
      ctx.translate(56, 46);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, radius);
      if (rim) ctx.roundRect(-w / 2 - rim, -h / 2 + 2 * rim, w, h, radius);
      ctx.fillStyle = '#122024';
      ctx.fill();
    }
    ctx.restore();
    if (!p && !lens.power) return;
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    if (code > 0) {
      ctx.save();
      ctx.globalAlpha = code;
      ctx.fillStyle = '#122024';
      ctx.fillRect(0, 0, width, height);
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle);
      // Slide whole columns toward or away from the center without stretching glyphs.
      const spacing = column + (w - 74) / 20;
      for (let x = 0; x < width; x += column) {
        const offset = (x + column / 2 - width / 2) / column;
        ctx.drawImage(
          texture,
          x,
          0,
          column,
          height,
          offset * spacing - column / 2,
          -height / 2,
          column,
          height,
        );
      }
      ctx.restore();
    }
    if (lens.power && code < 1) {
      const r = 70;
      ctx.globalAlpha = lens.power * (1 - code);
      const mask = ctx.createRadialGradient(
        lens.x,
        lens.y,
        r * 0.55,
        lens.x,
        lens.y,
        r,
      );
      mask.addColorStop(0, '#122024');
      mask.addColorStop(1, '#12202400');
      ctx.fillStyle = mask;
      ctx.fillRect(lens.x - r, lens.y - r, 2 * r, 2 * r);
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, r * 0.67, 0, Math.PI * 2);
      ctx.clip();
      pattern.setTransform(new DOMMatrix().translate(0, (time / 34) % height));
      ctx.fillStyle = pattern;
      ctx.fillRect(lens.x - r, lens.y - r, 2 * r, 2 * r);
    }
    ctx.restore();
  };

  let visible = false,
    frame = 0,
    last = 0,
    time = 0;
  function tick(now: number) {
    const delta = last ? now - last : 0;
    last = now;
    time += delta;
    lens.power += (lens.target - lens.power) * (1 - Math.exp(-delta / 75));
    if (lens.power < 0.005) lens.power = 0;
    render(time);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    lens.power = lens.target = 0;
    if (reduced.matches) render(0);
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reduced.matches) return;
    const box = canvas.getBoundingClientRect();
    lens.x = ((event.clientX - box.left) / box.width) * width;
    lens.y = ((event.clientY - box.top) / box.height) * height;
    lens.target = 1;
  });
  canvas.addEventListener('pointerleave', () => (lens.target = 0));
  render(0);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(canvas);
}
