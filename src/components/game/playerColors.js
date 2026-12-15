// One colour per seat, picked by turn order so it never changes during a game.
// Shared by the player panel (avatars) and the board (tokens and owner strips).
export const PLAYER_COLORS = ["#e8b866", "#c9734a", "#8fae5d", "#5f9ea0", "#b0708f", "#8a7fc0"];

export const colorFor = (turnOrder = 0) => PLAYER_COLORS[turnOrder % PLAYER_COLORS.length];
