import { useEffect, useRef, useState } from "react";
import { useGame } from "../../context/GameContext";
import TurnTimer from "./TurnTimer";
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
    isMyTurn, canEndTurn, endTurn, hasMyOpenChallenge,
  } = useGame();
  const [waiting, setWaiting] = useState(false);
  const [ending, setEnding] = useState(false); // End turn clicked, server hasn't answered yet
  const [doneFor, setDoneFor] = useState(null); 
  const [spins, setSpins] = useState(0); 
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

  async function handleEndTurn() {
    setEnding(true);
    await endTurn(); // errors are shown by the game page
    setEnding(false);
  }

  // why End turn is greyed out
  let endHint = "";
  if (isMyTurn && !canEndTurn) {
    if (!room?.turnRolled) endHint = "Roll the dice first";
    else if (hasMyOpenChallenge) endHint = "Solve or give up the challenge first";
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

  let label = canRoll ? "Click the dice to roll" : "";
  if (spinning) label = "Rolling...";
  else if (result) label = `${roller ? `${roller.user.username} rolled` : "Rolled"} a ${result}`;

  return (
    <div className="dice-roller">
      <button
        type="button"
        className={`dice-scene${!result && !spinning ? " dice-scene--empty" : ""}${canRoll && !waiting ? " dice-scene--ready" : ""}`}
        onClick={handleRoll}
        disabled={!canRoll || waiting}
        aria-label={canRoll ? "Roll the dice" : "Dice"}
      >
        <span className={`dice-shake${waiting ? " dice-shake--on" : ""}`}>
          <span className="dice-cube" style={cubeStyle}>
            {[1, 2, 3, 4, 5, 6].map((v) => (
              <Face key={v} value={v} />
            ))}
          </span>
        </span>
        <span className={`dice-shadow${tumbling ? " dice-shadow--bounce" : ""}`} />
      </button>

      <p className="dice-label" aria-live="polite">{label}</p>

      <TurnTimer />

      {isMyTurn && room?.status === "active" && (
        <div className="dice-end">
          <button type="button" onClick={handleEndTurn} disabled={!canEndTurn || ending}>
            {ending ? "Ending..." : "End turn"}
          </button>
          {endHint && <p className="dice-end__hint">{endHint}</p>}
        </div>
      )}
    </div>
  );
}