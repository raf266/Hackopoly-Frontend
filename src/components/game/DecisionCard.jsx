import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import { DECISION_SECONDS, HACK_PENALTY_MULTIPLIER } from "./boardLayout";
import "./DecisionCard.css";

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// Pay or Hack: shown to the player who landed on someone else's territory.
// Pay the toll, or take a harder challenge to steal it (one try; fail = pay double).
// If time runs out, the server pays the toll.
export default function DecisionCard() {
  const { decision, payToll, hackTerritory } = useGame();
  const [now, setNow] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);

  if (!decision?.mine) return null;

  const { tile, toll, hackDifficulty, hackSeconds, expiresAt } = decision;
  const left = Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now) / 1000));
  const total = DECISION_SECONDS;
  const level = tile?.defenseLevel || 1;

  const choose = async (action) => {
    setBusy(true);
    await action();
    setBusy(false);
  };

  return (
    <div className="decision" role="dialog" aria-modal="true" aria-labelledby="decision-title">
      <section className="decision__card">
        <header className="decision__head">
          <h2 id="decision-title">
            <span>{tile?.ownerName ?? "Someone"} owns</span>
            the {tile?.name ?? "territory"}
          </h2>
          <span className="decision__shield" title={`Defense level ${level}`}>
            🛡️ Defense {level}
          </span>
        </header>

        <p className="decision__ask">Pay the toll, or hack it and make it yours?</p>

        <div className="decision__choices">
          <button className="decision__btn decision__btn--pay" disabled={busy} onClick={() => choose(payToll)}>
            <b>Pay toll</b>
            <span className="decision__coins">{toll} coins</span>
            <small>safe: your turn ends</small>
          </button>

          <button className="decision__btn decision__btn--hack" disabled={busy} onClick={() => choose(hackTerritory)}>
            <b>Hack it ⚡</b>
            <span className="decision__coins">difficulty {hackDifficulty} · {clock(hackSeconds)}</span>
            {tile?.value != null && <small>win = it's yours + {tile.value} coins</small>}
            <small>one try · fail = pay {toll * HACK_PENALTY_MULTIPLIER} coins</small>
          </button>
        </div>

        {/* time left to choose; at zero the toll is paid */}
        <div className="decision__timer" aria-live="off">
          <span className="decision__bar">
            <span style={{ width: `${Math.min(100, (left / total) * 100)}%` }} />
          </span>
          <b className={left <= 5 ? "is-low" : ""}>⏱ {clock(left)}</b>
        </div>
        <p className="sr-only" aria-live="polite">{left === 5 ? "5 seconds left, then the toll is paid" : ""}</p>
      </section>
    </div>
  );
}
