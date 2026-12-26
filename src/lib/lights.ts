/** Christmas lights strung along the bottom edge of the header. */

const SVG = 'http://www.w3.org/2000/svg';
const COLORS = ['#fb9148', '#f5b83d', '#d93a2b'];
const DROOP = 13; // px the wire sags between two hooks

function node(
  name: string,
  attributes: Record<string, string | number>,
  ...children: SVGElement[]
) {
  const el = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes))
    el.setAttribute(key, String(value));
  el.append(...children);
  return el;
}

function bulb(x: number, y: number, index: number) {
  const color = index % COLORS.length;
  const swing = node(
    'g',
    { class: 'bulb' },
    node('circle', {
      class: 'glow',
      cy: 10,
      r: 17,
      fill: `url(#glow-${color})`,
    }),
    node('rect', {
      x: -2.4,
      y: -1,
      width: 4.8,
      height: 5,
      rx: 1.2,
      fill: '#4a4044',
    }),
    node('path', {
      d: 'M-2.6 4C-5.6 7-5 12.6 0 16 5 12.6 5.6 7 2.6 4Z',
      fill: COLORS[color],
    }),
    node('path', {
      d: 'M-2 6.4C-3.2 8-3 10-2 11.4',
      fill: 'none',
      stroke: '#ffffffb3',
      'stroke-width': 1.2,
      'stroke-linecap': 'round',
    }),
    // Larger than the bulb, so it is easy to brush with the pointer.
    node('circle', { class: 'touch', cy: 8, r: 15, fill: 'transparent' }),
  );
  swing.style.setProperty('--delay', `${-((index * 1.37) % 4)}s`);
  swing.addEventListener('pointerenter', (event) => {
    swing.style.setProperty('--push', event.movementX < 0 ? '1' : '-1');
    swing.classList.add('swinging');
  });
  swing.addEventListener('animationend', (event) => {
    if (event.animationName.endsWith('bulb-swing'))
      swing.classList.remove('swinging');
  });
  return node('g', { transform: `translate(${x} ${y})` }, swing);
}

export function hangLights(header: HTMLElement) {
  const svg = node('svg', { class: 'lights', 'aria-hidden': 'true' });
  header.append(svg);
  let drawn = 0;
  const observer = new ResizeObserver(() => {
    const width = header.clientWidth;
    if (!width || width === drawn) return;
    drawn = width;
    const spans = Math.max(2, Math.round(width / 148));
    const span = width / spans;
    const perSpan = Math.max(3, Math.round(span / 37));
    let wire = 'M0 0';
    const bulbs: SVGElement[] = [];
    for (let i = 0; i < spans; i++) {
      wire += `q${span / 2} ${DROOP * 2} ${span} 0`;
      for (let j = 0; j < perSpan; j++) {
        const t = (j + 0.5) / perSpan;
        bulbs.push(
          bulb((i + t) * span, 4 * DROOP * t * (1 - t), i * perSpan + j),
        );
      }
    }
    const glows = COLORS.map((color, i) =>
      node(
        'radialGradient',
        { id: `glow-${i}` },
        node('stop', { offset: 0, 'stop-color': color, 'stop-opacity': 0.6 }),
        node('stop', { offset: 1, 'stop-color': color, 'stop-opacity': 0 }),
      ),
    );
    svg.setAttribute('viewBox', `0 0 ${width} 40`);
    svg.replaceChildren(
      node('defs', {}, ...glows),
      node('path', {
        d: wire,
        fill: 'none',
        stroke: '#6b6064',
        'stroke-width': 1.3,
      }),
      ...bulbs,
    );
  });
  observer.observe(header);
  return () => {
    observer.disconnect();
    svg.remove();
  };
}
