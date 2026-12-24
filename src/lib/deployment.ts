import { orange, apricot, ink, edge, porcelain } from './motionPalette';
const ease = (n: number) => {
  const u = Math.max(0, Math.min(1, n));
  return u * u * (3 - 2 * u);
};
export function deployment(c: CanvasRenderingContext2D) {
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: string,
  ) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  }
  function dot(x: number, y: number, r: number, color: string) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function shape(path: string, fill: string, stroke?: string, width = 2) {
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
    shape('M-13 37H13L17 52Q0 56-17 52Z', ink, ink, 2.6);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      shape(
        'M21 -3C41 11 48 31 45 51Q44 56 40 52Q29 40 15 37Z',
        '#f98c42',
        ink,
        2.7,
      );
      shape('M23 12Q35 25 40 43L17 34Z', '#d96127');
      c.restore();
    }
    // Single rounded shell with a shaded flank and a band above the engine.
    const shell =
      'M-4-78Q0-82 4-78C28-55 35-10 21 38Q0 45-21 38C-35-10-28-55-4-78Z';
    shape(shell, '#fffaf2');
    c.save();
    c.clip(new Path2D(shell));
    shape('M0-82C16-51 24-8 5 45H35V-82Z', '#ffddbb');
    shape('M-32 23Q0 31 32 23V45H-32Z', orange);
    shape('M-32 32Q0 40 32 32V45H-32Z', '#d96127');
    c.restore();
    shape(shell, 'transparent', ink, 2.7);
    dot(0, -17, 20, ink);
    dot(0, -17, 17, orange);
    dot(0, -17, 14, ink);
    shape('M-9 -20Q-7 -26 0 -27', 'transparent', '#ffffff80', 2.3);
    if (loaded === 3) shape('M-7 -17l5 5 10-11', 'transparent', porcelain, 3);
    for (let i = 0; i < 3; i++)
      dot((i - 1) * 8, 12, 2.6, i < loaded ? orange : '#c6bec0');
  }

  function website() {
    box(-49, -34, 98, 68, 9, ink);
    box(-47, -20, 94, 52, 7, porcelain);
    [orange, apricot, porcelain].forEach((color, i) =>
      dot(-40 + i * 7, -27, 2, color),
    );
    box(-39, -8, 38, 5, 2, ink);
    box(-39, 2, 29, 3, 1.5, '#b6afb2');
    box(-39, 13, 22, 9, 4.5, orange);
    dot(23, 6, 16, apricot);
    shape('M10 14l10-12 6 6 6-8 8 14Z', orange);
  }
  function app() {
    box(-25, -45, 50, 90, 10, ink);
    box(-22, -42, 44, 84, 8, porcelain);
    box(-7, -39, 14, 4, 2, ink);
    dot(0, -15, 12, orange);
    shape('M0 -22v7l5 3', 'transparent', ink, 2.5);
    for (let i = 0; i < 2; i++) {
      box(-16, 3 + i * 12, 32, 9, 4, i ? apricot : '#ede9e7');
      box(-12, 6 + i * 12, 13, 3, 1.5, ink);
    }
    box(-12, 29, 24, 6, 3, orange);
  }
  function store() {
    box(-41, -15, 82, 51, 4, ink);
    box(-38, -15, 76, 48, 3, porcelain);
    box(-31, 0, 31, 23, 3, '#ffdfbd');
    box(7, 0, 23, 34, 3, ink);
    dot(12, 18, 1.8, apricot);
    box(-46, 33, 92, 5, 2.5, ink);
    for (let i = 0; i < 5; i++) {
      const x = -45 + i * 18;
      const top = x * 0.8;
      shape(
        `M${top} -34h14.4L${x + 18} -16a9 9 0 0 1-18 0Z`,
        i % 2 ? porcelain : orange,
        ink,
        2,
      );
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
