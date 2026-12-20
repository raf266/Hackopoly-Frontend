import { useEffect, useRef, useState } from "react";
import { useGame } from "../../context/GameContext";
import useTurnTimer, { WARN_SECONDS } from "./useTurnTimer";
import "./DiceRoller.css";

const ROLL_MS = 900; 

const FACE_ROTATION = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: -90 },
  3: { x: -90, y: 0 },
  4: { x: 90, y: 0 },
  5: { x: 0, y: 90 },
  6: { x: 0, y: 180 },
};

const PIPS = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Face({ value }) {
  return (
    <span className={`dice-side dice-side--${value}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={PIPS[value].includes(i + 1) ? "pip" : "pip pip--hidden"} />
      ))}
    </span>
  );
}

export default function DiceRoller() {
  const {
    canRoll, rollDice, lastRoll, room, players,
  } = useGame();
  const [waiting, setWaiting] = useState(false);
  const [doneFor, setDoneFor] = useState(null); 
  const [spins, setSpins] = useState(0); 
  const timer = useTurnTimer();
  const seenRoll = useRef(null);

  useEffect(() => {
    if (!lastRoll || seenRoll.current === lastRoll) return;
    seenRoll.current = lastRoll;
    setSpins((s) => s + 2);
    const stop = setTimeout(() => setDoneFor(lastRoll), reducedMotion() ? 0 : ROLL_MS);
    return () => clearTimeout(stop);
  }, [lastRoll]);

  async function handleRoll() {
    setWaiting(true);
    await rollDice();
    setWaiting(false);
  }

  const tumbling = Boolean(lastRoll && doneFor !== lastRoll);
  const spinning = waiting || tumbling;
  const result = lastRoll?.roll ?? room?.lastRoll ?? null;
  const roller = lastRoll && players?.find((p) => String(p.user?._id) === String(lastRoll.userId));

  const face = FACE_ROTATION[result || 1];
  const turn = spins * 360;
  const cubeStyle = {
    transform: `rotateX(${face.x + turn}deg) rotateY(${face.y + turn}deg)`,
    transitionDuration: reducedMotion() ? "0ms" : `${ROLL_MS}ms`,
  };

  let label = canRoll ? "Tap to roll!" : "";
  if (spinning) label = "Rolling...";
  else if (result) label = `${roller ? `${roller.user.username} rolled` : "Rolled"} a ${result}`;

  // the pill under the bar: what just happened, or whose turn it is
  const status = label || timer?.text || "";
  const ready = canRoll && !waiting;

  return (
    <div className={`dice-roller${ready ? " dice-roller--ready" : ""}${timer?.warn ? " dice-roller--warn" : ""}`}>
      {/* a big round roll button with the die inside, like a game's spin button */}
      <div className="dice-button-wrap">
        <button
          type="button"
          className={`dice-button${!result && !spinning ? " dice-button--empty" : ""}`}
          onClick={handleRoll}
          disabled={!canRoll || waiting}
          aria-label={canRoll ? "Roll the dice" : "Dice"}
        >
          <span className="dice-scene">
            <span className={`dice-shake${waiting ? " dice-shake--on" : ""}`}>
              <span className="dice-cube" style={cubeStyle}>
                {[1, 2, 3, 4, 5, 6].map((v) => (
                  <Face key={v} value={v} />
                ))}
              </span>
            </span>
            <span className={`dice-shadow${tumbling ? " dice-shadow--bounce" : ""}`} />
          </span>
        </button>
      </div>

      {/* the turn clock as a bar that empties, and what's happening */}
      <div className="dice-info" aria-hidden="true">
        {timer && (
          <div className="dice-bar">
            <span className="dice-bar__fill" style={{ width: `${timer.fraction * 100}%` }} />
            <span className="dice-bar__text">⚡ {timer.clock}</span>
          </div>
        )}
        {status && <p className="dice-pill">{status}</p>}
      </div>

      {/* the bar and pill are drawn for the eyes; screen readers get the words here */}
      <p className="sr-only" aria-live="polite">{label}</p>
      <p className="sr-only" aria-live="polite">
        {timer?.mine && timer.warn && timer.left > 0 ? `${WARN_SECONDS} seconds left in your turn` : ""}
      </p>

      {/* no End turn button: the server ends the turn once the flag is solved,
          given up or runs out, or right after a landing with nothing to solve */}
    </div>
  );
}