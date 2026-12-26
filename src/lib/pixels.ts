import { orange, blue, green } from './motionPalette';
import { devices } from './devices';
import { drawGlobe } from './globe';
const width = 112,
  height = 92;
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
  const samples = drawings(sample);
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
  const colors = ['#ffffff', orange, blue, green];
  // The pointer breaks the artwork back into the particles it is made of.
  const lens = { x: 0, y: 0, power: 0, target: 0 };
  function scatter(step: number, seconds: number) {
    lens.power += (lens.target - lens.power) * 0.14;
    if (lens.power < 0.02 || !ctx || !sample) return;
    const reach = 17 * lens.power;
    sample.clearRect(0, 0, width, height);
    sample.save();
    sample.lineJoin = sample.lineCap = 'round';
    samples[step](seconds);
    sample.restore();
    const { data } = sample.getImageData(0, 0, width, height);
    const x0 = lens.x * 10,
      y0 = lens.y * 10;
    // The particle clouds leave their fading opacity on the context.
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const hole = ctx.createRadialGradient(x0, y0, 0, x0, y0, reach * 10);
    hole.addColorStop(0.7, '#000');
    hole.addColorStop(1, '#0000');
    ctx.fillStyle = hole;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const dx = x + 0.5 - lens.x,
          dy = y + 0.5 - lens.y;
        const distance = Math.hypot(dx, dy);
        const i = (y * width + x) * 4;
        if (distance > reach || data[i + 3] < 120) continue;
        const force = (1 - distance / reach) ** 2 * 1.5;
        const size = 9 * (1 - 0.55 * (1 - distance / reach));
        ctx.fillStyle = `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`;
        ctx.fillRect(
          (x + dx * force) * 10 + 5 - size / 2,
          (y + dy * force) * 10 + 5 - size / 2,
          size,
          size,
        );
      }
  }
  const render = (time: number) => {
    const step = Math.floor(time / duration) % scenes.length;
    const phase = time % duration;
    const untilExit = duration - phase;
    const entering = phase < 1000;
    const scene = scenes[step];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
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
    if (detail === 1) {
      scatter(step, Math.max(0, phase - 850) / 1000);
      return;
    }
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
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    canvas.addEventListener('pointermove', (event) => {
      const box = canvas.getBoundingClientRect();
      lens.x = ((event.clientX - box.left) / box.width) * width;
      lens.y = ((event.clientY - box.top) / box.height) * height;
      lens.target = 1;
    });
    canvas.addEventListener('pointerleave', () => (lens.target = 0));
  }
  render(time);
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
