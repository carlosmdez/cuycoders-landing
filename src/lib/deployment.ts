import { orange, apricot, ink, edge, porcelain } from './motionPalette';
const ease = (n: number) => {
  const u = Math.max(0, Math.min(1, n));
  return u * u * (3 - 2 * u);
};
export function deployment(c: CanvasRenderingContext2D) {
  type Paint = string | CanvasGradient;
  function finish(left: number, right: number, colors: string[]) {
    const gradient = c.createLinearGradient(left, 0, right, 0);
    colors.forEach((color, i) =>
      gradient.addColorStop(i / (colors.length - 1), color),
    );
    return gradient;
  }
  function steel(r: number) {
    return finish(-r, r, [
      '#534e4d',
      '#cfcac6',
      '#fffaf4',
      '#aaa5a1',
      '#5c5757',
      '#343031',
    ]);
  }
  function enamel(left: number, right: number) {
    return finish(left, right, [
      '#df4907',
      '#ff9c48',
      '#ffbd72',
      '#ff802b',
      orange,
      '#bd3a02',
    ]);
  }
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: Paint,
  ) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  }
  function dot(x: number, y: number, r: number, color: Paint) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function shape(path: string, fill: Paint, stroke?: string, width = 2) {
    const p = new Path2D(path);
    c.fillStyle = fill;
    c.fill(p);
    if (stroke) {
      c.lineWidth = width;
      c.strokeStyle = stroke;
      c.stroke(p);
    }
  }

  function rocket(t: number, power: number, loaded: number) {
    if (power > 0) {
      c.save();
      c.translate(0, 52);
      c.scale(1, power);
      c.translate(0, -52);
      const length = 27 + 29 * power + 3 * Math.sin(t * 19);
      for (let i = 0; i < 18; i++) {
        const u = (t * 1.6 + i * 0.618) % 1;
        const y = 55 + u * (length + 26);
        const x = Math.sin(i * 41) * (6 + u * 13);
        c.globalAlpha = 1 - u;
        box(x, y, 2, 4, 1, i % 2 ? orange : porcelain);
      }
      c.globalAlpha = 1;
      shape(`M-11 52 Q-13 65 0 ${54 + length} Q13 65 11 52Z`, orange);
      shape(`M-6 52 Q-7 62 0 ${54 + length * 0.62} Q7 62 6 52Z`, porcelain);
      c.restore();
    }
    shape('M-13 37H13L17 52Q0 56-17 52Z', steel(17), ink, 1.2);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      shape(
        'M21 -3C41 11 48 31 45 51Q44 56 40 52Q29 40 15 37Z',
        enamel(19, 46),
        '#873208',
        1.1,
      );
      shape('M23 12Q35 25 40 43L17 34Z', '#b339034a');
      c.restore();
    }
    // Single rounded shell with a shaded flank and a band above the engine.
    const shell =
      'M-4-78Q0-82 4-78C28-55 35-10 21 38Q0 45-21 38C-35-10-28-55-4-78Z';
    const hull = c.createRadialGradient(-10, -38, 3, -10, -38, 78);
    hull.addColorStop(0, porcelain);
    hull.addColorStop(0.45, '#fffcf7');
    hull.addColorStop(1, '#d2cbc6');
    shape(shell, hull);
    c.save();
    c.clip(new Path2D(shell));
    const sheen = finish(-28, 28, [
      '#4b372b50',
      '#ffca9b33',
      '#ffffffab',
      '#ffffff33',
      '#d1bba81a',
      '#79533a4f',
      '#ffeed4b8',
    ]);
    shape(shell, sheen);
    shape('M-32 24Q0 32 32 24V45H-32Z', enamel(-25, 25));
    shape('M-32 34Q0 42 32 34V45H-32Z', '#491a0042');
    shape('M-32 25Q0 33 32 25', 'transparent', '#ffffff85', 0.8);
    c.restore();
    shape(shell, 'transparent', '#413b39', 1.05);
    // Recessed glass and a polished bezel reflect light from the upper left.
    dot(0, -15.5, 20.3, '#46312632');
    dot(0, -17, 20, ink);
    dot(0, -17, 19.3, steel(19));
    dot(0, -17, 17.4, enamel(-17, 17));
    dot(0, -17, 15, ink);
    const glass = c.createRadialGradient(4, -12, 1, 0, -17, 14);
    glass.addColorStop(0, '#fffdf8');
    glass.addColorStop(0.7, '#e3e8e9');
    glass.addColorStop(0.93, '#cad1d3');
    glass.addColorStop(1, '#999fa2');
    dot(0, -17, 14, glass);
    shape('M-12 -16Q-12 -30 4 -28L-9 -12Z', '#ffffff73');
    shape('M-11 -20Q-9 -28 1 -28', 'transparent', porcelain, 1.45);
    shape('M6 -6Q10 -8 11 -12', 'transparent', '#ffffffda', 0.8);
    if (loaded === 3) shape('M-7 -17l5 5 10-11', 'transparent', ink, 3);
    box(-12, 8.6, 24, 7, 3.5, ink);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 7.3;
      dot(x, 12, 1.85, i < loaded ? orange : '#605958');
      if (i < loaded) dot(x - 0.4, 11.6, 0.8, '#ffe1ad');
    }
  }

  function website() {
    box(-51, -31, 98, 68, 9, steel(51));
    box(-49, -34, 98, 68, 9, edge);
    box(
      -48,
      -33,
      96,
      66,
      8,
      finish(-48, 48, [porcelain, '#fffaf5', '#ffe3cf']),
    );
    [orange, apricot, edge].forEach((color, i) =>
      dot(-40 + i * 7, -26, 2, color),
    );
    box(-20, -28, 40, 4, 2, '#ffdbc1');
    box(-48, -20, 96, 1, 0.5, '#ffcca6');
    box(-39, -8, 34, 5, 2, ink);
    box(-39, 2, 26, 3, 1.5, '#b6afb2');
    box(-39, 13, 22, 9, 4.5, orange);
    [11, 21, 16, 26, 34].forEach((h, i) =>
      box(3 + i * 8, 21 - h, 5, h, 2, i === 4 ? orange : apricot),
    );
  }
  function app() {
    box(-28, -44, 51, 91, 10, steel(28));
    box(-25, -45, 50, 90, 10, ink);
    const light = c.createLinearGradient(-20, -40, 20, 40);
    light.addColorStop(0, porcelain);
    light.addColorStop(0.55, '#ffcc96');
    light.addColorStop(1, porcelain);
    box(-22, -42, 44, 84, 8, light);
    box(-7, -39, 14, 4, 2, ink);
    dot(0, -15, 12, enamel(-12, 12));
    shape('M0 -22v7l5 3', 'transparent', ink, 2.5);
    for (let i = 0; i < 2; i++) {
      box(-17, 2 + i * 12, 34, 10, 5, i ? '#ffffffbb' : orange);
      box(-12, 6 + i * 12, 13, 2.5, 1.25, ink);
      dot(11, 7 + i * 12, 2, porcelain);
    }
    box(-13, 28, 26, 7, 3.5, ink);
  }
  function store() {
    box(-41, -15, 83, 51, 4, steel(42));
    box(
      -40,
      -15,
      78,
      49,
      3,
      finish(-40, 38, ['#e5ddd4', porcelain, '#ffe7d3']),
    );
    box(-31, 0, 31, 23, 3, finish(-31, 0, ['#f9a658', '#ffdbac', '#ffbd7d']));
    shape('M-27 13l8-9m-4 14 11-13', 'transparent', '#ffffff96', 2);
    box(6, -1, 25, 35, 3, edge);
    box(8, 1, 21, 32, 1.5, finish(8, 29, ['#ccd4d6', porcelain, '#dfe5e5']));
    shape('M11 15l9-11m-6 16 12-14', 'transparent', porcelain, 2);
    box(10, 16, 2.6, 8, 1.3, '#605958');
    box(-46, 33, 92, 5, 2.5, steel(46));
    for (let i = 0; i < 5; i++) {
      const x = -45 + i * 18;
      const top = x * 0.8;
      const awning =
        'M' + top + ' -34h14.4L' + (x + 18) + ' -16a9 9 0 0 1-18 0Z';
      c.save();
      c.translate(0, 3);
      shape(awning, '#41200e32');
      c.restore();
      shape(
        awning,
        i % 2
          ? finish(x, x + 18, ['#e1d9d3', porcelain, '#e8e1dc'])
          : enamel(x, x + 18),
        '#6f4b3766',
        0.8,
      );
      shape('M' + x + ' -16h18a9 9 0 0 1-18 0Z', '#52220a20');
    }
  }
  const cargo = [
    { x: 74, y: 95, draw: website },
    { x: 91, y: 231, draw: app },
    { x: 380, y: 161, draw: store },
  ];
  return (t: number) => {
    c.save();
    c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    c.scale(c.canvas.width / 460, c.canvas.height / 330);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const phase = (t * Math.PI) / 4;
    for (let i = 0; i < 36; i++) {
      const a = i * 2.4;
      dot(
        230 + 217 * Math.cos(a),
        165 + 143 * Math.sin(a),
        1.1 + 0.6 * Math.sin(phase * 2 + i),
        i % 3 ? apricot : edge,
      );
    }
    // Hold the three arrivals before ignition. Restore the opening pose at the loop seam.
    const reset = ease((t - 6.85) / 1.05);
    const progress = cargo.map((_, i) =>
      t >= 6.85 ? 0 : ease((t - 1.05 - i * 1.12) / 1.04),
    );
    const loaded = progress.filter((p) => p === 1).length;
    const power = ease((t - 4.85) / 0.65) * (1 - ease((t - 6.5) / 0.3));
    const flight = t >= 6.85 ? 0 : Math.max(0, (t - 5.35) / 1.45) ** 2;
    const reveal = t >= 6.85 ? reset : 1;
    const y = 174 + 5 * power - 405 * flight;
    c.save();
    c.globalAlpha = Math.max(0, 1 - flight * 3) * reveal;
    c.translate(230, 269);
    c.scale(1, 0.1);
    dot(0, 0, 69, '#58280020');
    c.restore();
    c.save();
    c.translate(230 + power * Math.sin(t * 53), y);
    c.scale(1.52 * reveal, 1.52 * reveal);
    if (reveal > 0) rocket(t, power, loaded);
    c.restore();

    cargo.forEach(({ x, y, draw }, i) => {
      const p = progress[i];
      if (p === 1 || !reveal) return;
      const arc = Math.sin(p * Math.PI);
      const size = (1 - p * 0.84) * reveal;
      c.save();
      c.translate(
        x + (230 - x) * p,
        y + (148 - y) * p - arc * 33 + (1 - p) * 4 * Math.sin(phase * 2 + i),
      );
      c.rotate((1 - p) * (i === 0 ? -0.09 : 0.08) + arc * 0.3);
      c.scale(size, size);
      c.globalAlpha = 1 - ease((p - 0.92) / 0.08);
      draw();
      c.restore();
    });
    // Exhaust disperses outwards after the rocket leaves the launch pad.
    for (let i = 0; i < 26; i++) {
      const u = (t - 5.1 - (i % 7) * 0.08) / 1.45;
      if (u < 0 || u >= 1) continue;
      const side = i % 2 ? 1 : -1;
      c.globalAlpha = Math.sin(Math.PI * u) * 0.8;
      dot(
        230 + side * u * (59 + 87 * Math.abs(Math.sin(i))),
        271 - 40 * u * u + 12 * Math.sin(i * 5),
        5 + u * 24,
        i % 3 ? porcelain : '#ffce9a',
      );
    }
    c.restore();
  };
}
