import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";

export const WARN_SECONDS = 10;

function secondsLeft(endsAt, now) {
  return Math.max(0, Math.floor((new Date(endsAt) - now) / 1000));
}

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// How long the current player has before the server passes their turn on:
// { text, clock, left, fraction, warn, mine }, or null when no turn is running
export default function useTurnTimer() {
  const { room, currentPlayer, isMyTurn, hasMyOpenChallenge } = useGame();
  const endsAt = room?.status === "active" ? room.turnEndsAt : null;
  const [now, setNow] = useState(() => Date.now());
  // how long this deadline was when it was set, for a bar that empties as time runs out
  const [span, setSpan] = useState({ endsAt: null, total: 1 });
  if (endsAt !== span.endsAt) {
    setSpan({ endsAt, total: Math.max(1, endsAt ? secondsLeft(endsAt, now) : 1) });
  }

  // tick twice a second so the clock never lags a whole second behind
  useEffect(() => {
    if (!endsAt) return;
    const tick = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(tick);
  }, [endsAt]);

  if (!endsAt || !currentPlayer) return null;

  const left = secondsLeft(endsAt, now);

  let text;
  if (!isMyTurn) text = `${currentPlayer.user?.username ?? "Player"}'s turn`;
  else if (!room.turnRolled) text = "Roll within";
  else if (hasMyOpenChallenge) text = "Turn ends in";
  else text = "Next player in";

  return {
    text,
    clock: left > 0 ? clock(left) : "Time's up",
    left,
    fraction: Math.min(1, left / span.total),
    warn: left <= WARN_SECONDS,
    mine: isMyTurn,
  };
}
