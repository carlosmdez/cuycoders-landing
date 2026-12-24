import { orange, apricot, ink, edge, porcelain } from './motionPalette';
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
    g.addColorStop(0, porcelain);
    g.addColorStop(0.6, '#fffaf6');
    g.addColorStop(1, '#ffeadb');
    return g;
  }
  function rim() {
    const metal = ctx.createLinearGradient(0, -40, 0, 40);
    ['#373337', '#e4dbd8', '#797277', ink, '#beb4b3', '#484145'].forEach(
      (color, i) => metal.addColorStop(i / 5, color),
    );
    return metal;
  }

  const es = document.documentElement.lang === 'es';
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    weight = 600,
    color = ink,
  ) {
    ctx.fillStyle = color;
    ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
    ctx.fillText(value, x, y);
  }

  // Moving bands remain visible through the frosted controls.
  function wallpaper(t: number) {
    for (const side of [-1, 1]) {
      const x = side * (16 + 6 * Math.sin(t * 1.05)),
        y = side * 11 + 5 * Math.cos(t);
      const light = ctx.createRadialGradient(x, y, 0, x, y, 28);
      light.addColorStop(0, side === 1 ? '#ff792f' : '#ffb962');
      light.addColorStop(1, '#ff9d4200');
      disc(x, y, 28, light);
    }
    ctx.save();
    ctx.translate(3 * Math.sin(t), 0);
    ctx.rotate(0.54 + 0.12 * Math.sin(t));
    for (let i = 0; i < 3; i++) {
      const r = 27 + i * 4;
      const band = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      band.addColorStop(0, '#ffffff00');
      band.addColorStop(0.78, '#ffffff04');
      band.addColorStop(0.97, '#ffffff65');
      band.addColorStop(1, '#fff4dbd0');
      ctx.save();
      ctx.scale(0.48, 1.6);
      disc(0, 0, r, band);
      ctx.restore();
    }
    ctx.restore();
  }
  function lens(
    x: number,
    y: number,
    w: number,
    h: number,
    t: number,
    selected = false,
  ) {
    const sweep = 0.5 + 0.33 * Math.sin(t * 1.05 + y * 0.045);
    const fill = ctx.createLinearGradient(x, y, x + w, y + h);
    fill.addColorStop(0, selected ? '#ffb06c' : '#ffffffe6');
    fill.addColorStop(sweep, selected ? '#ff6709' : '#ffffff78');
    fill.addColorStop(1, selected ? '#ff792b' : '#fffdfbd9');
    box(x, y + 0.45, w, h, h / 2, '#61270421');
    box(x, y, w, h, h / 2, fill);
    const rim = ctx.createLinearGradient(x, y, x, y + h);
    rim.addColorStop(0, '#ffffff');
    rim.addColorStop(0.45, '#ffffff22');
    rim.addColorStop(1, '#ffffffc9');
    line(rim, 0.36);
    const reflection = ctx.createLinearGradient(x, y, x + w, y);
    reflection.addColorStop(0, '#ffffff00');
    reflection.addColorStop(sweep, '#ffffff8a');
    reflection.addColorStop(1, '#ffffff00');
    box(x + h * 0.39, y + 0.3, w - h * 0.78, 0.68, 0.34, reflection);
  }
  function phone(t = 0) {
    ctx.translate(56, 46);
    ctx.rotate(0.19 + 0.025 * Math.sin(t * 1.5));
    box(-22, -39, 42, 80, 8, rim());
    box(-22.5, -18, 1, 8, 0.5, orange);
    box(20.6, -15, 1, 11, 0.5, orange);
    box(-20.5, -40, 42, 80, 8, ink);
    line('#81787d', 0.32);
    box(-19, -38.5, 39, 77, 6.6, glass(-17, -25, 62));
    ctx.clip();
    wallpaper(t);
    // A flowing surface made of pinpoints, with two travelling highlights.
    const wave = (x: number, z: number) =>
      6 +
      z * 10 +
      5 * Math.sin(0.115 * x + 1.4 * t + z * 1.7) +
      3 * Math.cos(0.14 * x - t + z) -
      0.3 * x;
    const shimmer = ctx.createLinearGradient(0, -8, 0, 23);
    shimmer.addColorStop(0, '#ff9f48');
    shimmer.addColorStop(0.52, '#ff6514');
    shimmer.addColorStop(1, '#be3e09');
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
    box(-5, -37, 11, 2.9, 1.45, ink);
    disc(4.2, -35.6, 0.55, '#ffc794');
    ctx.textAlign = 'center';
    text('9:41', 0.5, -17, 11, 550);
    for (const x of [-12, 13]) lens(x - 3.9, 26.1, 7.8, 7.8, t);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.38;
    ctx.stroke(new Path2D('M-13.2 28.4h2.4m-2.4.8.7 1v1.6h1v-1.6l.7-1Z'));
    box(11, 28.8, 4, 2.75, 0.6, ink);
    box(12.15, 28.3, 1.7, 1, 0.35, ink);
    disc(13, 30.1, 0.85, porcelain);
    box(-6, 36, 13, 0.7, 0.35, ink);
  }

  function website(t = 0) {
    ctx.translate(56, 46);
    ctx.rotate(-0.065 + 0.018 * Math.sin(t * 1.5));
    box(-47, -30, 92, 64, 5, rim());
    box(-46, -32, 92, 64, 5, glass(-25, -18, 68));
    line(edge, 0.5);
    box(-46, -23, 92, 0.28, 0.14, '#ffcba7');
    [orange, apricot, '#ffdcc4'].forEach((c, i) =>
      disc(-40 + i * 4, -27.5, 1.1, c),
    );
    box(-20, -29.5, 40, 4, 2, '#ffeadd');
    box(-9, -28, 18, 1, 0.5, '#e69f72');
    for (let i = 0; i < 3; i++) box(33, -28.6 + i * 1.2, 6, 0.48, 0.24, ink);
    ctx.textAlign = 'left';
    text(es ? 'REPORTE' : 'REPORT', -38, -13, 2.4, 700, '#ab470e');
    const title = es ? ['Ventas', 'semanales'] : ['Weekly', 'sales'];
    text(title[0], -38, -4, 5.4, 700);
    text(title[1], -38, 2, 5.4, 700);
    const subtitle = es ? 'Últimos 7 días' : 'Last 7 days';
    text(subtitle, -38, 9, 3.1, 450, '#5e575b');
    box(-38, 14, 23, 7, 3.5, orange);
    ctx.textAlign = 'center';
    text(es ? 'Ver más' : 'Explore', -26.5, 18.6, 3, 650);
    ctx.translate(4, 17);
    dashboard(t);
  }
  function dashboard(t: number) {
    const bars = [6, 12, 9, 16, 12, 18, 23];
    bars.forEach((h, i) => {
      const value = h * (0.87 + 0.13 * Math.sin(t * 2 - i));
      box(i * 5, -value, 3.2, value, 1, i === 6 ? orange : '#ffbf8a');
    });
  }
  function booking(t = 0) {
    const angle = 0.62 * Math.sin(t * 1.05 - 0.6);
    ctx.translate(56, 46 + 1.2 * Math.cos(t * 1.05));
    ctx.rotate(0.08 - angle * 0.19);
    ctx.transform(Math.cos(angle), -0.09 * angle, 0, 1, 0, 0);
    box(-21 - 5 * angle, -40, 42, 80, 8, rim());
    box(-21, -40, 42, 80, 8, ink);
    line('#81787d', 0.32);
    box(-19.5, -38.5, 39, 77, 6.6, glass(-17, -25, 62));
    ctx.clip();
    wallpaper(t);
    box(-5, -37, 10, 2.7, 1.4, ink);
    ctx.textAlign = 'center';
    text(es ? 'Reserva' : 'Booking', 0, -24, 5, 680);
    text(es ? 'Elige una hora' : 'Choose a time', 0, -19, 2.9, 500);
    const selected = Math.floor(t / 2) % 3;
    for (let i = 0; i < 3; i++) {
      const y = -15 + i * 11;
      const active = i === selected;
      lens(-16, y, 32, 9, t, active);
      text(['09:30', '11:00', '14:30'][i], -4, y + 5.9, 3.9, 600, ink);
      disc(10, y + 4.5, 2.1, active ? porcelain : '#ffffffb0');
      line(active ? porcelain : '#66412959', 0.23);
      if (active) disc(10, y + 4.5, 1.2, orange);
    }
    const pressed = Math.exp(-(((t % 2) - 1.5) ** 2) / 0.016);
    ctx.save();
    ctx.translate(0, 26);
    ctx.scale(1 - 0.055 * pressed, 1 - 0.08 * pressed);
    box(-15, -4.5, 30, 9, 4.5, ink);
    text(es ? 'Confirmar' : 'Confirm', 0, 1.2, 3.3, 600, porcelain);
    ctx.restore();
    box(-6, 35, 12, 0.65, 0.32, ink);
  }

  function servers(t = 0) {
    const yaw = 0.57 + 0.105 * Math.sin((t * tau) / 6);
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    const tilt = 0.36,
      height = 12,
      radius = 5;
    const gap = 19.8 + 1.1 * Math.sin((t * tau) / 3);
    // Orthographic projection of a rounded 56 × 42 chassis. Sweep the visible
    // rim downwards to make a continuous curved wall between the two faces.
    const corner = 23 * cos - 16 * sin;
    const extent = 23 * cos + 16 * sin + radius;
    const wall: [number, number][] = [];
    for (const [x, z, start, end] of [
      [-23, 16, Math.PI - yaw, Math.PI / 2],
      [23, 16, Math.PI / 2, 0],
      [23, -16, 0, -yaw],
    ]) {
      for (let j = 0; j <= 16; j++) {
        const a = start + ((end - start) * j) / 16;
        const u = x + radius * Math.cos(a),
          v = z + radius * Math.sin(a);
        wall.push([cos * u - sin * v, (sin * u + cos * v) * tilt]);
      }
    }
    const body = new Path2D();
    for (const [x, y] of wall) body.lineTo(x, y);
    for (const [x, y] of wall.reverse()) body.lineTo(x, y + height);
    body.closePath();
    const metal = ctx.createLinearGradient(-extent, 0, extent, 0);
    const stops: [number, string][] = [
      [-extent, '#686363'],
      [-extent + 1, '#d3ceca'],
      [-extent + 3, '#fffdfa'],
      [corner - 5, '#ebe8e4'],
      [corner - 1, '#ffffff'],
      [corner + 1, '#d0cbc7'],
      [corner + 4, '#96928f'],
      [extent - 2, '#cbc7c3'],
      [extent, '#77716e'],
    ];
    for (const [x, color] of stops)
      metal.addColorStop((x + extent) / (2 * extent), color);
    ctx.translate(56, 40);
    for (let i = 1; i >= -1; i--) {
      ctx.save();
      ctx.translate(0, i * gap);
      ctx.fillStyle = metal;
      ctx.fill(body);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.42;
      ctx.stroke(body);

      // Inset glass status strip and illuminated power switch on the front.
      ctx.save();
      ctx.transform(cos, sin * tilt, 0, 1, -21 * sin, 21 * cos * tilt);
      box(-22, 2.35, 35, 7.5, 3.75, '#ffffff');
      const inset = ctx.createLinearGradient(0, 2, 0, 10);
      inset.addColorStop(0, '#08070a');
      inset.addColorStop(0.55, '#302e31');
      inset.addColorStop(1, '#514c49');
      box(-22, 2, 35, 7.4, 3.7, inset);
      box(-19, 2.55, 28, 0.25, 0.12, '#ffffff52');
      for (let j = 0; j < 3; j++) {
        const x = -17.8 + j * 3.5;
        disc(x, 5.7, 0.91, '#100e10');
        if (Math.sin(4 * t + i * 2 - j * 1.3) > -0.48) {
          disc(x, 5.7, 0.7, orange);
          disc(x - 0.12, 5.54, 0.34, '#ffe1ac');
        } else disc(x, 5.7, 0.66, '#6d4730');
      }
      for (let j = 0; j < 10; j++) {
        const active = j < 6 + 3 * Math.sin(2 * t + i);
        box(-6 + j * 1.73, 4.27, 1, 2.86, 0.45, active ? apricot : '#151417');
      }
      disc(18.4, 5.8, 2.66, '#fff');
      disc(18.4, 5.53, 2.55, '#706c69');
      disc(18.4, 5.65, 2.15, '#e7e4e1');
      ctx.beginPath();
      ctx.arc(18.4, 5.8, 1.17, -0.84, Math.PI + 0.84);
      ctx.moveTo(18.4, 4.24);
      ctx.lineTo(18.4, 5.65);
      line(ink, 0.42);
      ctx.restore();

      ctx.save();
      ctx.transform(sin, -cos * tilt, 0, 1, 28 * cos, 28 * sin * tilt);
      for (let j = 0; j < 14; j++) {
        box(-14 + j * 2.1, 3.25, 1.03, 6, 0.51, '#ffffff9c');
        box(-14 + j * 2.1, 2.83, 1.03, 6, 0.51, ink);
      }
      ctx.restore();

      ctx.save();
      ctx.transform(cos, sin * tilt, -sin, cos * tilt, 0, 0);
      const top = ctx.createLinearGradient(-20, -20, 18, 22);
      top.addColorStop(0, '#e4dfdb');
      top.addColorStop(0.42, porcelain);
      top.addColorStop(1, '#f1eeeb');
      box(-28, -21, 56, 42, radius, top);
      line('#4a4645', 0.46);
      box(-27.4, -20.4, 54.8, 40.8, radius - 0.5, 'transparent');
      line(porcelain, 0.42);
      if (i === -1) {
        // A shallow stack emblem etched into the upper lid.
        for (let j = -1; j <= 1; j++) {
          box(-5.5, j * 3 - 1, 11, 2.4, 1.2, porcelain);
          box(-5.5, j * 3 - 1.4, 11, 2.4, 1.2, j === -1 ? orange : '#bbb6b2');
        }
      } else {
        ctx.clip();
        const shadow = ctx.createRadialGradient(0, 0, 8, 0, 0, 31);
        shadow.addColorStop(0, '#221b18a6');
        shadow.addColorStop(1, '#38281f00');
        disc(0, 0, 31, shadow);
      }
      ctx.restore();
      ctx.restore();
    }
  }
  return { phone, website, booking, servers };
}
