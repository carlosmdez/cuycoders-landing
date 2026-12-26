import {
  orange,
  green,
  blue,
  red,
  graphite,
  steel,
  edge,
  porcelain,
} from './motionPalette';

const pi = Math.PI;
const turn = 2 * pi;

function ease(t: number, start: number, end: number) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// Each scene uses the same 200 × 160 space, centered at the origin.
// All motion is driven by playback so pausing also freezes the details.
export function benefitScenes(ctx: CanvasRenderingContext2D) {
  const paper = ctx.createLinearGradient(-35, -50, 32, 60);
  paper.addColorStop(0, porcelain);
  paper.addColorStop(0.6, '#fafbfc');
  paper.addColorStop(1, '#e8eaee');

  const brass = ctx.createLinearGradient(-40, -20, 40, 60);
  brass.addColorStop(0, '#fbd784');
  brass.addColorStop(0.5, '#f3bd4f');
  brass.addColorStop(1, '#d99a2b');

  function fill(color: string | CanvasGradient, outline?: string) {
    ctx.fillStyle = color;
    ctx.fill();
    if (outline) stroke(outline, 1.1);
  }
  function stroke(color: string, width: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: string | CanvasGradient,
    outline?: string,
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    fill(color, outline);
  }
  function disc(
    x: number,
    y: number,
    r: number,
    color: string | CanvasGradient,
    outline?: string,
  ) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, turn);
    fill(color, outline);
  }
  function path(d: string, color: string, width: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(new Path2D(d));
  }

  function speed(t: number) {
    const start = pi * 0.8;
    const sweep = pi * 1.4;
    // Settle near the fast end, with a small rebound after acceleration.
    const value =
      0.72 -
      0.51 * ease(t, 0, 0.75) +
      0.69 * ease(t, 0.75, 2.2) -
      0.12 * ease(t, 2.2, 2.7) +
      0.07 * Math.sin(t * 3) * ease(t, 2.7, 3.4);
    disc(-1, 3, 60, '#7b818b');
    disc(0, 0, 60, paper, edge);
    for (const [fraction, color] of [
      [1, '#e1e4e8'],
      [value, green],
    ] as const) {
      ctx.beginPath();
      ctx.arc(0, 0, 49, start, start + sweep * fraction);
      stroke(color, 7);
    }
    for (let i = 0; i <= 16; i++) {
      const a = start + (sweep * i) / 16;
      const r = i % 4 === 0 ? 33 : 37;
      const x = Math.cos(a),
        y = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(x * r, y * r);
      ctx.lineTo(x * 40, y * 40);
      stroke(i / 16 <= value ? graphite : edge, i % 4 === 0 ? 2.2 : 1.5);
    }
    ctx.rotate(start + sweep * value);
    ctx.beginPath();
    ctx.moveTo(-7, -3.4);
    ctx.lineTo(42, -0.8);
    ctx.lineTo(42, 0.8);
    ctx.lineTo(-7, 3.4);
    ctx.closePath();
    fill(red);
    disc(0, 0, 8, graphite);
    disc(0, 0, 3.3, porcelain);
  }

  function technology(t: number) {
    ctx.rotate(-0.085 + 0.035 * Math.sin(t * 1.6));
    // Light travels along the pins, then the center of the chip pulses.
    for (let side = 0; side < 4; side++) {
      ctx.rotate(pi / 2);
      for (let i = -2; i <= 2; i++) {
        const x = i * 15;
        const phase = (t * 0.65 + side * 0.25 + i * 0.07 + 1) % 1;
        box(x - 2.4, -58, 4.8, 16, 2, '#d9a441');
        disc(x, -56 + 12 * phase, 2.4, '#ffe9a8');
      }
    }
    box(-46, -42, 90, 90, 16, '#17181b');
    box(-45, -45, 90, 90, 16, '#3a3c43', '#62656e');
    box(-34, -34, 68, 68, 11, graphite, '#55575f');
    const scale = 0.88 + 0.12 * Math.sin(t * 3);
    ctx.scale(scale, scale);
    ctx.rotate((pi / 2) * ease(t, 1.2, 3));
    ctx.beginPath();
    ctx.moveTo(0, -28);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(3, -3, 28, 0);
      ctx.rotate(pi / 2);
    }
    fill(orange);
  }

  function security(t: number) {
    const open = ease(t, 0.3, 1.3) - ease(t, 2.2, 2.8);
    ctx.rotate(0.07 * (1 - open));
    ctx.translate(0, open * 7);
    ctx.save();
    ctx.translate(0, -open * 19);
    ctx.beginPath();
    ctx.moveTo(-26, 16);
    ctx.lineTo(-26, -28);
    ctx.arc(0, -28, 26, pi, turn);
    ctx.lineTo(26, -3);
    stroke(steel, 11);
    ctx.restore();
    box(-49, -10, 96, 70, 15, '#a86f18');
    box(-48, -13, 96, 70, 15, brass, '#c4892a');
    const confirmed = ease(t, 2.8, 3.1);
    ctx.globalAlpha = 1 - confirmed;
    disc(0, 17, 9, '#5a3a0c');
    box(-4, 18, 8, 20, 4, '#5a3a0c');
    ctx.globalAlpha = confirmed;
    disc(0, 22, 20, green);
    ctx.setLineDash([32 * ease(t, 3.1, 3.8), 40]);
    path('M-10 22l7 7 14-15', porcelain, 3.6);
  }

  function ownership(t: number) {
    // The sheet slides behind the front pocket before the flap folds down.
    const packed = ease(t, 1.1, 2.9);
    const closed = ease(t, 3.1, 3.8);
    ctx.translate(0, 8 - 8 * packed);
    ctx.rotate(-0.055 * (1 - closed));
    const top = -14 - 10 * packed;
    box(-21, top - 21, 42, 30, 8, '#a86f18');
    // Cut the opening of the handle.
    ctx.globalCompositeOperation = 'destination-out';
    box(-14, top - 14, 28, 22, 3, porcelain);
    ctx.globalCompositeOperation = 'source-over';
    box(-61, top, 122, 70, 12, '#c4892a');

    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -80, 120, 119);
    ctx.clip();
    ctx.translate(0, -33 + 70 * packed);
    box(-43, -30, 86, 61, 7, paper, edge);
    path('M-17 -9l-10 9 10 9M17 -9l10 9-10 9M5 -14l-10 28', blue, 4);
    ctx.restore();

    box(-62, 3, 124, 49, 11, '#a86f18');
    box(-62, 0, 124, 49, 11, brass);
    if (closed > 0) {
      ctx.save();
      ctx.translate(0, top);
      ctx.scale(1, closed);
      box(-62, 0, 124, 39, 11, '#fbd784', '#d99a2b');
      box(-10, 32, 20, 14, 4, '#6b4410');
      box(-5, 38, 10, 2, 1, porcelain);
      ctx.restore();
    }
  }
  return [speed, technology, security, ownership];
}
