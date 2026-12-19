import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import "./TurnTimer.css";

const WARN_SECONDS = 10;

function secondsLeft(endsAt, now) {
  return Math.max(0, Math.floor((new Date(endsAt) - now) / 1000));
}

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// How long the current player has before the server passes their turn on
export default function TurnTimer() {
  const { room, currentPlayer, isMyTurn, hasMyOpenChallenge } = useGame();
  const endsAt = room?.status === "active" ? room.turnEndsAt : null;
  const [now, setNow] = useState(() => Date.now());

  // tick twice a second so the clock never lags a whole second behind
  useEffect(() => {
    if (!endsAt) return;
    const tick = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(tick);
  }, [endsAt]);

  if (!endsAt || !currentPlayer) return null;

  const left = secondsLeft(endsAt, now);

  const warn = left <= WARN_SECONDS;
  let text;
  if (!isMyTurn) text = `${currentPlayer.user?.username ?? "Player"}'s turn`;
  else if (!room.turnRolled) text = "Roll within";
  else if (hasMyOpenChallenge) text = "Turn ends in";
  else text = "End your turn within";

  return (
    <div className={`turn-timer${warn ? " turn-timer--warn" : ""}${isMyTurn ? " turn-timer--mine" : ""}`}>
      <span className="turn-timer__text">{text}</span>
      <span className="turn-timer__clock">{left > 0 ? clock(left) : "Time's up"}</span>
      {/* screen readers hear it once, when time is running out, not every second */}
      <span className="sr-only" aria-live="polite">
        {isMyTurn && warn && left > 0 ? `${WARN_SECONDS} seconds left in your turn` : ""}
      </span>
    </div>
  );
}
