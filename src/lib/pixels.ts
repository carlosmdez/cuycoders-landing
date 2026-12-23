import { devices } from './devices';
import { drawGlobe } from './globe';
const width = 112,
  height = 92;
const black = '#282326',
  gray = '#6b6266',
  orange = '#f2954b',
  apricot = '#fbc79b';
type Pixel = { x: number; y: number; color: string };
function drawings(ctx: CanvasRenderingContext2D) {
  const { phone, website } = devices(ctx);
  return [(seconds = 0) => drawGlobe(ctx, seconds), phone, website];
}

// Sample a small copy only for particle destinations.
function makeScenes(ctx: CanvasRenderingContext2D) {
  return drawings(ctx).map((draw) => {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    draw();
    ctx.restore();
    const pixels: Pixel[] = [];
    const { data } = ctx.getImageData(0, 0, width, height);
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 120) continue;
      pixels.push({
        x: (i / 4) % width,
        y: Math.floor(i / 4 / width),
        color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
      });
    }
    // Shuffle destinations so the silhouette dissolves in all directions.
    for (let i = pixels.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pixels[i], pixels[j]] = [pixels[j], pixels[i]];
    }
    return pixels;
  });
}
const ease = (n: number) => {
  const t = Math.max(0, Math.min(1, n));
  return t * t * (3 - 2 * t);
};
export function animatePixels(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!,
    button = root.querySelector('button')!;
  const ctx = canvas.getContext('2d');
  const source = document.createElement('canvas');
  source.width = width;
  source.height = height;
  const sample = source.getContext('2d', { willReadFrequently: true });
  if (!ctx || !sample) return;
  const scenes = makeScenes(sample);
  const artwork = drawings(ctx);
  const cloud = Array.from(
    { length: Math.max(...scenes.map((s) => s.length)) },
    () => {
      const a = Math.random() * Math.PI * 2,
        r = Math.sqrt(Math.random());
      return {
        x: 56 + Math.cos(a) * r * 54,
        y: 46 + Math.sin(a) * r * 43,
        delay: Math.random() * 0.35,
        scale: Math.random() * 0.52 + 0.12,
      };
    },
  );
  const duration = 5600;
  const shared = Math.min(...scenes.map((scene) => scene.length));
  const colors = [black, orange, gray, apricot];
  const render = (time: number) => {
    const step = Math.floor(time / duration) % scenes.length;
    const phase = time % duration;
    const untilExit = duration - phase;
    const entering = phase < 1000;
    const scene = scenes[step];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // A few loose squares frame the assembled shape.
    for (let i = 0; i < 90; i++) {
      const { x, y, scale } = cloud[i];
      if (Math.hypot((x - 56) / 54, (y - 46) / 43) < 0.79) continue;
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = colors[i % 4];
      ctx.fillRect(x * 10, y * 10, scale * 14, scale * 14);
    }
    // As particles settle, reveal the original paths at full canvas resolution.
    const progress = Math.min(phase, untilExit) / 1000;
    const detail = ease((progress - 0.72) / 0.28);
    if (detail > 0) {
      ctx.save();
      ctx.globalAlpha = detail;
      ctx.scale(canvas.width / width, canvas.height / height);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      artwork[step](Math.max(0, phase - 850) / 1000);
      ctx.restore();
    }
    if (detail === 1) return;
    for (let i = 0; i < scene.length; i++) {
      const p = scene[i],
        c = cloud[i];
      const delay = c.delay;
      const spread =
        1 - ease(((entering ? phase : untilExit) / 1000 - delay) / (1 - delay));
      const bend = spread * (1 - spread) * (entering ? 1 : -1);
      const x = p.x + (c.x - p.x) * spread + (c.y - 46) * bend;
      const y = p.y + (c.y - p.y) * spread - (c.x - 56) * bend * 0.65;
      const size = 10 * (1 - spread * (1 - c.scale));
      // Equalize the clouds at the seam even when the shapes differ in area.
      ctx.globalAlpha =
        (1 - detail) * (i < shared ? 1 : 1 - ease((spread - 0.6) / 0.4));
      ctx.fillStyle = spread > 0.93 ? colors[i % 4] : p.color;
      ctx.fillRect(
        Math.round(x * 10 + 5 - size / 2),
        Math.round(y * 10 + 5 - size / 2),
        size,
        size,
      );
    }
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches,
    visible = false,
    frame = 0,
    last = 0,
    time = paused ? 1400 : 180;
  function tick(now: number) {
    if (last) time += Math.min(64, now - last);
    last = now;
    render(time);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    button.classList.toggle('paused', paused);
    button.setAttribute(
      'aria-label',
      (paused ? button.dataset.play : button.dataset.pause)!,
    );
    if (visible && !paused && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  render(time);
  canvas.hidden = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    if (paused) {
      time = 1400;
      render(time);
    }
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
  sync();
}
