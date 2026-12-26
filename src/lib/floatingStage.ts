export function floatingStage(
  canvas: HTMLCanvasElement,
  create: (ctx: CanvasRenderingContext2D) => ((seconds: number) => void)[],
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scenes = create(ctx);
  let current = 0,
    previous = 0,
    previousTime = 0,
    lastTime = 0;
  return (index: number, seconds: number, running: boolean) => {
    if (index !== current) {
      previous = running ? current : index;
      previousTime = lastTime;
      current = index;
    }
    lastTime = seconds;
    const mix = previous !== current ? Math.min(1, seconds / 0.52) : 1;
    if (mix === 1) previous = current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const draw = (i: number, t: number, alpha: number, offset: number) => {
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(4, 4);
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.globalAlpha = alpha * alpha * (3 - 2 * alpha);
      ctx.translate(0, offset + 3 * Math.sin(t * 1.65));
      scenes[i](t);
      ctx.restore();
    };
    if (mix < 1) draw(previous, previousTime + seconds, 1 - mix, -14 * mix);
    draw(index, running ? seconds : seconds || 2, mix, 14 * (1 - mix));
  };
}
