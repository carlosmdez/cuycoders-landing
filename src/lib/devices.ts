import {
  blue,
  windowControls,
  orange,
  green,
  graphite,
  mute,
  edge,
  porcelain,
} from './motionPalette';
const tau = 2 * Math.PI;
export const phoneAngle = (t: number) => 0.085 + 0.018 * Math.sin(t * 1.5);
export const browserAngle = (t: number) => -0.065 + 0.018 * Math.sin(t * 1.5);

export function devices(ctx: CanvasRenderingContext2D) {
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function disc(
    x: number,
    y: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function line(color: string | CanvasGradient, size: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.stroke();
  }
  function glass(x: number, y: number, size: number) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, porcelain);
    g.addColorStop(0.6, '#fafbfc');
    g.addColorStop(1, '#e8eaee');
    return g;
  }
  function rim() {
    const side = ctx.createLinearGradient(0, -32, 0, 34);
    side.addColorStop(0, '#e4e6ea');
    side.addColorStop(0.7, '#b4b9c1');
    side.addColorStop(1, '#7b818b');
    return side;
  }

  function sampleAction(x: number, y: number, w: number, h: number) {
    const tint = ctx.createLinearGradient(x, y, x, y + h);
    tint.addColorStop(0, '#fff9f2');
    tint.addColorStop(1, '#ffd7ae');
    box(x, y, w, h, h / 2, tint);
    line('#efa66a', 0.35);
    box(x + w * 0.28, y + h / 2 - 0.55, w * 0.44, 1.1, 0.55, '#ac541f');
  }
  function handset(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(phoneAngle(t));
    for (const y of [-18, -10]) box(-21.5, y, 1, 6, 0.5, rim());
    box(20.5, -13, 1, 10, 0.5, rim());
    box(-21, -40, 42, 80, 9, rim());
    box(-20.55, -39.55, 41.1, 79.1, 8.6, '#121317');
    box(-19.4, -38.4, 38.8, 76.8, 7.6, glass(-17, -25, 62));
    box(-5.8, -36.9, 11.6, 3.3, 1.65, '#0c0e10');
    disc(3.9, -35.25, 0.68, '#273443');
    box(-6.5, 36, 13, 0.65, 0.32, graphite);
  }
  function phone(t = 0) {
    handset(t);
    disc(-12, -26, 3.2, '#b2dbcd');
    box(-7, -28, 12, 1.8, 0.9, graphite);
    box(-7, -24.8, 8, 1.1, 0.55, mute);
    for (let i = 0; i < 3; i++) disc(11 + i * 1.7, -26, 0.5, graphite);
    const card = ctx.createLinearGradient(-16, -19, 16, 2);
    card.addColorStop(0, '#285d50');
    card.addColorStop(1, '#112e2b');
    box(-16, -19, 32, 21, 3, card);
    box(-13, -16, 8, 1, 0.5, '#a9d8c9');
    box(-13, -13.5, 13, 2.2, 1.1, porcelain);
    const y = -12 + Math.sin(t * 1.4);
    ctx.beginPath();
    ctx.moveTo(-13, -3);
    ctx.bezierCurveTo(-8, -3, -8, -9, -3, -6);
    ctx.bezierCurveTo(2, -3, 3, -10, 7, -8);
    ctx.quadraticCurveTo(10, -7, 13, y);
    line('#77f5c4', 0.85);
    disc(13, y, 1.25, '#ffb474');
    box(-15, 6, 12, 1.6, 0.8, graphite);
    for (let i = 0; i < 3; i++) {
      const row = 12 + i * 6.8;
      box(-15, row - 2.2, 4.4, 4.4, 1.4, ['#b2dbcd', '#ffd4b3', '#cbd6e7'][i]);
      box(-8.6, row - 1.5, 10 - i, 1.3, 0.65, '#687079');
      box(-8.6, row + 0.8, 6 + i, 0.9, 0.45, mute);
      box(9, row - 0.7, 6, 1.4, 0.7, '#9aa3ab');
    }
    for (let i = -1; i <= 1; i++)
      box(i * 10 - 1.5, 30, 3, 1.5, 0.75, i === 0 ? orange : mute);
  }
  function browser(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(browserAngle(t));
    box(-47, -30, 92, 64, 5, rim());
    box(-46, -32, 92, 64, 5, glass(-25, -18, 68));
    line(edge, 0.5);
    box(-46, -23, 92, 0.28, 0.14, '#d9dce1');
    windowControls.forEach((c, i) => disc(-40 + i * 4, -27.5, 1.1, c));
    box(-20, -29.5, 40, 4, 2, '#eceef1');
    box(-9, -28, 18, 1, 0.5, '#a9aeb6');
    for (let i = 0; i < 3; i++)
      box(33, -28.6 + i * 1.2, 6, 0.48, 0.24, graphite);
  }
  function website(t = 0) {
    browser(t);
    box(-38, -7, 23, 2.2, 1.1, mute);
    box(-38, -2, 27, 2.2, 1.1, mute);
    sampleAction(-38, 8, 21, 7);
    ctx.translate(4, 17);
    dashboard(t);
  }
  function dashboard(t: number) {
    const bars = [6, 12, 9, 16, 12, 18, 23];
    bars.forEach((h, i) => {
      const value = h * (0.87 + 0.13 * Math.sin(t * 2 - i));
      box(i * 5, -value, 3.2, value, 1, i === 6 ? orange : '#79b6a2');
    });
  }
  function booking(t = 0) {
    handset(t);
    box(-10, -27, 20, 2.8, 1.4, '#3a3c42');
    box(-7, -21, 14, 1.6, 0.8, mute);
    const selected = Math.floor(t / 2) % 3;
    for (let i = 0; i < 3; i++) {
      const y = -15 + i * 11;
      const active = i === selected;
      box(-16, y, 32, 9, 4.5, active ? '#ffeede' : porcelain);
      line(active ? orange : '#d9dce1', 0.35);
      box(-11, y + 3.6, 12, 1.8, 0.9, active ? orange : '#b9bdc4');
      disc(10, y + 4.5, 2.1, active ? porcelain : '#ffffffb0');
      line(active ? orange : '#b9bdc4', 0.35);
      if (active) disc(10, y + 4.5, 1.2, orange);
    }
    sampleAction(-15, 21, 30, 9);
  }

  // A single pulse follows the two branches as the systems exchange data.
  function connected(t = 0) {
    ctx.translate(56, 46);
    ctx.rotate(-0.08);
    const phase = (t / 3) % 1;
    for (const sign of [-1, 1]) {
      ctx.save();
      ctx.scale(sign, sign);
      ctx.beginPath();
      ctx.moveTo(-29, -5);
      ctx.bezierCurveTo(-29, -39, 29, -39, 29, -5);
      line('#a7cfc8', 0.65);
      const u = phase,
        v = 1 - u;
      disc(
        29 * (u * u * (3 - 2 * u) - v * v * (3 - 2 * v)),
        -5 - 102 * u * v,
        2.4,
        orange,
      );
      ctx.restore();
    }
    for (const x of [-29, 29]) {
      disc(x, 0, 17, glass(x - 6, -7, 29));
      line(edge, 0.48);
    }
    ctx.beginPath();
    ctx.moveTo(-38, -7);
    ctx.lineTo(-35, -7);
    ctx.lineTo(-32, 4);
    ctx.lineTo(-23, 4);
    ctx.lineTo(-20, -4);
    ctx.lineTo(-34, -4);
    line(blue, 1.6);
    disc(-31, 7, 1.2, blue);
    disc(-24, 7, 1.2, blue);
    for (const [x, h] of [
      [22, 8],
      [27, 13],
      [32, 17],
    ]) {
      const height = h * (0.88 + 0.12 * Math.cos(t * 2 + x));
      box(
        x,
        8 - height,
        3.4,
        height,
        1.4,
        x === 32 ? orange : x === 27 ? green : blue,
      );
    }
  }
  return { phone, website, booking, connected };
}

/** The same devices in the 200 × 160 space centered at the origin. */
export function deviceScenes(ctx: CanvasRenderingContext2D) {
  const { booking, website, connected } = devices(ctx);
  return [booking, website, connected].map((draw) => (seconds: number) => {
    ctx.scale(1.6, 1.6);
    ctx.translate(-56, -46);
    draw(seconds);
  });
}
