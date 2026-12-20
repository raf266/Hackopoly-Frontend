import useTurnTimer, { WARN_SECONDS } from "./useTurnTimer";
import "./TurnTimer.css";

// How long the current player has before the server passes their turn on
export default function TurnTimer() {
  const timer = useTurnTimer();
  if (!timer) return null;

  return (
    <div className={`turn-timer${timer.warn ? " turn-timer--warn" : ""}${timer.mine ? " turn-timer--mine" : ""}`}>
      <span className="turn-timer__text">{timer.text}</span>
      <span className="turn-timer__clock">{timer.clock}</span>
      {/* screen readers hear it once, when time is running out, not every second */}
      <span className="sr-only" aria-live="polite">
        {timer.mine && timer.warn && timer.left > 0 ? `${WARN_SECONDS} seconds left in your turn` : ""}
      </span>
    </div>
  );
}
