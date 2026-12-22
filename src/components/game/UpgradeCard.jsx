import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import { DEED_BANDS } from "../hackopoly/bands";
import {
  MAX_DEFENSE_LEVEL,
  UPGRADE_COST,
  DEFENSE_SCORE_PER_LEVEL,
  hackSeconds,
} from "./boardLayout";
import "./UpgradeCard.css";

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Raise the defense of one of your territories: opened by clicking it on the board
// during your turn, shown over the middle of the board like a Security Alert card.
export default function UpgradeCard({ tile, onClose }) {
  const { myPlayer, upgradeDefense } = useGame();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const level = tile.defenseLevel || 1;
  const next = level + 1;
  const maxed = level >= MAX_DEFENSE_LEVEL;
  const broke = (myPlayer?.coins ?? 0) < UPGRADE_COST;

  async function upgrade() {
    setBusy(true);
    await upgradeDefense(tile.territory);
    setBusy(false);
  }

  return (
    <div className="upgrade-draw" onClick={onClose}>
      <div
        className="upgrade-card"
        role="dialog"
        aria-label={`Defense of the ${tile.name}`}
        style={{ "--band": DEED_BANDS[tile.territory] }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="upgrade-card__band">
          <span>Defense</span>
          <button type="button" className="upgrade-card__x" aria-label="Close" onClick={onClose}>✕</button>
        </header>

        <h3 className="upgrade-card__name">{tile.name}</h3>

        <p className="upgrade-card__levels">
          <span className="upgrade-card__level">{maxed ? "🔒" : "🛡️"}{level}</span>
          {!maxed && (
            <>
              <span aria-hidden="true">→</span>
              <span className="upgrade-card__level upgrade-card__level--next">
                {next >= MAX_DEFENSE_LEVEL ? "🔒" : "🛡️"}{next}
              </span>
            </>
          )}
        </p>

        {maxed ? (
          <p className="upgrade-card__fact">Hack-proof: anyone who lands here can only pay the toll.</p>
        ) : (
          <ul className="upgrade-card__facts">
            {next >= MAX_DEFENSE_LEVEL ? (
              <li><b>Can't be hacked</b>, only tolls</li>
            ) : (
              <li>Hack timer <b>{clock(hackSeconds(level))} → {clock(hackSeconds(next))}</b>, harder question</li>
            )}
            <li><b>+{DEFENSE_SCORE_PER_LEVEL}</b> to your final score</li>
          </ul>
        )}

        {!maxed && (
          <button
            type="button"
            className="upgrade-card__buy"
            disabled={broke || busy}
            onClick={upgrade}
          >
            {busy ? "Upgrading…" : broke ? `Need ${UPGRADE_COST} coins` : <>Upgrade · {UPGRADE_COST}<span className="upgrade-card__coin" aria-hidden="true" /></>}
          </button>
        )}
      </div>
    </div>
  );
}
