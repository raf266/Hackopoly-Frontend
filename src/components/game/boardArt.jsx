/* eslint-disable react-refresh/only-export-components -- drawings only, no state to hot-reload */
// Flat illustrations for the board, from the sketch: one per server, plus the four corners.
// All drawn on a 120 × 80 canvas with thick dark outlines.

const O = { stroke: '#0a0f0c', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }
const INK = '#0a0f0c'

// category colour of each square, same as the board mockup
export const BAND = ['#e0353d', '#1f6fe0', '#f08a1c', '#7b3fe4', '#13a05a', '#d9408f', '#00a6b8', '#c9a50e', '#e0353d', '#5b6170']

function Art({ children, label }) {
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

// 0 · Email Server · phishing: a hook through the envelope
const email = (
  <Art label="An email on a fishing hook">
    <rect x="22" y="26" width="64" height="44" rx="4" fill="#fff" {...O} />
    <path d="M22 28 L54 52 L86 28" fill="none" {...O} />
    <path d="M96 0 V42 a10 10 0 0 1 -20 0 V35" fill="none" stroke="#7b5cff" strokeWidth="5" strokeLinecap="round" />
    <path d="M76 35 l-5 6" stroke="#7b5cff" strokeWidth="5" strokeLinecap="round" />
  </Art>
)

// 1 · Web Server · a bug in the browser
const web = (
  <Art label="A bug inside a browser window">
    <rect x="16" y="10" width="88" height="60" rx="7" fill="#fff" />
    <path d="M23 10 h74 a7 7 0 0 1 7 7 v7 H16 v-7 a7 7 0 0 1 7 -7z" fill="#1f6fe0" />
    <rect x="16" y="10" width="88" height="60" rx="7" fill="none" {...O} />
    <path d="M16 24 H104" {...O} />
    <circle cx="25" cy="17" r="2.5" fill="#fff" /><circle cx="33" cy="17" r="2.5" fill="#fff" /><circle cx="41" cy="17" r="2.5" fill="#fff" />
    <path d="M50 44 l-10 -4 M49 52 h-11 M50 59 l-9 5 M70 44 l10 -4 M71 52 h11 M70 59 l9 5 M57 30 l-4 -5 M63 30 l4 -5" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="60" cy="50" rx="11" ry="13" fill="#ff3b57" {...O} />
    <path d="M60 38 V62" stroke={INK} strokeWidth="2" />
    <circle cx="60" cy="34" r="6" fill={INK} />
  </Art>
)

// 2 · Workstation · digital forensics: crime-scene tape across the screen
const workstation = (
  <Art label="A computer behind crime scene tape">
    <path d="M52 56 h16 v8 h10 v6 H42 v-6 h10z" fill="#3a4654" {...O} />
    <rect x="22" y="8" width="76" height="48" rx="5" fill="#1e2a36" {...O} />
    <g fill="none" stroke="#6cc5f0" strokeWidth="2">
      <path d="M52 40 a9 9 0 0 1 16 0" /><path d="M47 42 a14 14 0 0 1 26 0" /><path d="M42 44 a19 19 0 0 1 36 0" />
    </g>
    <g transform="rotate(-14 60 36)">
      <rect x="-6" y="28" width="132" height="14" fill="#ffd400" {...O} />
      <text x="60" y="38.5" fontSize="8" fontWeight="900" textAnchor="middle" fill={INK} fontFamily="Montserrat, Arial, sans-serif">CRIME SCENE · DO NOT CROSS</text>
    </g>
  </Art>
)

// 3 · Database · cryptography: stacked disks with a padlock
const database = (
  <Art label="A database with a padlock">
    {[52, 36, 20].map((y) => (
      <g key={y}>
        <path d={`M34 ${y} v12 a26 7 0 0 0 52 0 v-12`} fill="#b79cff" {...O} />
        <ellipse cx="60" cy={y} rx="26" ry="7" fill="#d9ccff" {...O} />
      </g>
    ))}
    <path d="M79 46 v-5 a7 7 0 0 1 14 0 v5" fill="none" {...O} />
    <rect x="74" y="46" width="24" height="19" rx="3" fill="#ffc53d" {...O} />
    <circle cx="86" cy="54" r="2.5" fill={INK} />
  </Art>
)

// 4 · Dark Market · OSINT: the spy in the hat, with a magnifying glass
const market = (
  <Art label="A spy in a hat with a magnifying glass">
    <path d="M40 38 h32 v14 a16 16 0 0 1 -32 0z" fill="#f4f0e6" {...O} />
    <ellipse cx="49" cy="45" rx="4.5" ry="2.6" fill={INK} />
    <ellipse cx="63" cy="45" rx="4.5" ry="2.6" fill={INK} />
    <path d="M38 34 L44 10 Q56 4 68 10 L74 34z" fill="#15181c" {...O} />
    <path d="M42 26 H70" stroke="#f4f0e6" strokeWidth="4" />
    <ellipse cx="56" cy="35" rx="34" ry="6" fill="#15181c" {...O} />
    <path d="M99 60 l11 11" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <circle cx="91" cy="52" r="11" fill="#bfe6ff" {...O} />
    <path d="M86 48 a6 6 0 0 1 6 -3" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </Art>
)

// 5 · Firewall · networking: a brick wall on fire
const firewall = (
  <Art label="A brick wall on fire">
    <path d="M14 40 C12 26 24 24 22 10 C32 18 36 26 34 36 C38 26 44 20 42 4 C56 14 58 26 56 38 C60 28 68 24 66 10 C78 20 80 28 78 38 C82 30 88 26 90 16 C100 26 104 34 104 40z" fill="#ff9d2e" {...O} />
    <path d="M30 40 C28 32 34 28 33 22 C40 28 42 34 40 40z M58 40 C56 32 60 28 60 20 C68 28 70 34 66 40z M84 40 C82 34 86 30 88 26 C94 32 94 36 92 40z" fill="#ffd400" />
    <rect x="12" y="36" width="96" height="36" fill="#c8582a" {...O} />
    <path d="M12 48 H108 M12 60 H108 M30 36 V48 M54 36 V48 M78 36 V48 M100 36 V48 M42 48 V60 M66 48 V60 M90 48 V60 M30 60 V72 M54 60 V72 M78 60 V72 M100 60 V72" stroke={INK} strokeWidth="2" opacity=".55" />
  </Art>
)

// 6 · Cloud Server · a cloud with pixel sparks
const cloud = (
  <Art label="A cloud">
    <path d="M28 64 a16 16 0 0 1 2 -31 a20 20 0 0 1 37 -8 a16 16 0 0 1 26 14 a13 13 0 0 1 -2 25z" fill="#fff" {...O} />
    <path d="M38 56 h40" stroke="#d6e4f0" strokeWidth="5" strokeLinecap="round" />
    <path d="M58 40 h14" stroke="#d6e4f0" strokeWidth="5" strokeLinecap="round" />
    <rect x="10" y="18" width="5" height="5" fill="#6cc5f0" /><rect x="102" y="12" width="5" height="5" fill="#6cc5f0" /><rect x="108" y="28" width="4" height="4" fill="#7dff6c" />
  </Art>
)

// 7 · SOC · log analysis: logs, a chart and an alert badge
const soc = (
  <Art label="A security dashboard with an alert">
    <path d="M52 64 h16 v6 H52z" fill="#3a4654" {...O} />
    <rect x="14" y="8" width="92" height="56" rx="5" fill="#0e1b2a" {...O} />
    <rect x="22" y="16" width="40" height="3" fill="#b2ec2f" /><rect x="22" y="23" width="30" height="3" fill="#b2ec2f" opacity=".7" />
    <rect x="22" y="30" width="44" height="3" fill="#b2ec2f" opacity=".7" /><rect x="22" y="37" width="26" height="3" fill="#ff3b57" />
    <rect x="22" y="44" width="36" height="3" fill="#b2ec2f" opacity=".7" />
    <rect x="70" y="40" width="7" height="16" fill="#6cc5f0" /><rect x="80" y="28" width="7" height="28" fill="#ff3b57" /><rect x="90" y="46" width="7" height="10" fill="#6cc5f0" />
    <circle cx="102" cy="12" r="9" fill="#ff3b57" {...O} />
    <path d="M102 7 v6" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><circle cx="102" cy="17" r="1.6" fill="#fff" />
  </Art>
)

// 8 · Data Center · two server racks with blinking lights
const datacenter = (
  <Art label="Two server racks">
    <path d="M12 73 H108" {...O} />
    {[26, 64].map((x) => (
      <g key={x}>
        <rect x={x} y="8" width="30" height="64" rx="3" fill="#2b3440" {...O} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={x + 4} y={14 + i * 11} width="22" height="7" rx="1" fill="#1a2028" />
            <circle cx={x + 21} cy={17.5 + i * 11} r="1.8" fill={(i + x) % 2 ? '#b2ec2f' : '#ffc53d'} />
          </g>
        ))}
      </g>
    ))}
  </Art>
)

// 9 · Headquarters · the tower with a red beacon
const hq = (
  <Art label="The headquarters tower">
    <rect x="22" y="40" width="18" height="32" fill="#50566a" {...O} />
    <rect x="80" y="40" width="18" height="32" fill="#50566a" {...O} />
    <path d="M60 16 V3" {...O} />
    <circle cx="60" cy="4" r="3.5" fill="#ff3b57" />
    <rect x="40" y="16" width="40" height="56" fill="#3a3f4b" {...O} />
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
      <rect key={`${r}${c}`} x={46 + c * 11} y={22 + r * 9} width="6" height="6" fill={(r + c) % 3 ? '#ffd76a' : '#1f232b'} />
    )))}
    <rect x="55" y="60" width="10" height="12" fill="#1f232b" />
  </Art>
)

export const TILE_ART = [email, web, workstation, database, market, firewall, cloud, soc, datacenter, hq]

// ---------- corners: decoration round the loop, nobody lands on them ----------
export const CORNERS = [
  {
    key: 'start', name: 'Start', note: 'GO', row: 1, col: 1,
    art: (
      <Art label="A hooded hacker by a GO sign">
        <path d="M24 76 C24 42 34 16 54 16 C74 16 84 42 84 76z" fill="#3d4654" {...O} />
        <ellipse cx="54" cy="46" rx="15" ry="18" fill={INK} />
        <rect x="45" y="44" width="6" height="3" fill="#fff" /><rect x="58" y="44" width="6" height="3" fill="#fff" />
        <rect x="82" y="8" width="32" height="18" rx="3" fill="#b2ec2f" {...O} />
        <text x="98" y="21.5" fontSize="12" textAnchor="middle" fill={INK} fontFamily="Silkscreen, monospace">GO</text>
        <path d="M98 26 V40 M92 34 l6 6 6 -6" fill="none" {...O} />
      </Art>
    ),
  },
  {
    key: 'quarantine', name: 'Quarantine', note: 'Just visiting', row: 1, col: 5,
    art: (
      <Art label="A locked cage">
        <rect x="26" y="18" width="68" height="54" rx="4" fill="#1d2a22" {...O} />
        <path d="M38 18 V72 M50 18 V72 M70 18 V72 M82 18 V72" stroke="#9fd65c" strokeWidth="3" />
        <path d="M54 42 v-5 a6 6 0 0 1 12 0 v5" fill="none" {...O} />
        <rect x="51" y="42" width="18" height="15" rx="3" fill="#ffc53d" {...O} />
      </Art>
    ),
  },
  {
    key: 'alert', name: 'Alert', note: 'Draw a card', row: 4, col: 5,
    art: (
      <Art label="A warning sign">
        <rect x="70" y="14" width="30" height="42" rx="4" fill="#fff" {...O} transform="rotate(12 85 35)" />
        <path d="M54 10 L92 72 H16z" fill="#ffb020" {...O} />
        <rect x="51" y="32" width="6" height="22" fill={INK} />
        <circle cx="54" cy="62" r="3.5" fill={INK} />
      </Art>
    ),
  },
  {
    key: 'breach', name: 'Breach', note: 'Danger zone', row: 4, col: 1,
    art: (
      <Art label="A cracked shield">
        <path d="M60 6 L92 16 V38 C92 56 78 66 60 74 C42 66 28 56 28 38 V16z" fill="#ff3b57" {...O} />
        <path d="M62 10 L54 30 L66 38 L56 58" fill="none" {...O} />
        <rect x="100" y="12" width="6" height="6" fill="#ff3b57" /><rect x="108" y="24" width="4" height="4" fill="#ff3b57" /><rect x="10" y="56" width="5" height="5" fill="#ff3b57" />
      </Art>
    ),
  },
]
