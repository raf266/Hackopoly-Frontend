import { useGame } from "../../context/GameContext";
import TokenIcon from "../hackopoly/TokenIcon";
import { tokenOf } from "../hackopoly/art";
import SprayText from "../spray/SprayText";
import "./GameOverPopup.css";

const idOf = (value) => String(value?._id ?? value ?? "");

// The end-of-game pop-up: a star on top, a ribbon with the result, and every player
// ranked by final score (coins when there is no score), the winners always first.
export default function GameOverPopup({ onClose, onLobby }) {
  const { room, players, board, winners, user } = useGame();
  if (!winners || !players) return null;

  const owned = {};
  for (const square of board ?? []) {
    if (square.owner) owned[idOf(square.owner)] = (owned[idOf(square.owner)] || 0) + 1;
  }

  const scoreOf = (p) => p.finalScore ?? p.coins;
  const won = (p) => winners.includes(idOf(p.user));
  const ranked = [...players].sort(
    (a, b) => won(b) - won(a) || scoreOf(b) - scoreOf(a) || b.coins - a.coins,
  );

  // players level on everything share a rank: 1, 1, 3, ...
  const ranks = [];
  ranked.forEach((p, i) => {
    const prev = ranked[i - 1];
    const same = prev && won(prev) === won(p) && scoreOf(prev) === scoreOf(p) && prev.coins === p.coins;
    ranks.push(same ? ranks[i - 1] : i + 1);
  });

  const draw = room.decidedBy === "draw";
  const myId = idOf(user?._id);

  return (
    <div className="game-over" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
      <section className="game-over__card">
        <span className="game-over__star" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
          </svg>
        </span>
        <h2 id="game-over-title" className="game-over__ribbon">{draw ? "Draw!" : "Game over!"}</h2>
        <button className="game-over__close" onClick={onClose} aria-label="Close">X</button>

        <ol className="game-over__list">
          {ranked.map((p, i) => {
            const id = idOf(p.user);
            const rank = ranks[i];
            const count = owned[id] || 0;
            return (
              <li
                key={id}
                className={`game-over__row game-over__row--${Math.min(rank, 4)}`}
                style={{ "--delay": `${300 + i * 110}ms` }}
              >
                <span className="game-over__rank">{rank}</span>
                <span className="game-over__pill">
                  <TokenIcon token={tokenOf(p)} className="game-over__token" />
                  <span className="game-over__who">
                    <b>
                      {p.user?.username ?? "Player"}
                      {id === myId && <span className="game-over__you">YOU</span>}
                    </b>
                    <small>
                      {won(p) ? (draw ? "Shared win · " : "Winner · ") : ""}
                      {count} {count === 1 ? "territory" : "territories"}
                    </small>
                  </span>
                  <span className="game-over__score">
                    <span className="game-over__coin" aria-hidden="true" />
                    {scoreOf(p).toLocaleString()}
                  </span>
                  {won(p) && !draw && (
                    <SprayText word="OWNED" color="#e8255a" rotate={-8} delay={900} />
                  )}
                </span>
              </li>
            );
          })}
        </ol>

        <button className="game-over__lobby" onClick={onLobby}>Back to Lobby</button>
      </section>
    </div>
  );
}
