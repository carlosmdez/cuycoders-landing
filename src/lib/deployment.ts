import { drawGlobe } from './globe';

const orange = '#ff9e51',
  cream = '#fff4e8',
  lilac = '#c3b3ff',
  ink = '#211e27';
const ease = (n: number) => {
  const u = Math.max(0, Math.min(1, n));
  return u * u * (3 - 2 * u);
};
export function deployment(c: CanvasRenderingContext2D, es: boolean) {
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

  function rocket(t: number, power: number) {
    const length = 27 + 29 * power + 3 * Math.sin(t * 19);
    // Keep the exhaust narrow so it doesn't obscure the preview.
    for (let i = 0; i < 18; i++) {
      const u = (t * 1.6 + i * 0.618) % 1;
      const y = 55 + u * (length + 26);
      const x = Math.sin(i * 41) * (6 + u * 13);
      c.globalAlpha = 1 - u;
      box(x, y, 2, 4, 1, i % 2 ? orange : cream);
    }
    c.globalAlpha = 1;
    shape(`M-11 52 Q-13 65 0 ${54 + length} Q13 65 11 52Z`, orange);
    shape(`M-6 52 Q-7 62 0 ${54 + length * 0.62} Q7 62 6 52Z`, cream);
    shape('M-13 37H13L17 52Q0 56-17 52Z', '#736b80', ink, 2.6);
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
    shape('M0-82C16-51 24-8 5 45H35V-82Z', '#dfd9e8');
    shape('M-32 23Q0 31 32 23V45H-32Z', orange);
    shape('M-32 32Q0 40 32 32V45H-32Z', '#d96127');
    c.restore();
    shape(shell, 'transparent', ink, 2.7);
    dot(0, -20, 17.5, ink);
    dot(0, -20, 15, orange);
    dot(0, -20, 11.6, ink);
    dot(0, -20, 9.3, '#514778');
    shape('M-7-19Q-6-26 1-27', 'transparent', '#e4dbff', 3);
    for (const x of [-5, 0, 5]) box(x - 1.1, 9, 2.2, 7, 1.1, '#635c6e');
  }
  return (t: number) => {
    c.save();
    c.clearRect(0, 0, 920, 660);
    c.scale(2, 2);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    const lift = ease((t - 1.5) / 3);
    const departure = ease((t - 6.6) / 1.05);
    const scale = 1 - departure + ease((t - 8) / 0.95);
    const flight = t < 8 ? lift + departure * 0.84 : 0;
    const live = ease((t - 2.8) / 0.65) - ease((t - 7.7) / 0.65);
    const phase = (t * Math.PI * 2) / 9;
    for (let i = 0; i < 42; i++) {
      const a = i * 2.4;
      const x = 228 + 219 * Math.cos(a),
        y = 172 + 143 * Math.sin(a);
      const size = 1.5 + 1.2 * Math.sin(phase * 2 + i);
      box(x, y, size, size, 0.4, [orange, '#9885ce', '#5d526d'][i % 3]);
    }
    c.save();
    c.translate(212, 184 + 4 * Math.sin(phase));
    c.rotate(-0.048);
    box(-168, -111, 336, 218, 18, '#292630');
    box(-166, -68, 332, 1, 0, '#ffffff30');
    [orange, cream, lilac].forEach((color, i) =>
      dot(-147 + i * 14, -89, 4, color),
    );
    box(-92, -102, 178, 26, 13, '#17141cbf');
    c.font = '500 15px system-ui';
    c.textAlign = 'center';
    c.globalAlpha = 1 - live;
    c.fillStyle = cream;
    c.fillText(es ? 'Vista previa' : 'Preview', -3, -84);
    // Preview code resolves into a live page with a secured address.
    shape('M-129 -39l-11 10 11 10m28-20 11 10-11 10', 'transparent', lilac, 4);
    shape('M-111 -42l-8 26', 'transparent', orange, 4);
    for (let i = 0; i < 6; i++) {
      const x = -139 + (i % 3) * 13,
        y = 2 + i * 14;
      box(x, y, 34 + (i % 2) * 21, 6, 3, [orange, lilac, cream][i % 3]);
      box(
        x + 44 + (i % 2) * 21,
        y,
        (42 + (i % 3) * 25) * (0.75 + 0.24 * Math.sin(phase + i)),
        6,
        3,
        '#a597c7',
      );
    }
    c.globalAlpha = live;
    box(-67, -91, 11, 9, 2, '#b4e7c9');
    shape('M-65-91v-3a3.5 3.5 0 0 1 7 0v3', 'transparent', '#b4e7c9', 1.8);
    c.fillStyle = cream;
    c.fillText(es ? 'tuapp.com' : 'yourapp.com', -4, -84);
    box(-140, -32, 38, 5, 2.5, orange);
    box(-140, -14, 136, 12, 6, cream);
    box(-140, 6, 104, 12, 6, cream);
    box(-140, 36, 119, 4, 2, '#a599b3');
    box(-140, 46, 78, 4, 2, '#a599b3');
    box(-140, 65, 76, 23, 12, orange);
    box(-121, 75, 38, 3, 2, ink);
    if (live > 0) {
      c.save();
      c.translate(-16, -48);
      c.scale(1.75, 1.75);
      drawGlobe(c, t - 3);
      c.restore();
    }
    c.restore();
    c.save();
    c.translate(
      284 + 77 * flight + 3 * Math.cos(phase * 3),
      142 - 63 * flight + 4 * Math.sin(phase * 3),
    );
    c.rotate(0.65 + 0.18 * flight);
    if (scale > 0) {
      c.scale(scale, scale);
      rocket(t, Math.sin(Math.PI * lift));
    }
    c.restore();
    if (live > 0) {
      c.save();
      c.globalAlpha = live;
      c.translate(350, 262);
      c.scale(live, live);
      dot(0, 0, 29, ink);
      dot(0, 0, 25, '#bce5cc');
      shape('M-11 0l8 8 15-17', 'transparent', ink, 5);
      c.restore();
    }
    c.restore();
  };
}
