import { useEffect } from "react";
import { useGame } from "../../context/GameContext";
import "./AlertCard.css";

const SHOW_MS = 4000; // a little less than the server's pause before the next turn (4.5 s)

const EMOJI = { PHISHING: "🎣", BOUNTY: "💰", OUTAGE: "🔌", FINE: "📉", TIP: "🕵️" };

// The back of a Security Alert card: the deck in the middle of the board shows it,
// and so does a drawn card until it flips over
export function AlertCardBack() {
  return (
    <span className="alert-back">
      <svg className="alert-back__mark" viewBox="0 0 64 58" aria-hidden="true">
        <path d="M32 5 61 54H3Z" fill="#0a0f0c" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
        <path d="M32 21v16" stroke="#ffd23f" strokeWidth="7" strokeLinecap="round" />
        <circle cx="32" cy="46" r="4" fill="#ffd23f" />
      </svg>
      <span className="alert-back__words">
        <b>Security</b>
        <b>Alert</b>
        <small>Draw a card</small>
      </span>
    </span>
  );
}

// what the card did, as a chip: coins won or lost, a missed turn, or extra time
function outcome(card) {
  if (card.coins > 0) return { cls: "gain", text: `+${card.coins} coins` };
  if (card.coins < 0) return { cls: "loss", text: `${card.coins} coins` };
  if (card.skip) return { cls: "loss", text: "Miss a turn" };
  if (card.bonusTime) return { cls: "gain", text: `+${card.bonusTime} s next challenge` };
  return null;
}

// A card drawn from the Security Alert deck: it slides out of the deck to the middle
// of the board, flips to show the event, and goes back after a few seconds (or a click)
export default function AlertCard() {
  const { alertCard, dismissAlertCard, players } = useGame();

  useEffect(() => {
    if (!alertCard) return;
    const hide = setTimeout(dismissAlertCard, SHOW_MS);
    return () => clearTimeout(hide);
  }, [alertCard, dismissAlertCard]);

  if (!alertCard) return null;

  const who = players?.find((p) => String(p.user?._id) === String(alertCard.userId))?.user.username ?? "Someone";
  const result = outcome(alertCard);

  return (
    <div className="alert-draw" role="status" onClick={dismissAlertCard}>
      <div className="alert-card" key={alertCard.id}>
        <div className="alert-card__flip">
          <div className="alert-card__face alert-card__face--back">
            <AlertCardBack />
          </div>
          {/* green for a good card, red for a bad one */}
          <div className={`alert-card__face alert-card__face--front alert-card--${alertCard.good ? "good" : "bad"}`}>
            <header>{alertCard.good ? "Good news" : "Security Alert"}</header>
            <p className="alert-card__who">{who} drew:</p>
            <h3>
              <span className="alert-card__emoji" aria-hidden="true">{EMOJI[alertCard.code]}</span>
              {alertCard.title}
            </h3>
            <p className="alert-card__text">{alertCard.text}</p>
            {result && <span className={`alert-card__result alert-card__result--${result.cls}`}>{result.text}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
