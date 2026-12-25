/** Seasonal snowfall: drifting flakes plus snow that settles on real page edges. */

const STEP = 2; // px between samples of a snow bank
const PAD = 10; // room above the deepest snow for its soft shadow
const MAX_POWDER = 180;
const REACH = 110; // px around the pointer where flakes feel its wind
const STORAGE_KEY = 'cuy-snow';

/** Edges that collect snow, with the deepest the snow can get (px). */
const LEDGES: { selector: string; depth: number; flat?: boolean }[] = [
  { selector: '.header-cta', depth: 6 },
  { selector: '.hero .button-primary', depth: 8 },
  {
    selector: '.category .art, .plans > article, .offer, .help > div',
    depth: 14,
  },
  { selector: '.case-visual, .blog-cover, .about-visual', depth: 15 },
  { selector: '.launch, .closing, .values .stage', depth: 18 },
  { selector: '.benefits, .studio, .contact-section', depth: 17, flat: true },
  { selector: 'body > footer', depth: 15, flat: true },
];

interface Ledge {
  el: HTMLElement;
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  depth: number;
  flat: boolean;
  seed: number;
  /** Page coordinates of the edge. */
  x: number;
  y: number;
  width: number;
  radius: number;
  /** How full each sample is, from 0 to 1. */
  fill: Float32Array;
  dirty: boolean;
}

interface Flake {
  x: number;
  y: number;
  /** 0 is far away, 1 is close. */
  near: number;
  size: number;
  speed: number;
  phase: number;
  spin: number;
  crystal: boolean;
  lands: boolean;
  /** Out-of-focus flake right in front of the visitor. */
  blurred: boolean;
  /** Push received from the pointer (px/s). */
  vx: number;
  vy: number;
}

/** Loose snow thrown up by the visitor. */
interface Powder {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  /** Seconds left before it fades out. */
  life: number;
}

/** Christmas week, December 20 to 26, every year in the visitor's time zone. */
export function isSnowSeason(date = new Date()) {
  const day = date.getDate();
  return date.getMonth() === 11 && day >= 20 && day <= 26;
}

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** Snow depth, underside and base curve of a ledge at x. */
function profile(ledge: Ledge, x: number) {
  const { width, radius: r, seed, depth, flat } = ledge;
  const edge = Math.max(0, Math.min(x, width - x));
  const base = edge < r ? r - Math.sqrt(r * r - (r - edge) ** 2) : 0;
  const fullBleed = flat && width >= document.documentElement.clientWidth - 1;
  // A quarter circle gives rounded shoulders; long drifts fade out instead.
  const t = Math.min(1, edge / (r + depth));
  const taper = fullBleed
    ? 1
    : flat
      ? smooth(edge / 90)
      : Math.sqrt(1 - (1 - t) ** 2);
  const waves =
    0.7 + 0.18 * Math.sin(x / 47 + seed) + 0.12 * Math.sin(x / 19 + seed * 2.3);
  const lip = flat ? 0 : 2.5 + 2 * Math.sin(x / 11 + seed * 1.7);
  return { base, height: depth * waves * taper, lip: lip * taper };
}

function drawLedge(ledge: Ledge) {
  const { canvas, width, radius, depth, fill } = ledge;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const top = depth + PAD;
  const height = top + radius + 8;
  const w = Math.round(width * ratio);
  const h = Math.round(height * ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const upper: [number, number][] = [];
  const lower: [number, number][] = [];
  fill.forEach((amount, i) => {
    const x = Math.min(i * STEP, width);
    const p = profile(ledge, x);
    upper.push([x, top + p.base - p.height * amount]);
    lower.push([x, top + p.base + p.lip * amount]);
  });
  const crest = new Path2D();
  upper.forEach(([x, y], i) => (i ? crest.lineTo(x, y) : crest.moveTo(x, y)));
  const bank = new Path2D(crest);
  lower.reverse().forEach(([x, y]) => bank.lineTo(x, y));
  bank.closePath();

  // White snow on a near-white page needs a cool halo and underside to show.
  const shade = ctx.createLinearGradient(0, PAD, 0, top + 5);
  shade.addColorStop(0, '#ffffff');
  shade.addColorStop(0.4, '#f3f7fb');
  shade.addColorStop(1, '#c3d5e4');
  ctx.save();
  ctx.shadowColor = '#7f9fbab3';
  ctx.shadowBlur = 6 * ratio;
  ctx.fillStyle = shade;
  ctx.fill(bank);
  ctx.restore();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.stroke(crest);
  ledge.dirty = false;
}

/** Pre-rendered flakes: a soft dot or a six-armed crystal. */
function sprite(crystal: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 48;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(24, 24);
  if (!crystal) {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 24);
    glow.addColorStop(0, '#a6c0d5');
    glow.addColorStop(0.5, '#b3cadc');
    glow.addColorStop(1, '#b3cadc00');
    ctx.fillStyle = glow;
    ctx.fillRect(-24, -24, 48, 48);
    return canvas;
  }
  ctx.strokeStyle = '#93b0c8';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 6; arm++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -21);
    ctx.moveTo(-6, -18);
    ctx.lineTo(0, -12);
    ctx.lineTo(6, -18);
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
  return canvas;
}

export function startSnow(sky: HTMLCanvasElement, button: HTMLButtonElement) {
  const context = sky.getContext('2d');
  if (!context || !isSnowSeason()) return;
  const ctx = context;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dot = sprite(false);
  const crystal = sprite(true);
  let on = true;
  try {
    on = localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    // Storage can be blocked; the toggle still works for this page.
  }
  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];
  let powder: Powder[] = [];
  let pointer: { x: number; y: number; time: number } | undefined;
  let frame = 0;
  let last = 0;
  let sinceGrowth = 0;
  let gust = { start: 0, length: 0, strength: 0 };
  let scroll = scrollY;

  const ledges: Ledge[] = LEDGES.flatMap(({ selector, depth, flat = false }) =>
    [...document.querySelectorAll<HTMLElement>(selector)].map((el) => {
      // Clipped panels would cut the snow off, so their parent holds it.
      const clipped = getComputedStyle(el).overflowY !== 'visible';
      const host = clipped && el.parentElement ? el.parentElement : el;
      if (getComputedStyle(host).position === 'static')
        host.style.position = 'relative';
      const canvas = document.createElement('canvas');
      canvas.className = 'snow-bank';
      canvas.setAttribute('aria-hidden', 'true');
      host.append(canvas);
      return {
        el,
        host,
        canvas,
        depth,
        flat,
        seed: Math.random() * 20,
        x: 0,
        y: 0,
        width: 0,
        radius: 0,
        fill: new Float32Array(),
        dirty: true,
      };
    }),
  );

  function newFlake(anywhere: boolean, blurred = false): Flake {
    if (blurred)
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -30,
        near: 1.5,
        size: 24 + Math.random() * 22,
        speed: 85 + Math.random() * 45,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        crystal: false,
        lands: false,
        blurred,
        vx: 0,
        vy: 0,
      };
    const near = Math.random() ** 1.6;
    const isCrystal = near > 0.55 && Math.random() < 0.45;
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -20,
      near,
      size: isCrystal ? 11 + near * 9 : 4 + near * 7,
      speed: 22 + near * 42,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.8,
      crystal: isCrystal,
      lands: Math.random() < 0.6,
      blurred: false,
      vx: 0,
      vy: 0,
    };
  }

  function measure() {
    for (const ledge of ledges) {
      const box = ledge.el.getBoundingClientRect();
      const host = ledge.host.getBoundingClientRect();
      const style = getComputedStyle(ledge.el);
      const w = Math.round(box.width);
      const radius = Math.min(
        parseFloat(style.borderTopLeftRadius) || 0,
        w / 2,
        box.height / 2,
      );
      ledge.x = box.left + scrollX;
      ledge.y = box.top + scrollY;
      // Absolute children are placed from inside the host's border.
      const left = box.left - host.left - ledge.host.clientLeft;
      const top = box.top - host.top - ledge.host.clientTop;
      ledge.canvas.style.left = `${left}px`;
      ledge.canvas.style.top = `${top - ledge.depth - PAD}px`;
      if (w !== ledge.width || radius !== ledge.radius) {
        const old = ledge.fill;
        const average = old.length
          ? old.reduce((sum, n) => sum + n, 0) / old.length
          : 0.35;
        ledge.width = w;
        ledge.radius = radius;
        ledge.fill = new Float32Array(w ? Math.ceil(w / STEP) + 1 : 0).fill(
          reduced.matches ? 1 : average,
        );
        ledge.dirty = true;
      }
      if (ledge.dirty && w) drawLedge(ledge);
    }
  }

  function resizeSky() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = sky.clientWidth;
    height = sky.clientHeight;
    sky.width = Math.round(width * ratio);
    sky.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(110, (width * height) / 10000));
    const blurred = Math.max(2, Math.round(width / 240));
    flakes = Array.from({ length: count + blurred }, (_, i) => {
      const flake = flakes[i];
      return flake?.blurred === i < blurred
        ? flake
        : newFlake(true, i < blurred);
    });
  }

  const inView = (ledge: Ledge) =>
    ledge.width > 0 &&
    ledge.y > scrollY - 40 &&
    ledge.y < scrollY + height + 40;

  /** Snow already on screen slowly deepens, even between landings. */
  function grow(seconds: number) {
    for (const ledge of ledges) {
      if (!inView(ledge)) continue;
      const { fill } = ledge;
      for (let i = 0; i < fill.length; i++) {
        if (fill[i] >= 1) continue;
        fill[i] = Math.min(1, fill[i] + seconds / 70);
        ledge.dirty = true;
      }
      if (ledge.dirty) drawLedge(ledge);
    }
  }

  function settle(flake: Flake, before: number, visible: Ledge[]) {
    for (const ledge of visible) {
      const x = flake.x + scrollX - ledge.x;
      if (x < 0 || x > ledge.width) continue;
      const middle = Math.round(x / STEP);
      const p = profile(ledge, x);
      const surface =
        ledge.y - scrollY + p.base - p.height * (ledge.fill[middle] ?? 0);
      if (before > surface || flake.y < surface) continue;
      for (let i = middle - 12; i <= middle + 12; i++) {
        if (i < 0 || i >= ledge.fill.length) continue;
        const bump = 0.16 * Math.exp(-((i - middle) ** 2) / 40);
        ledge.fill[i] = Math.min(1, ledge.fill[i] + bump);
      }
      ledge.dirty = true;
      return true;
    }
    return false;
  }

  function throwPowder(x: number, y: number, vx: number, vy: number) {
    if (powder.length >= MAX_POWDER) return;
    powder.push({
      x,
      y,
      vx: vx + (Math.random() - 0.5) * 90,
      vy: vy - Math.random() * 90,
      size: 3 + Math.random() * 6,
      life: 0.6 + Math.random() * 0.7,
    });
  }

  /** Knocks snow off every bank within reach of a point; returns those hit. */
  function brush(x: number, y: number, radius: number, vx: number) {
    return ledges.filter(inView).filter((ledge) => {
      const local = x + scrollX - ledge.x;
      if (local < -radius || local > ledge.width + radius) return false;
      const p = profile(ledge, Math.min(ledge.width, Math.max(0, local)));
      const edge = ledge.y - scrollY + p.base;
      if (y < edge - ledge.depth - 6 || y > edge + 10) return false;
      let removed = 0;
      const middle = Math.round(local / STEP);
      const reach = Math.ceil(radius / STEP);
      for (let i = middle - reach; i <= middle + reach; i++) {
        if (i < 0 || i >= ledge.fill.length) continue;
        const kept = smooth(Math.abs(i - middle) / reach);
        const next = Math.min(ledge.fill[i], Math.max(0.04, kept));
        removed += ledge.fill[i] - next;
        ledge.fill[i] = next;
      }
      if (removed < 0.3) return false;
      const amount = Math.min(14, Math.ceil(removed * 1.5));
      for (let i = 0; i < amount; i++)
        throwPowder(
          x + (Math.random() - 0.5) * radius * 1.5,
          edge - Math.random() * ledge.depth,
          vx * 0.25,
          -30,
        );
      ledge.dirty = true;
      return true;
    });
  }

  const active = () => on && !reduced.matches;

  /** Moving the pointer stirs the air and sweeps snow off the edges. */
  function stir(event: PointerEvent) {
    const { clientX: x, clientY: y, timeStamp: time } = event;
    const from = pointer;
    pointer = { x, y, time };
    if (!active() || !from || time - from.time > 120) return;
    const seconds = Math.max(0.008, (time - from.time) / 1000);
    const limit = (speed: number) => Math.max(-900, Math.min(900, speed));
    const vx = limit((x - from.x) / seconds);
    const vy = limit((y - from.y) / seconds);
    for (const flake of flakes) {
      const distance = Math.hypot(flake.x - x, flake.y - y);
      if (distance > REACH) continue;
      const force = (1 - distance / REACH) * (0.1 + flake.near * 0.2);
      flake.vx += vx * force;
      flake.vy += vy * force;
    }
    // Quick sweeps skip pixels, so check the whole path.
    const steps = Math.min(
      40,
      Math.ceil(Math.hypot(x - from.x, y - from.y) / 8),
    );
    const hit = new Set<Ledge>();
    for (let i = 1; i <= steps; i++) {
      const at = i / steps;
      brush(
        from.x + (x - from.x) * at,
        from.y + (y - from.y) * at,
        22,
        vx,
      ).forEach((ledge) => hit.add(ledge));
    }
    hit.forEach(drawLedge);
  }

  /** A click or tap bursts like a snowball and shakes the bank under it. */
  function burst(event: MouseEvent) {
    // Keyboard activation has no position; the toggle is not a target.
    if (!active() || !event.detail || button.contains(event.target as Node))
      return;
    const { clientX: x, clientY: y } = event;
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2;
      const speed = 60 + Math.random() * 130;
      throwPowder(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed);
    }
    for (const flake of flakes) {
      const dx = flake.x - x;
      const dy = flake.y - y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance > REACH * 1.5) continue;
      const force = 260 * (1 - distance / (REACH * 1.5));
      flake.vx += (dx / distance) * force;
      flake.vy += (dy / distance) * force;
    }
    brush(x, y, 70, 0).forEach(drawLedge);
  }

  function drawPowder(seconds: number) {
    powder = powder.filter((grain) => (grain.life -= seconds) > 0);
    for (const grain of powder) {
      grain.vy += 320 * seconds;
      grain.vx *= Math.exp(-1.5 * seconds);
      grain.x += grain.vx * seconds;
      grain.y += grain.vy * seconds;
      ctx.globalAlpha = Math.min(1, grain.life * 2);
      ctx.drawImage(
        dot,
        grain.x - grain.size / 2,
        grain.y - grain.size / 2,
        grain.size,
        grain.size,
      );
    }
    ctx.globalAlpha = 1;
  }

  /** Every so often a gust builds up, leans the whole snowfall and fades. */
  function gustAt(now: number) {
    if (now > gust.start + gust.length)
      gust = {
        start: now + 5000 + Math.random() * 11000,
        length: 3500 + Math.random() * 2500,
        strength: (Math.random() < 0.5 ? -1 : 1) * (70 + Math.random() * 80),
      };
    const progress = (now - gust.start) / gust.length;
    const force =
      progress > 0 ? gust.strength * Math.sin(Math.PI * progress) ** 2 : 0;
    const root = document.documentElement;
    root.classList.toggle('gusty', progress > 0);
    root.style.setProperty('--gust', gust.strength < 0 ? '1' : '-1');
    return force;
  }

  /** Strong wind lifts a little powder off the banks. */
  function blowPowder(force: number, seconds: number, visible: Ledge[]) {
    if (Math.abs(force) < 50) return;
    for (const ledge of visible) {
      if (Math.random() > (ledge.width / 260) * seconds) continue;
      const x = Math.random() * ledge.width;
      const p = profile(ledge, x);
      const amount = ledge.fill[Math.round(x / STEP)] ?? 0;
      if (amount < 0.3) continue;
      throwPowder(
        ledge.x - scrollX + x,
        ledge.y - scrollY + p.base - p.height * amount,
        force * 1.4,
        -20,
      );
    }
  }

  function tick(now: number) {
    const seconds = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    // Nearby flakes follow the page more closely, which gives scrolling depth.
    const scrolled = scrollY - scroll;
    scroll = scrollY;
    const force = gustAt(now);
    const wind = 9 * Math.sin(now / 7000) + force;
    const visible = ledges.filter(inView);
    blowPowder(force, seconds, visible);
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((flake, i) => {
      flake.y -= scrolled * (0.25 + flake.near * 0.6);
      if (flake.y < -30) flake.y += height + 50;
      const before = flake.y;
      flake.y += (flake.speed + flake.vy) * seconds;
      flake.x +=
        (wind + Math.sin(now / (1100 + flake.phase * 160) + flake.phase) * 14) *
        (0.4 + flake.near) *
        seconds;
      flake.x += flake.vx * seconds;
      const drag = Math.exp(-2.2 * seconds);
      flake.vx *= drag;
      flake.vy *= drag;
      if (flake.x < -30) flake.x = width + 30;
      else if (flake.x > width + 30) flake.x = -30;
      if (
        flake.y > height + 30 ||
        (flake.lands && settle(flake, before, visible))
      ) {
        flakes[i] = newFlake(false, flake.blurred);
        return;
      }
      ctx.save();
      ctx.globalAlpha = flake.blurred ? 0.28 : 0.4 + flake.near * 0.5;
      ctx.translate(flake.x, flake.y);
      if (flake.crystal) ctx.rotate(flake.phase + (now / 1000) * flake.spin);
      ctx.drawImage(
        flake.crystal ? crystal : dot,
        -flake.size / 2,
        -flake.size / 2,
        flake.size,
        flake.size,
      );
      ctx.restore();
    });
    drawPowder(seconds);
    sinceGrowth += seconds;
    if (sinceGrowth > 0.15) {
      grow(sinceGrowth);
      sinceGrowth = 0;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    powder = [];
    scroll = scrollY;
    document.documentElement.classList.toggle('snowing', on);
    document.documentElement.classList.remove('gusty');
    button.setAttribute('aria-pressed', String(on));
    if (!on || reduced.matches) ctx.clearRect(0, 0, width, height);
    else if (!document.hidden) frame = requestAnimationFrame(tick);
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    on = !on;
    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      // See above.
    }
    sync();
  });
  addEventListener('pointermove', stir, { passive: true });
  addEventListener('click', burst);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(resizeSky).observe(sky);
  // Accordions and late-loading content move the edges below them.
  new ResizeObserver(measure).observe(document.body);
  addEventListener('resize', measure);
  // The hero slides in on load, so its edges are only final afterwards.
  document.querySelector('.hero')?.addEventListener('animationend', measure);
  resizeSky();
  measure();
  sync();
}
