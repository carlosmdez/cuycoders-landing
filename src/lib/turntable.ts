const depth = 26;
const layers = 26;
const scale = 4;
const tilt = -0.2;

const ease = (n: number) => {
  const t = Math.max(0, Math.min(1, n));
  return t * t * (3 - 2 * t);
};

/**
 * Gives a flat drawing real thickness and turns it under a studio light.
 * Every scene enters and leaves edge-on, so one object becomes the next.
 */
export function turntable(
  canvas: HTMLCanvasElement,
  scenes: (ctx: CanvasRenderingContext2D) => ((seconds: number) => void)[],
  duration: number,
) {
  const ctx = canvas.getContext('2d');
  const layer = () => {
    const el = document.createElement('canvas');
    el.width = canvas.width;
    el.height = canvas.height;
    return el.getContext('2d');
  };
  const face = layer(),
    side = layer();
  if (!ctx || !face || !side) return;
  const { width, height } = canvas;
  const draw = scenes(face);

  return (index: number, seconds: number, running: boolean) => {
    face.clearRect(0, 0, width, height);
    face.save();
    face.translate(width / 2, height / 2);
    face.scale(scale, scale);
    face.lineCap = face.lineJoin = 'round';
    draw[index](seconds);
    face.restore();
    // The sides keep the material of the front, in shade.
    side.globalCompositeOperation = 'copy';
    side.drawImage(face.canvas, 0, 0);
    side.globalCompositeOperation = 'source-atop';
    side.fillStyle = '#0c0c0e94';
    side.fillRect(0, 0, width, height);

    const quarter = Math.PI / 2;
    const drift = -0.5 + seconds / duration;
    const enter = 1 - ease(seconds / 1.1);
    const leave = ease((seconds - duration + 0.7) / 0.7);
    let yaw = drift * 1.6;
    yaw += (-quarter - yaw) * enter + (quarter - yaw) * leave;
    // A paused object always rests facing the visitor.
    if (!running) yaw = Math.max(-0.5, Math.min(0.5, yaw));
    const cos = Math.max(0.001, Math.cos(yaw)),
      sin = Math.sin(yaw);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i <= layers; i++) {
      const z = (i / layers - 0.5) * depth * scale;
      ctx.setTransform(
        cos,
        sin * Math.sin(tilt),
        0,
        Math.cos(tilt),
        width / 2 + z * sin,
        height / 2 - z * cos * Math.sin(tilt),
      );
      ctx.drawImage(
        (i === layers ? face : side).canvas,
        -width / 2,
        -height / 2,
      );
    }
    // A soft reflection sweeps across as the object turns.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-atop';
    const x = width * (0.5 + yaw * 0.75);
    const sheen = ctx.createLinearGradient(x - 190, 0, x + 190, 130);
    sheen.addColorStop(0, '#ffffff00');
    sheen.addColorStop(0.5, '#ffffff4d');
    sheen.addColorStop(1, '#ffffff00');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  };
}
