import { useGame } from "../../context/GameContext";
import TokenIcon from "../hackopoly/TokenIcon";
import { tokenOf } from "../hackopoly/art";
import "../hackopoly/hackopoly.css";
import "./PlayerList.css";

const idOf = (value) => String(value?._id ?? value ?? "");

function statusOf(status) {
  if (status === true) return { cls: "online", label: "Online" };
  if (status === false) return { cls: "offline", label: "Offline" };
  return { cls: "unknown", label: "Status unknown" };
}

function Crown() {
  return (
    <svg className="player-item__crown" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function PlayerList() {
  const { room, players, board, online, currentPlayer, user, isQuarantined } = useGame();
  if (!players || !room) return null;

  const myId = idOf(user?._id);
  const currentId = room.status === "active" ? idOf(currentPlayer?.user) : "";

  const owned = {};
  for (const square of board ?? []) {
    if (square.owner) owned[idOf(square.owner)] = (owned[idOf(square.owner)] || 0) + 1;
  }

  const topCoins = Math.max(...players.map((p) => p.coins));
  const leaders = players.filter((p) => p.coins === topCoins);
  const leaderId = leaders.length === 1 ? idOf(leaders[0].user) : "";

  return (
    <section className={`player-panel${players.length >= 5 ? " player-panel--crowded" : ""}`} aria-label="Players">
      <ul className="player-panel__list">
        {players.map((p) => {
          const id = idOf(p.user);
          const name = p.user?.username ?? "Player";
          const isMe = id === myId;
          const isCurrent = id === currentId;
          const count = owned[id] || 0;
          const status = statusOf(isMe ? true : online?.[id]);

          return (
            <li
              key={id}
              className={`player-item${isCurrent ? " player-item--current" : ""}`}
              aria-current={isCurrent ? "true" : undefined}
            >
              <span className="player-item__avatar" aria-hidden="true">
                <TokenIcon token={tokenOf(p)} className="player-item__token" />
                <span className={`player-item__dot player-item__dot--${status.cls}`} />
              </span>

              <span className="player-item__info">
                <span className="player-item__name">
                  <span className="player-item__username">{name}</span>
                  {id === leaderId && <Crown />}
                  {id === leaderId && <span className="sr-only">(leading)</span>}
                  {isMe && <span className="player-item__tag">You</span>}
                </span>
                <span className="player-item__meta">
                  <span className="sr-only">{status.label}. </span>
                  {isCurrent && "Playing · "}
                  {isQuarantined(p) ? "In quarantine" : `Square ${p.position}`} · {count} {count === 1 ? "territory" : "territories"}
                </span>
              </span>

              <span className="player-item__coins">
                {p.coins.toLocaleString()}
                <span className="sr-only"> coins</span>
                <span className="player-item__coin" aria-hidden="true" />
              </span>
            </li>
          );
        })}
      </ul>

      <p className="player-panel__footer">
        {room.status === "finished" ? "Game over"
          : room.status === "suddenDeath" ? <strong>Sudden Death</strong>
          : <>Round <strong>{room.round} / {room.maxRounds}</strong></>}
      </p>
    </section>
  );
}
