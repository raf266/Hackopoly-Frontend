// The board: 16 squares, clockwise from GO, the territories cheapest first so the
// values climb toward Headquarters. Must match BOARD_LAYOUT in the backend's
// constants/gameRules.js. `territory` is the territory number (its boardIndex, 0-11),
// not the square.
export const BOARD_LAYOUT = [
  { type: "start" }, // 0 GO: +100 coins every time you pass it
  { type: "territory", territory: 11 }, // 1 Git Repository: the cheapest
  { type: "territory", territory: 0 }, // 2 Email Server
  { type: "territory", territory: 1 }, // 3 Web Server
  { type: "quarantine" }, // 4 just visiting
  { type: "territory", territory: 2 }, // 5 Workstation
  { type: "territory", territory: 3 }, // 6 Database
  { type: "territory", territory: 4 }, // 7 Dark Market
  { type: "event" }, // 8 Security Alert: draw a random event
  { type: "territory", territory: 5 }, // 9 Firewall
  { type: "territory", territory: 6 }, // 10 Cloud Server
  { type: "territory", territory: 7 }, // 11 Security Operations Center
  { type: "goToQuarantine" }, // 12 Breach!: straight to Quarantine, miss a turn
  { type: "territory", territory: 8 }, // 13 Data Center
  { type: "territory", territory: 10 }, // 14 AI Core
  { type: "territory", territory: 9 }, // 15 Headquarters
];

export const QUARANTINE_SQUARE = 4;
export const START_BONUS = 100;

// Pay or Hack (must match constants/gameRules.js in the backend)
export const DECISION_SECONDS = 20; // time to choose, then the toll is paid
export const HACK_PENALTY_MULTIPLIER = 2; // a failed hack pays this many tolls
export const UNHACKABLE_DEFENSE_LEVEL = 5; // hardened: toll only
export const MAX_DEFENSE_LEVEL = 5;
export const UPGRADE_COST = 100; // coins per defense level (UPGRADE_COST_PER_LEVEL)
export const DEFENSE_SCORE_PER_LEVEL = 100; // final score per level above 1 (DEFENSE_VALUE_PER_LEVEL)

// How long a hacker gets against a defense level: 2:00, minus 0:15 a level above 1,
// at least 1:00 (HACK_BASE_MS, HACK_TIME_CUT_MS, HACK_MIN_MS)
export const hackSeconds = (level) => Math.max(60, 120 - 15 * ((level || 1) - 1));
