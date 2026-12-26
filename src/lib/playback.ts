// One clock keeps the illustrated scene, selected button and timer in sync.
export function playback(
  root: HTMLElement,
  count: number,
  duration: number,
  draw?: (index: number, seconds: number) => void,
) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = root.querySelector<HTMLButtonElement>('[data-playback]')!;
  const choices = root.querySelectorAll<HTMLButtonElement>('[data-choice]');
  const panels = root.querySelectorAll<HTMLElement>('[data-panel]');
  let index = 0,
    elapsed = 0,
    last = 0,
    frame = 0,
    paused = motion.matches,
    visible = false;
  function paint() {
    draw?.(index, elapsed / 1000);
    if (choices.length)
      choices[index].style.setProperty(
        '--progress',
        String(elapsed / duration),
      );
  }
  function select(next: number) {
    index = next;
    elapsed = 0;
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      button.style.removeProperty('--progress');
    });
    panels.forEach((panel, i) =>
      panel.classList.toggle('current', i === index),
    );
    paint();
  }
  function tick(now: number) {
    if (now - last < 32) {
      frame = requestAnimationFrame(tick);
      return;
    }
    if (last) elapsed += Math.min(100, now - last);
    last = now;
    if (elapsed >= duration) select((index + 1) % count);
    else paint();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const playing = visible && !paused && !document.hidden;
    root.style.setProperty('--play-state', playing ? 'running' : 'paused');
    toggle.classList.toggle('paused', paused);
    toggle.setAttribute(
      'aria-label',
      (paused ? toggle.dataset.play : toggle.dataset.pause)!,
    );
    if (playing) frame = requestAnimationFrame(tick);
    else paint();
  }
  choices.forEach((choice, i) =>
    choice.addEventListener('click', () => select(i)),
  );
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.2;
      sync();
    },
    { threshold: 0.2 },
  ).observe(root);
  select(0);
  root.classList.add('ready');
  sync();
}
