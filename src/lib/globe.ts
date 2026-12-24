import { orange, ink, porcelain } from './motionPalette';
import { land } from './land';
const radians = Math.PI / 180;
const radius = 37;
function position(lat: number, lon: number) {
  const r = Math.cos(lat * radians);
  return {
    x: r * Math.sin(lon * radians),
    y: Math.sin(lat * radians),
    z: r * Math.cos(lon * radians),
  };
}
// Space the dots evenly along each parallel, including near the poles.
const dots = land.flatMap(([lat, ...edges]) => {
  const row = [];
  const spacing = 2 / Math.cos(lat * radians);
  for (let i = 0; i < edges.length; i += 2) {
    for (
      let lon = Math.ceil(edges[i] / spacing) * spacing;
      lon < edges[i + 1];
      lon += spacing
    )
      row.push(position(lat, lon));
  }
  return row;
});
const cities = [
  position(19, -99),
  position(41, -74),
  position(51, 0),
  position(-23, -46),
  position(6, 3),
  position(14, -17),
  position(34, -118),
  position(-8, -35),
];
const routes = [
  [0, 1],
  [1, 2],
  [2, 4],
  [0, 3],
  [5, 7],
  [6, 0],
];
const tilt = 14 * radians;
const up = Math.sin(tilt),
  front = Math.cos(tilt);

export function drawGlobe(ctx: CanvasRenderingContext2D, seconds = 0) {
  const angle = (59 - 10 * seconds) * radians;
  const sin = Math.sin(angle),
    cos = Math.cos(angle);
  function project(p: ReturnType<typeof position>) {
    const depth = p.z * cos - p.x * sin;
    return {
      x: radius * (p.x * cos + p.z * sin),
      y: radius * (depth * up - p.y * front),
      z: depth * front + p.y * up,
    };
  }
  function circle(
    x: number,
    y: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.translate(56, 46);
  ctx.rotate(-0.16);
  const ocean = ctx.createRadialGradient(-16, -21, 1, 0, 0, radius);
  ocean.addColorStop(0, '#ffffff');
  ocean.addColorStop(0.65, '#fffcfa');
  ocean.addColorStop(0.95, '#ffe5ce');
  ocean.addColorStop(1, '#ffbd86');
  circle(0, 0, radius, ocean);
  // Meridians turn with the continents. Only draw their visible arcs.
  ctx.beginPath();
  for (let lon = -180; lon < 180; lon += 30) {
    let visible = false;
    for (let lat = -90; lat <= 90; lat += 3) {
      const { x, y, z } = project(position(lat, lon));
      if (z > 0) {
        if (visible) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      visible = z > 0;
    }
  }
  ctx.strokeStyle = '#ef8e483d';
  ctx.lineWidth = 0.15;
  ctx.stroke();
  const light = ctx.createLinearGradient(-22, -25, 22, 28);
  light.addColorStop(0, '#736d70');
  light.addColorStop(0.55, ink);
  light.addColorStop(1, '#151315');
  ctx.fillStyle = light;
  ctx.beginPath();
  for (const p of dots) {
    const { x, y, z } = project(p);
    if (z <= 0) continue;
    const size = 0.23 + 0.29 * z;
    ctx.moveTo(x + size, y);
    ctx.arc(x, y, size, 0, Math.PI * 2);
  }
  ctx.fill();
  const nodes = cities.map(project);
  for (const [i, j] of routes) {
    const a = nodes[i],
      b = nodes[j];
    if (a.z <= 0 || b.z <= 0) continue;
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const cx = (a.x + b.x) / 2 + dy * 0.32,
      cy = (a.y + b.y) / 2 - dx * 0.32;
    const color = i % 2 ? '#ff9238' : orange;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cx, cy, b.x, b.y);
    ctx.lineWidth = 0.38;
    ctx.strokeStyle = color;
    ctx.stroke();
    const t = (seconds * 0.64 + i * 0.23) % 1,
      u = 1 - t;
    const x = u * u * a.x + 2 * u * t * cx + t * t * b.x,
      y = u * u * a.y + 2 * u * t * cy + t * t * b.y;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 2.7);
    glow.addColorStop(0, color);
    glow.addColorStop(1, color + '00');
    circle(x, y, 2.7, glow);
    circle(x, y, 0.65, porcelain);
  }
  for (const { x, y, z } of nodes) {
    if (z <= 0) continue;
    circle(x, y, 1.8, '#ff9d4d55');
    circle(x, y, 1, orange);
    circle(x, y, 0.55, porcelain);
  }
  // Only the near half of the satellite trail crosses the globe.
  ctx.rotate(-0.28);
  ctx.beginPath();
  ctx.ellipse(0, 0, 49, 14, 0, -0.48, Math.PI + 0.48);
  ctx.strokeStyle = orange;
  ctx.lineWidth = 0.32;
  ctx.stroke();
  const orbit = seconds * 1.4;
  for (const offset of [0, Math.PI]) {
    const a = orbit + offset;
    const x = 49 * Math.cos(a),
      y = 14 * Math.sin(a);
    if (y < 0 && Math.hypot(x, y) < radius) continue;
    circle(x, y, 2.6, '#ff9d4d45');
    circle(x, y, 1.25, orange);
    circle(x, y, 0.65, porcelain);
  }
}
