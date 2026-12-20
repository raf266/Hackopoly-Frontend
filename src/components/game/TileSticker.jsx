// A sticker for each kind of board square, showing what is there.
// Drawn in the site's sticker style: ink outlines and flat colours on a 64 x 64 grid
// (Board.css gives them the white die-cut edge).

const INK = "#0a0f0c";

// a little skull, used on a few stickers
const skull = (x, y, fill = "#fff") => (
  <g stroke="none">
    <circle cx={x} cy={y} r="7" fill={fill} />
    <rect x={x - 3.5} y={y + 4} width="7" height="5" rx="1.5" fill={fill} />
    <circle cx={x - 2.6} cy={y} r="1.8" fill={INK} />
    <circle cx={x + 2.6} cy={y} r="1.8" fill={INK} />
  </g>
);

// what is drawn on each sticker
const DRAWINGS = {
  // ---------- territories ----------
  // Email Server: an envelope with a phishing hook
  email: (
    <>
      <rect x="5" y="18" width="44" height="32" rx="5" fill="#fff" />
      <path d="M6 21 27 37 48 21" fill="none" />
      <path d="M52 6v24a7 7 0 0 1-14 0v-4" fill="none" />
      <path d="M38 26l-3 4" fill="none" />
    </>
  ),
  // Web Server: a browser window with a skull in it
  web: (
    <>
      <rect x="6" y="10" width="52" height="44" rx="6" fill="#fff" />
      <path d="M12 10h40a6 6 0 0 1 6 6v6H6v-6a6 6 0 0 1 6-6z" fill="#1f6fe0" />
      {skull(32, 34, INK)}
      <g stroke="none" fill="#fff">
        <circle cx="29.4" cy="34" r="1.8" />
        <circle cx="34.6" cy="34" r="1.8" />
      </g>
    </>
  ),
  // Workstation: a monitor taped off as a crime scene
  workstation: (
    <>
      <path d="M27 44h10l3 9H24z" fill="#c9ccc5" />
      <path d="M18 54h28" />
      <rect x="6" y="8" width="52" height="36" rx="5" fill="#12313f" />
      <path d="M2 34 62 16v9L2 43z" fill="#ffd23f" />
      <path d="M12 35l4-1M24 31.5l4-1M36 28l4-1M48 24.5l4-1" strokeWidth="2" />
    </>
  ),
  // Database: a stack of disks
  database: (
    <>
      <path d="M12 14v34c0 4 9 8 20 8s20-4 20-8V14" fill="#b59bff" />
      <ellipse cx="32" cy="14" rx="20" ry="7" fill="#ddd2ff" />
      <path d="M12 26c0 4 9 8 20 8s20-4 20-8M12 37c0 4 9 8 20 8s20-4 20-8" fill="none" />
    </>
  ),
  // Dark Market: a hooded hacker behind a laptop
  market: (
    <>
      <path d="M32 5C18 5 11 17 11 30v16h42V30C53 17 46 5 32 5z" fill="#3a3f45" />
      <ellipse cx="32" cy="31" rx="12" ry="13" fill={INK} />
      <circle cx="27" cy="30" r="2" fill="#b2ec2f" stroke="none" />
      <circle cx="37" cy="30" r="2" fill="#b2ec2f" stroke="none" />
      <path d="M10 44h44l4 14H6z" fill="#c9ccc5" />
      {skull(32, 50, INK)}
    </>
  ),
  // Firewall: a brick wall on fire
  firewall: (
    <>
      <path d="M32 5c6 8 14 11 14 21a14 14 0 0 1-28 0c0-5 3-8 5-11 1 4 3 6 5 6-1-7 1-11 4-16z" fill="#ff9a3d" />
      <path d="M32 18c3 5 6 7 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3z" fill="#ffd23f" />
      <rect x="8" y="34" width="48" height="22" rx="2" fill="#d9563a" />
      <path d="M8 41h48M8 48h48M22 34v7M42 34v7M14 41v7M32 41v7M50 41v7M22 48v8M42 48v8" fill="none" />
    </>
  ),
  // Cloud Server: a cloud with an upload arrow
  cloud: (
    <>
      <path d="M17 46a10 10 0 0 1 0-20 13 13 0 0 1 25-4 11 11 0 0 1 5 24z" fill="#fff" />
      <path d="M32 41V30M27 34l5-5 5 5" stroke="#00a6b8" fill="none" />
    </>
  ),
  // Security Operations Center: two monitors full of graphs on a desk
  soc: (
    <>
      <path d="M17 32v8M47 32v8M4 44h56" />
      <rect x="3" y="12" width="28" height="21" rx="3" fill="#12313f" />
      <rect x="33" y="12" width="28" height="21" rx="3" fill="#12313f" />
      <path d="M7 27l5-6 4 3 5-7 6 5" stroke="#b2ec2f" strokeWidth="2.4" fill="none" />
      <path d="M37 18h10M37 23h16M37 28h7" stroke="#ff5a4a" strokeWidth="2.4" />
      <rect x="20" y="48" width="24" height="7" rx="2" fill="#c9ccc5" />
    </>
  ),
  // Data Center: a server rack with blinking lights
  datacenter: (
    <>
      <rect x="14" y="5" width="36" height="54" rx="4" fill="#2d3238" />
      <rect x="19" y="11" width="26" height="11" rx="2" fill="#454c54" />
      <rect x="19" y="27" width="26" height="11" rx="2" fill="#454c54" />
      <rect x="19" y="43" width="26" height="11" rx="2" fill="#454c54" />
      <path d="M35 16.5h6M35 32.5h6M35 48.5h6" stroke="#8a939b" strokeWidth="2" />
      <circle cx="24" cy="16.5" r="2.2" fill="#b2ec2f" stroke="none" />
      <circle cx="24" cy="32.5" r="2.2" fill="#ff2e4d" stroke="none" />
      <circle cx="24" cy="48.5" r="2.2" fill="#b2ec2f" stroke="none" />
    </>
  ),
  // Headquarters: the building, with the flag to capture on top
  hq: (
    <>
      <path d="M32 4v15" />
      <path d="M32 5h15l-4 4.5 4 4.5H32z" fill="#ff2e4d" />
      <rect x="13" y="19" width="38" height="40" rx="2" fill="#ffc53d" />
      <g fill={INK} stroke="none">
        <rect x="19" y="25" width="6" height="6" rx="1" />
        <rect x="29" y="25" width="6" height="6" rx="1" />
        <rect x="39" y="25" width="6" height="6" rx="1" />
        <rect x="19" y="35" width="6" height="6" rx="1" />
        <rect x="29" y="35" width="6" height="6" rx="1" />
        <rect x="39" y="35" width="6" height="6" rx="1" />
        <rect x="28" y="46" width="8" height="13" rx="1" />
      </g>
    </>
  ),
  // AI Core: a chip with a face (and a prompt waiting to be injected)
  ai: (
    <>
      <path d="M22 8v6M32 8v6M42 8v6M22 50v6M32 50v6M42 50v6M8 22h6M8 32h6M8 42h6M50 22h6M50 32h6M50 42h6" />
      <rect x="14" y="14" width="36" height="36" rx="5" fill="#2d3238" />
      <circle cx="25" cy="29" r="3.5" fill="#b2ec2f" />
      <circle cx="39" cy="29" r="3.5" fill="#b2ec2f" />
      <path d="M25 39q7 5 14 0" stroke="#b2ec2f" fill="none" />
    </>
  ),

  // Git Repository: the orange git diamond with a branch on it
  git: (
    <>
      <rect x="15" y="15" width="34" height="34" rx="6" fill="#f05133" transform="rotate(45 32 32)" />
      <path d="M27 21v22M27 27q0 7 10 7" stroke="#fff" fill="none" />
      <circle cx="27" cy="21" r="3.5" fill="#fff" strokeWidth="2" />
      <circle cx="27" cy="43" r="3.5" fill="#fff" strokeWidth="2" />
      <circle cx="38" cy="34" r="3.5" fill="#fff" strokeWidth="2" />
    </>
  ),

  // ---------- special squares ----------
  // GO: a masked bandit and a GO arrow
  start: (
    <>
      <circle cx="44" cy="17" r="12" fill="#fbf4e2" />
      <path d="M31 12h26v8H31z" fill={INK} />
      <circle cx="40" cy="16" r="1.8" fill="#fff" stroke="none" />
      <circle cx="48" cy="16" r="1.8" fill="#fff" stroke="none" />
      <path d="M4 34h36l12 10-12 10H4z" fill="#b2ec2f" />
      <text x="11" y="49.5" fontSize="15" fontWeight="900" fill={INK} stroke="none" fontFamily="Montserrat, Arial Black, sans-serif">GO</text>
    </>
  ),
  // Security Alert: a warning sign with a card to draw behind it
  event: (
    <>
      <rect x="30" y="5" width="26" height="36" rx="3" fill="#fff" transform="rotate(14 43 23)" />
      <path d="M26 8 48 52H4z" fill="#ffd23f" />
      <path d="M26 24v13M26 44v.5" />
    </>
  ),
  // Quarantine: a barred cell with a padlock
  quarantine: (
    <>
      <rect x="8" y="6" width="48" height="52" rx="3" fill="#e6f6ff" />
      <path d="M19 6v52M30 6v52M41 6v52M52 6v52" fill="none" />
      <path d="M26 36v-5a6 6 0 0 1 12 0v5" fill="none" />
      <rect x="22" y="35" width="20" height="15" rx="3" fill="#ffc53d" />
    </>
  ),
  // Breach!: a cracked shield
  goToQuarantine: (
    <>
      <path d="M32 5l22 8v16c0 14-10 24-22 30C20 53 10 43 10 29V13z" fill="#ff2e4d" />
      <path d="M33 8l-6 14 9 6-7 12 4 9" fill="none" />
    </>
  ),
};

// the sticker for a territory (by number) or a special square (by type)
const TERRITORY_STICKERS = ["email", "web", "workstation", "database", "market", "firewall", "cloud", "soc", "datacenter", "hq", "ai", "git"];

export default function TileSticker({ territory, type }) {
  const drawing = DRAWINGS[type === "territory" ? TERRITORY_STICKERS[territory] : type];
  if (!drawing) return null;

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {drawing}
      </g>
    </svg>
  );
}
