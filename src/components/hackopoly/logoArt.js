// The Hackopoly badge: a black disc with HACKOPOLY running round it in lime,
// and in the moss middle a red flag wearing the bandit mask, drawn in the same crayon style as the cast.
// Plain markup (no JSX) so the same drawing is used in the navbar and written out as the favicon.
const INK = '#0a0f0c', LIME = '#b2ec2f', MOSS = '#28925b', MINT = '#e0fac0', RED = '#e8244f', DARK_RED = '#b3123a'

// The flag (class logo__flag) waves and the pupils (class logo__pupil) follow the mouse: see Logo.jsx and Logo.css.
// p: a prefix for the filter ids, so two badges on one page don't clash
export function logoMarkup(p = 'hl') {
  const ring = 'HACKOPOLY • '.repeat(3)
  const eye = (x) =>
    `<path d="M${x - 11} 84Q${x} 74 ${x + 11} 84Q${x} 92 ${x - 11} 84Z" fill="#fff"/>` +
    `<path class="logo__pupil" d="M${x} 78.5V89" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Hackopoly">
<defs>
  <filter id="${p}-grain" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="5" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.4 2.3" result="a"/>
    <feComposite in="SourceGraphic" in2="a" operator="in"/>
  </filter>
  <filter id="${p}-wobble" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <path id="${p}-ring" d="M100 172A72 72 0 1 1 100.01 172"/>
</defs>
<circle cx="100" cy="100" r="98" fill="${INK}"/>
<circle cx="100" cy="100" r="96" fill="none" stroke="#2a2f2c" stroke-width="3" filter="url(#${p}-grain)"/>
<text font-family="Montserrat, 'Arial Black', sans-serif" font-weight="900" font-size="22" fill="${LIME}" filter="url(#${p}-wobble)">
  <textPath href="#${p}-ring" textLength="450" lengthAdjust="spacing">${ring}</textPath>
</text>
<g filter="url(#${p}-wobble)">
  <circle cx="100" cy="100" r="56" fill="${MOSS}"/>
  <circle cx="100" cy="100" r="56" fill="none" stroke="${LIME}" stroke-width="3.5" filter="url(#${p}-grain)"/>
  <rect x="66" y="46" width="9" height="104" rx="4.5" fill="${MINT}" filter="url(#${p}-grain)"/>
  <circle cx="70.5" cy="47" r="6" fill="${MINT}" filter="url(#${p}-grain)"/>
  <g class="logo__flag">
  <path d="M77 62Q96 56 112 62T140 61V114Q124 109 110 114T77 116Z" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M122 66l14-4M124 72l13-3M126 98l11-3M124 104l13-4M128 110l9-2" stroke="${DARK_RED}" stroke-width="2" stroke-linecap="round" filter="url(#${p}-grain)"/>
  <path d="M76 75Q108 71 142 76V93Q108 89 76 92Z" fill="${INK}"/>
  <path d="M141 80l13-9l-1 10zM141 86l12 7l-8 4z" fill="${INK}"/>
  ${eye(97)}${eye(123)}
  <path d="M92 104h10M106 105h10" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  </g>
</g>
</svg>`
}
