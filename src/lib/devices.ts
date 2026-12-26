import {
  orange,
  green,
  blue,
  graphite,
  mute,
  edge,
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

  function handset(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(0.085 + 0.018 * Math.sin(t * 1.5));
    box(-21.8, -38.8, 42, 80, 8, rim());
    box(-21, -40, 42, 80, 8, graphite);
    line('#8d9098', 0.5);
    box(-19.6, -38.6, 39.2, 77.2, 6.7, glass(-17, -25, 62));
    box(-5, -36.8, 10, 2, 1, graphite);
    box(-6, 36, 12, 0.7, 0.35, '#9a9ea6');
  }
  function phone(t = 0) {
    handset(t);
    // The sun moves behind two quiet bands of hills.
    ctx.beginPath();
    ctx.roundRect(-19.6, -38.6, 39.2, 77.2, 6.7);
    ctx.clip();
    const sky = ctx.createLinearGradient(0, -38, 0, 24);
    sky.addColorStop(0, '#7dc0f2');
    sky.addColorStop(1, '#e6f4fd');
    box(-22, -40, 44, 82, 0, sky);
    disc(5, -6 + 5 * Math.sin(t), 8, '#ffb52e');
    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.quadraticCurveTo(-8, 4, 22, 23);
    ctx.lineTo(22, 34);
    ctx.lineTo(-22, 34);
    ctx.fillStyle = '#8ccf7a';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-22, 27);
    ctx.quadraticCurveTo(4, 10, 22, 14);
    ctx.lineTo(22, 41);
    ctx.lineTo(-22, 41);
    ctx.fillStyle = '#4fa95a';
    ctx.fill();
    box(-5, -36.8, 10, 2, 1, graphite);
    box(-6, 36, 12, 0.7, 0.35, porcelain);
  }
  function browser(t: number) {
    ctx.translate(56, 46);
    ctx.rotate(-0.065 + 0.018 * Math.sin(t * 1.5));
    box(-47, -30, 92, 64, 5, rim());
    box(-46, -32, 92, 64, 5, glass(-25, -18, 68));
    line(edge, 0.5);
    box(-46, -23, 92, 0.28, 0.14, '#d9dce1');
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) =>
      disc(-40 + i * 4, -27.5, 1.1, c),
    );
    box(-20, -29.5, 40, 4, 2, '#eceef1');
    box(-9, -28, 18, 1, 0.5, '#a9aeb6');
    for (let i = 0; i < 3; i++)
      box(33, -28.6 + i * 1.2, 6, 0.48, 0.24, graphite);
  }
  function website(t = 0) {
    browser(t);
    box(-38, -12, 29, 3.8, 1.9, '#3a3c42');
    box(-38, -4, 23, 2.2, 1.1, mute);
    box(-38, 1, 27, 2.2, 1.1, mute);
    box(-38, 11, 21, 7, 3.5, orange);
    ctx.translate(4, 17);
    dashboard(t);
  }
  function dashboard(t: number) {
    const bars = [6, 12, 9, 16, 12, 18, 23];
    bars.forEach((h, i) => {
      const value = h * (0.87 + 0.13 * Math.sin(t * 2 - i));
      box(i * 5, -value, 3.2, value, 1, i === 6 ? orange : '#7fb0e6');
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
    box(-15, 21, 30, 9, 4.5, green);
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
      line('#c3c7ce', 1.5);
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
      disc(x, 1.3, 17, '#9aa0aa');
      disc(x, 0, 17, glass(x - 6, -7, 29));
      line(edge, 0.5);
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
