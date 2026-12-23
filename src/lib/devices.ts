const cream = '#f6efe9',
  apricot = '#ffdcbc',
  orange = '#ff9d4d',
  black = '#0f0d0e';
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
  function line(color: string, size: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.stroke();
  }
  function beacon(x: number, y: number, color: string) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, 3);
    light.addColorStop(0, color);
    light.addColorStop(1, color + '00');
    disc(x, y, 3, light);
    disc(x, y, 0.9, color);
    disc(x, y, 0.48, 'white');
  }
  function glass(x: number, y: number, size: number) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, '#4d464a');
    g.addColorStop(0.6, '#282326');
    g.addColorStop(1, '#151214');
    return g;
  }
  function rim() {
    const metal = ctx.createLinearGradient(0, -40, 0, 40);
    ['#4a4347', '#d9d0d2', '#6b6266', '#231f21', '#b3a8ab', '#3a3437'].forEach(
      (color, i) => metal.addColorStop(i / 5, color),
    );
    return metal;
  }

  function phone(t = 0) {
    ctx.translate(56, 46);
    ctx.rotate(0.19 + 0.025 * Math.sin(t * 1.5));
    box(-22, -39, 42, 80, 8, rim());
    box(-22.5, -18, 1, 8, 0.5, '#6b6266');
    box(20.6, -15, 1, 11, 0.5, '#6b6266');
    box(-20.5, -40, 42, 80, 8, black);
    line('#8b8084', 0.36);
    box(-19, -38.5, 39, 77, 6.6, glass(-17, -25, 62));
    ctx.clip();
    // A flowing surface made of pinpoints, with two travelling highlights.
    const wave = (x: number, z: number) =>
      6 +
      z * 10 +
      5 * Math.sin(0.115 * x + 1.4 * t + z * 1.7) +
      3 * Math.cos(0.14 * x - t + z) -
      0.3 * x;
    const shimmer = ctx.createLinearGradient(0, -8, 0, 23);
    shimmer.addColorStop(0, '#ffe9d5');
    shimmer.addColorStop(0.52, '#ffb679');
    shimmer.addColorStop(1, '#d9702c');
    ctx.fillStyle = shimmer;
    ctx.beginPath();
    for (let row = -10; row <= 10; row++) {
      for (let x = -20; x <= 21; x += 1.1) {
        const y = wave(x, row / 10),
          r = 0.17 + 0.12 * Math.cos(row * 0.14);
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, tau);
      }
    }
    ctx.fill();
    for (const [i, color] of [apricot, orange].entries()) {
      const z = i ? 0.58 : -0.65;
      ctx.beginPath();
      for (let x = -20; x <= 21; x += 0.5) ctx.lineTo(x, wave(x, z));
      line(color, 0.27);
      const x = 42 * ((t * 0.28 + i * 0.51 + 0.2) % 1) - 21;
      beacon(x, wave(x, z), color);
    }
    box(-5, -37, 11, 2.9, 1.45, '#000000');
    disc(4.2, -35.6, 0.55, '#3a3437');
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText('9:41', 0.5, -17);
    disc(-12, 30, 3.7, '#ffffff20');
    disc(13, 30, 3.7, '#ffffff20');
    ctx.strokeStyle = cream;
    ctx.lineWidth = 0.38;
    ctx.stroke(new Path2D('M-13.2 28.4h2.4m-2.4.8.7 1v1.6h1v-1.6l.7-1Z'));
    box(11, 28.8, 4, 2.75, 0.6, cream);
    box(12.15, 28.3, 1.7, 1, 0.35, cream);
    disc(13, 30.1, 0.85, black);
    box(-6, 36, 13, 0.7, 0.35, cream);
  }

  function website(t = 0, report = false) {
    ctx.translate(56, 46);
    ctx.rotate(-0.065 + 0.018 * Math.sin(t * 1.5));
    box(-47, -30, 92, 64, 5, rim());
    box(-46, -32, 92, 64, 5, glass(-25, -18, 68));
    line('#7d7276', 0.5);
    box(-46, -23, 92, 0.28, 0.14, '#ffffff2e');
    [orange, apricot, '#8d8286'].forEach((c, i) =>
      disc(-40 + i * 4, -27.5, 1.1, c),
    );
    box(-20, -29.5, 40, 4, 2, '#ffffff1c');
    box(-9, -28, 18, 1, 0.5, '#ffffff70');
    for (let i = 0; i < 3; i++) box(33, -28.6 + i * 1.2, 6, 0.48, 0.24, cream);
    box(-38, -14, 8, 1.3, 0.65, orange);
    box(-38, -9, 33, 3.3, 1.65, '#ffffff');
    box(-38, -3, 25, 3.3, 1.65, cream);
    box(-38, 5, 29, 1, 0.5, '#a0969a');
    box(-38, 8, 22, 1, 0.5, '#a0969a');
    box(-38, 15, 17, 6, 3, orange);
    box(-34, 17.5, 9, 1, 0.5, '#2a1a0e');
    if (report) {
      ctx.translate(4, 17);
      dashboard(t);
      return;
    }
    // A tilted torus of dots turns inside the page, with light on its orbits.
    ctx.translate(21, 4);
    const angle = 0.7 + 0.38 * Math.sin(1.45 * t),
      ca = Math.cos(angle),
      sa = Math.sin(angle);
    function project(a: number, b: number) {
      const r = 12 + 4.7 * Math.cos(b),
        x = r * Math.cos(a),
        y = r * Math.sin(a),
        z = 4.7 * Math.sin(b);
      return { x, y: y * ca - z * sa, z: y * sa + z * ca };
    }
    ctx.rotate(-0.55 + t * 0.34);
    const colors = ['#8a4a2085', '#d9742fc0', '#ffa863', '#f6efe9'];
    const layers = colors.map(() => new Path2D());
    for (let i = 0; i < 80; i++) {
      for (let j = 0; j < 22; j++) {
        const p = project((i * tau) / 80 + t * 0.25, (j * tau) / 22 + t * 0.65);
        const layer = Math.floor((p.z + 17) / 8.5);
        const r = 0.19 + layer * 0.078;
        layers[layer].moveTo(p.x + r, p.y);
        layers[layer].arc(p.x, p.y, r, 0, tau);
      }
    }
    layers.forEach((path, i) => {
      ctx.fillStyle = colors[i];
      ctx.fill(path);
    });
    for (const [i, color] of [apricot, orange].entries()) {
      ctx.save();
      ctx.rotate(i * 1.25 - 0.6);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 8, 0, 0, tau);
      line(color + 'b0', 0.27);
      const a = t * 2.05 + i * 2;
      beacon(22 * Math.cos(a), 8 * Math.sin(a), color);
      ctx.restore();
    }
  }
  function dashboard(t: number) {
    const bars = [6, 12, 9, 16, 12, 18, 23];
    bars.forEach((h, i) => {
      const value = h * (0.87 + 0.13 * Math.sin(t * 2 - i));
      box(i * 5, -value, 3.2, value, 1, i === 6 ? orange : '#ffe1c6');
    });
  }
  function booking(t = 0) {
    const angle = 0.62 * Math.sin(t * 1.05 - 0.6);
    ctx.translate(56, 46 + 1.2 * Math.cos(t * 1.05));
    ctx.rotate(0.08 - angle * 0.19);
    ctx.transform(Math.cos(angle), -0.09 * angle, 0, 1, 0, 0);
    box(-21 - 5 * angle, -40, 42, 80, 8, rim());
    box(-21, -40, 42, 80, 8, black);
    line('#8b8084', 0.38);
    box(-19.5, -38.5, 39, 77, 6.6, glass(-17, -25, 62));
    box(-5, -37, 10, 2.7, 1.4, black);
    disc(-11, -24, 4.4, orange);
    ctx.strokeStyle = black;
    ctx.lineWidth = 0.75;
    ctx.stroke(new Path2D('M-11 -27v3l2 1'));
    box(-3, -26, 15, 1.7, 0.85, cream);
    box(-3, -22, 9, 1, 0.5, '#aa9fa4');
    const selected = Math.floor(t / 2) % 3;
    for (let i = 0; i < 3; i++) {
      const y = -15 + i * 11;
      const active = i === selected;
      box(-15, y, 30, 9, 2, active ? apricot : '#ffffff12');
      ctx.fillStyle = active ? black : cream;
      ctx.font = '500 4px system-ui';
      ctx.fillText(['09:30', '11:00', '14:30'][i], -11, y + 6);
      disc(10, y + 4.5, 2, active ? black : '#ffffff36');
      if (active) disc(10, y + 4.5, 1, orange);
    }
    box(-15, 21, 30, 9, 4.5, orange);
    ctx.strokeStyle = black;
    ctx.lineWidth = 1.2;
    ctx.stroke(new Path2D('M-3 25l2 2 4-4'));
    box(-6, 35, 12, 0.65, 0.32, cream);
    const pulse = (t + 1) % 2;
    if (pulse < 1) {
      disc(7, 25, 1 + pulse * 7, '#ffffff35');
      line(cream, 0.4);
    }
  }

  function servers(t = 0) {
    ctx.translate(56, 41);
    for (let i = 1; i >= -1; i--) {
      ctx.save();
      ctx.translate(0, i * (20 + 1.6 * Math.sin(t * 2)));
      ctx.beginPath();
      ctx.moveTo(-35, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(35, 0);
      ctx.lineTo(0, -13);
      ctx.closePath();
      ctx.fillStyle = glass(-20, -10, 63);
      ctx.fill();
      line('#887b80', 0.55);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.transform(side, -13 / 35, 0, 1, 0, 13);
        box(0, 0, 35, 11, 0.85, side === 1 ? '#161315' : '#342f32');
        line('#665c61', 0.45);
        if (side === 1) {
          for (let j = 0; j < 14; j++)
            box(4 + j * 2, 3, 0.8, 5, 0.4, '#52494e');
        } else {
          box(4, 4, 15, 2, 1, black);
          box(4, 4, 10 + 4 * Math.sin(t * 3 + i), 2, 1, orange);
          for (let j = 0; j < 3; j++)
            beacon(
              23 + j * 3.7,
              5,
              Math.sin(t * 5 + j + i) > 0 ? orange : apricot,
            );
        }
        ctx.restore();
      }
      ctx.restore();
    }
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.moveTo(35, 4);
      ctx.lineTo(46, 0);
      ctx.lineTo(46, -17);
      ctx.lineTo(31, -23);
      line('#cc7137', 0.45);
      beacon(46, -17 * ((t * 0.7 + (side + 1) * 0.25) % 1), orange);
      disc(31, -23, 1.3, '#cf6728');
      ctx.restore();
    }
  }
  return { phone, website, booking, servers };
}
