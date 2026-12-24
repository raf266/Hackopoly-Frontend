// Profile badges drawn in the same rubber-hose sticker style as the player tokens (art.js):
// thick black outlines, cream bodies, one accent colour ('currentColor') with a halftone dot texture,
// all inside a cream sticker border. Each is drawn centred on (0,0), about 100 units across.
const K = '#111', CR = '#fbf4e2';
const ol = `stroke="${K}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const C = (d) => `<path d="${d}" fill="${CR}" ${ol}/>`;                       // cream shape
const A = (d) => `<path d="${d}" fill="currentColor"/><path d="${d}" fill="url(#hk-bdots)"/><path d="${d}" fill="none" ${ol}/>`; // accent + halftone
const L = (d, w = 3.2) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tube = (d, w, f = CR) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 6.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// a circle as a path, so it can go through C() and A()
const circ = (r, cx = 0, cy = 0) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
// a five-pointed star
const star = (R, r, cx = 0, cy = 0) => 'M' + Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R;
  return `${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
}).join('L') + 'z';

const BADGES = {
  // First match: a die, mid-roll
  die: ['#3d9be0', `<g transform="rotate(-12)">`
    + A('M-24-26h52q6 0 6 6v52q0 6-6 6h-52q-6 0-6-6v-52q0-6 6-6z')
    + C('M-28-32h52q6 0 6 6v52q0 6-6 6h-52q-6 0-6-6v-52q0-6 6-6z')
    + `<g fill="${K}">${[[-16, -20], [12, -20], [-2, -6], [-16, 8], [12, 8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g></g>`],
  // First blood: a medal on a ribbon
  medal: ['#ff3b57', A('M-26-46h15l13 32h-15z') + A('M11-46h15l-13 32h-15z')
    + C(circ(26, 0, 12)) + A(circ(17, 0, 12)) + C(star(11, 4.6, 0, 12))],
  // Flag hunter: a flag planted on a hill
  flag: ['#5fbf3a', C('M-42 44q22-18 44-18t40 18z')
    + tube('M-20 34V-38', 4) + C(circ(5, -20, -44))
    + A('M-17-38q14-6 26 0t26 0l-8 14 8 14q-14 6-26 0t-26 0z')],
  // Veteran: a shield with three chevrons
  shield: ['#f08a1c', C('M0-46l34 10v22q0 36-34 54q-34-18-34-54v-22z')
    + [-28, -12, 4].map((y) => A(`M-20 ${y}l20 12 20-12v9l-20 12-20-12z`)).join('')],
  // Champion: a crown with jewels
  crown: ['#ffc53d', A('M-34 20l-6-42 22 18 18-30 18 30 22-18-6 42z')
    + C('M-34 18h68v16h-68z') + C(circ(5, -40, -24)) + C(circ(5, 0, -36)) + C(circ(5, 40, -24))
    + `<g fill="${K}"><circle cx="-18" cy="26" r="3.4"/><circle cy="26" r="3.4"/><circle cx="18" cy="26" r="3.4"/></g>`],
  // Sharpshooter: a target with an arrow in the bullseye
  target: ['#9b6cff', A(circ(36, -4, 6)) + C(circ(25, -4, 6)) + A(circ(14, -4, 6)) + C(circ(5, -4, 6))
    + L('M-4 6 34-32', 4.4) + A('M28-30l4-16 6 10 10 6-16 4z')],
};

const DEFS = `<defs><pattern id="hk-bdots" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.25" cy="2.25" r="1.05" fill="#000" opacity=".28"/></pattern><filter id="hk-bstk" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="${CR}"/><feComposite in2="d" operator="in" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;

export const BADGE_KEYS = Object.keys(BADGES);
// a badge drawing as a whole svg string
export const badgeSvg = (k) => {
  const [colour, d] = BADGES[k];
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">${DEFS}<g color="${colour}" transform="scale(.72)" filter="url(#hk-bstk)">${d}</g></svg>`;
};
