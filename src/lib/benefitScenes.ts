import { orange, green, edge, porcelain } from './motionPalette';

const tau = Math.PI * 2;
const ink = '#424b59';
const ease = (n: number) => {
  const t = Math.min(1, Math.max(0, n));
  return t * t * (3 - 2 * t);
};

export function benefitScenes(ctx: CanvasRenderingContext2D) {
  const glass = ctx.createLinearGradient(-40, -55, 36, 55);
  glass.addColorStop(0, '#ffffff');
  glass.addColorStop(0.38, '#f8fafc');
  glass.addColorStop(1, '#dbe4ed');
  const rim = ctx.createLinearGradient(-22, -52, 18, 50);
  rim.addColorStop(0, '#ffffff');
  rim.addColorStop(0.5, '#bac5ce');
  rim.addColorStop(1, '#969fac');

  function stroke(path: Path2D, color: string | CanvasGradient, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(path);
  }
  function panel(path: Path2D, fill: string | CanvasGradient = glass) {
    ctx.fillStyle = fill;
    ctx.fill(path);
    stroke(path, rim);
  }
  function light(x: number, y: number, r: number, color: string) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, color + '45');
    glow.addColorStop(1, color + '00');
    ctx.fillStyle = glow;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function dot(x: number, y: number, r: number, color: string) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function speed(t: number) {
    const value =
      0.9 -
      0.78 * Math.exp(-t * 2.5) * Math.cos(t * 2.6) +
      0.025 * Math.sin(t * 4);
    const start = tau * 0.375,
      sweep = tau * 0.75;
    const dial = new Path2D();
    dial.arc(0, 0, 56, 0, tau);
    panel(dial);
    const arc = new Path2D();
    arc.arc(0, 0, 45, start, start + sweep * value);
    const gradient = ctx.createLinearGradient(-42, 0, 42, 0);
    gradient.addColorStop(0, '#ffcc92');
    gradient.addColorStop(1, orange);
    stroke(arc, gradient, 5);
    for (let i = 0; i <= 40; i++) {
      const a = start + (sweep * i) / 40;
      const r = i % 5 ? 36 : 33;
      const tick = new Path2D();
      tick.moveTo(r * Math.cos(a), r * Math.sin(a));
      tick.lineTo(39 * Math.cos(a), 39 * Math.sin(a));
      stroke(tick, i / 40 <= value ? ink : edge, i % 5 ? 0.65 : 1.6);
    }
    const angle = start + sweep * value;
    light(45 * Math.cos(angle), 45 * Math.sin(angle), 22, orange);
    ctx.rotate(angle);
    stroke(new Path2D('M-7 0H32'), orange, 2.6);
    dot(0, 0, 5, ink);
    dot(0, 0, 2, porcelain);
  }

  function technology(t: number) {
    const layer = new Path2D(
      'M-57 -3L-5 -28Q0 -30 5 -28L57 -3Q63 0 57 3L5 28Q0 30 -5 28L-57 3Q-63 0 -57 -3Z',
    );
    for (let i = 0; i < 3; i++) {
      ctx.save();
      const gap = 27 + 4 * Math.sin(2.4 * t - i * 0.6);
      ctx.translate(0, (1 - i) * gap + 14 * (1 - ease((t - i * 0.13) * 1.5)));
      panel(layer, ['#b7cdda', '#dae7ef', glass][i]);
      const color = i === 1 ? orange : green;
      const pulse = (t * 0.56 + i * 0.3) % 1;
      const x = -52 + 104 * pulse,
        y = 29 - Math.abs(x) * 0.48;
      light(x, y, 16, color);
      dot(x, y, 1.8, color);
      if (i === 2) {
        ctx.scale(1, 0.52);
        ctx.rotate(t * 0.45);
        stroke(new Path2D('M-21 0L0 -21L21 0L0 21Z'), green, 2);
        light(0, 0, 26, green);
        dot(0, 0, 5, green);
      }
      ctx.restore();
    }
  }

  function security(t: number) {
    const shield = new Path2D(
      'M0 -57Q19 -44 48 -39C48 12 43 37 0 59C-43 37 -48 12 -48 -39Q-19 -44 0 -57Z',
    );
    panel(shield);
    ctx.scale(0.84, 0.84);
    stroke(shield, '#7fbfa5', 1.6);
    const scan = -52 + 110 * ease(t / 1.45);
    ctx.save();
    ctx.clip(shield);
    light(0, scan, 58, green);
    stroke(new Path2D('M-50 ' + scan + 'h100'), green, 1.4);
    ctx.restore();
    const check = ease((t - 0.7) / 0.65);
    light(0, 0, 30 + 5 * Math.sin(t * 3), green);
    ctx.setLineDash([0.01 + 68 * check, 80]);
    stroke(new Path2D('M-21 0L-6 15L23 -16'), green, 6);
  }

  const folderBack = new Path2D(
    'M-34 38V1Q-34 -6 -27 -6H-12Q-9 -6 -6 -3L0 3H27Q34 3 34 10V38Q34 45 27 45H-27Q-34 45 -34 38Z',
  );
  const card = new Path2D();
  card.roundRect(-24, -18, 48, 36, 5);
  const brackets = new Path2D('M-8 -6L-15 0L-8 6M8 -6L15 0L8 6');
  const slash = new Path2D('M3 -9L-3 9');
  function codeMark(color: string) {
    stroke(brackets, color, 2.5);
    stroke(slash, orange, 2.5);
  }
  function ownership(t: number) {
    const lift = ease((t - 0.45) / 0.85);
    const travel = ease((t - 1.25) / 1.5);
    const drop = ease((t - 2.75) / 0.85);
    const close = ease((t - 3.6) / 0.6);
    for (const x of [-51, 51]) {
      ctx.save();
      ctx.translate(x, 0);
      panel(folderBack, x < 0 ? '#9caebf' : '#ffb575');
      ctx.restore();
    }
    stroke(new Path2D('M-9 24H9M3 18L9 24L3 30'), orange, 2.4);

    // Draw the file between the back and the flap so it slides into the pocket.
    ctx.save();
    ctx.translate(
      -51 + 102 * travel,
      7 - 34 * lift - 17 * Math.sin(Math.PI * travel) + 51 * drop,
    );
    ctx.rotate(-0.1 * Math.sin(2 * Math.PI * travel));
    panel(card, porcelain);
    codeMark(ink);
    ctx.restore();

    for (const x of [-51, 51]) {
      const shut = x < 0 ? lift : close;
      const top = 18 - 14 * shut;
      const half = 37 - 3 * shut;
      ctx.save();
      ctx.translate(x, 0);
      const flap = new Path2D();
      flap.moveTo(-half + 6, top);
      flap.lineTo(half - 6, top);
      flap.quadraticCurveTo(half, top, half, top + 6);
      flap.lineTo(34, 38);
      flap.quadraticCurveTo(34, 45, 27, 45);
      flap.lineTo(-27, 45);
      flap.quadraticCurveTo(-34, 45, -34, 38);
      flap.lineTo(-half, top + 6);
      flap.quadraticCurveTo(-half, top, -half + 6, top);
      flap.closePath();
      panel(flap);
      if (x > 0 && close > 0) {
        ctx.globalAlpha *= close;
        ctx.translate(0, 25);
        ctx.scale(0.75, 0.75);
        codeMark(ink);
      }
      ctx.restore();
    }
  }

  return [speed, technology, security, ownership];
}
