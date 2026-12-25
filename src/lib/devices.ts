import {
  graphite,
  graphiteDeep,
  graphiteSoft,
  mist,
  orange,
  peach,
  porcelain,
} from './motionPalette';
const tau = 2 * Math.PI;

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
    g.addColorStop(0.6, '#fffaf6');
    g.addColorStop(1, '#ffeadb');
    return g;
  }
  function rim() {
    const side = ctx.createLinearGradient(0, -32, 0, 34);
    side.addColorStop(0, graphiteSoft);
    side.addColorStop(1, graphiteDeep);
    return side;
  }

  function handset(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(0.085 + 0.018 * Math.sin(t * 1.5));
    box(-21.8, -38.8, 42, 80, 8, rim());
    box(-21, -40, 42, 80, 8, graphite);
    box(-18.8, -37.8, 37.6, 75.6, 6, glass(-17, -25, 62));
    box(-5, -36, 10, 2.2, 1.1, graphite);
    box(-6, 35, 12, 0.7, 0.35, mist);
  }
  function phone(t = 0) {
    handset(t);
    // The sun moves behind two quiet bands of hills.
    ctx.beginPath();
    ctx.roundRect(-19.2, -38.2, 38.4, 76.4, 6.4);
    ctx.clip();
    disc(5, -6 + 5 * Math.sin(t), 8, orange);
    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.quadraticCurveTo(-8, 4, 22, 23);
    ctx.lineTo(22, 34);
    ctx.lineTo(-22, 34);
    ctx.fillStyle = mist;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-22, 27);
    ctx.quadraticCurveTo(4, 10, 22, 14);
    ctx.lineTo(22, 41);
    ctx.lineTo(-22, 41);
    ctx.fillStyle = graphite;
    ctx.fill();
    box(-6, 35, 12, 0.7, 0.35, mist);
  }
  function browser(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(-0.065 + 0.018 * Math.sin(t * 1.5));
    box(-47, -30, 92, 64, 5, rim());
    box(-46, -32, 92, 64, 5, glass(-25, -18, 68));
    line(graphite, 0.8);
    ctx.beginPath();
    ctx.roundRect(-46, -32, 92, 9, [5, 5, 0, 0]);
    ctx.fillStyle = graphite;
    ctx.fill();
    [orange, peach, mist].forEach((c, i) => disc(-40 + i * 4, -27.5, 1.1, c));
    box(-20, -29.5, 40, 4, 2, graphiteSoft);
    box(-9, -28, 18, 1, 0.5, mist);
    for (let i = 0; i < 3; i++)
      box(33, -28.6 + i * 1.2, 6, 0.48, 0.24, porcelain);
  }
  function website(t = 0) {
    browser(t);
    box(-38, -12, 29, 3.8, 1.9, graphite);
    box(-38, -4, 23, 2.2, 1.1, mist);
    box(-38, 1, 27, 2.2, 1.1, mist);
    box(-38, 11, 21, 7, 3.5, orange);
    ctx.beginPath();
    ctx.moveTo(-31, 14.5);
    ctx.lineTo(-24, 14.5);
    ctx.lineTo(-26, 12.5);
    ctx.moveTo(-24, 14.5);
    ctx.lineTo(-26, 16.5);
    line(porcelain, 0.8);
    ctx.translate(4, 17);
    dashboard(t);
  }
  function dashboard(t: number) {
    const bars = [6, 12, 9, 16, 12, 18, 23];
    bars.forEach((h, i) => {
      const value = h * (0.87 + 0.13 * Math.sin(t * 2 - i));
      box(i * 5, -value, 3.2, value, 1, i === 6 ? orange : graphite);
    });
  }
  function booking(t = 0) {
    handset(t);
    box(-10, -27, 20, 2.8, 1.4, graphite);
    box(-7, -21, 14, 1.6, 0.8, mist);
    const selected = Math.floor(t / 2) % 3;
    for (let i = 0; i < 3; i++) {
      const y = -15 + i * 11;
      const active = i === selected;
      box(-16, y, 32, 9, 4.5, active ? peach : porcelain);
      line(active ? orange : mist, 0.35);
      box(-11, y + 3.6, 12, 1.8, 0.9, active ? orange : mist);
      disc(10, y + 4.5, 2.1, active ? porcelain : '#ffffffb0');
      line(active ? orange : mist, 0.35);
      if (active) disc(10, y + 4.5, 1.2, orange);
    }
    box(-15, 21, 30, 9, 4.5, graphite);
    ctx.beginPath();
    ctx.moveTo(-2.5, 25.4);
    ctx.lineTo(-0.6, 27.3);
    ctx.lineTo(2.6, 23.7);
    line(porcelain, 1);
  }

  // A single pulse follows the two branches as the systems exchange data.
  function connected(t = 0) {
    ctx.translate(56, 46);
    ctx.rotate(-0.08);
    const phase = (t / 3) % 1;
    const accent = '#fa7628';
    for (const sign of [-1, 1]) {
      ctx.save();
      ctx.scale(sign, sign);
      ctx.beginPath();
      ctx.moveTo(-29, -5);
      ctx.bezierCurveTo(-29, -39, 29, -39, 29, -5);
      line('#cbbdb5', 1.5);
      const u = phase,
        v = 1 - u;
      disc(
        29 * (u * u * (3 - 2 * u) - v * v * (3 - 2 * v)),
        -5 - 102 * u * v,
        2.4,
        accent,
      );
      ctx.restore();
    }
    for (const x of [-29, 29]) {
      disc(x, 1.3, 17, graphiteDeep);
      disc(x, 0, 17, glass(x - 6, -7, 29));
      line(graphite, 0.8);
    }
    ctx.beginPath();
    ctx.moveTo(-38, -7);
    ctx.lineTo(-35, -7);
    ctx.lineTo(-32, 4);
    ctx.lineTo(-23, 4);
    ctx.lineTo(-20, -4);
    ctx.lineTo(-34, -4);
    line(graphite, 1.6);
    disc(-31, 7, 1.2, graphite);
    disc(-24, 7, 1.2, graphite);
    for (const [x, h] of [
      [22, 8],
      [27, 13],
      [32, 17],
    ]) {
      const height = h * (0.88 + 0.12 * Math.cos(t * 2 + x));
      box(x, 8 - height, 3.4, height, 1.4, x === 32 ? accent : graphite);
    }
  }
  return { phone, website, booking, connected };
}
