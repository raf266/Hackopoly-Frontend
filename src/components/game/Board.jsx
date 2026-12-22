import { useState } from "react";
import { useGame } from "../../context/GameContext";
import { ico, tokenOf } from "../hackopoly/art";
import { DEED_BANDS } from "../hackopoly/bands";
import TileSticker from "./TileSticker";
import AlertCard, { AlertCardBack } from "./AlertCard";
import UpgradeCard from "./UpgradeCard";
import { UNHACKABLE_DEFENSE_LEVEL, MAX_DEFENSE_LEVEL } from "./boardLayout";
import "./Board.css";

const idOf = (value) => String(value?._id ?? value ?? "");

// 16 squares go round the edge of a 5×5 grid, clockwise from GO in the top-left corner:
//    0  1  2  3  4
//   15  ·  ·  ·  5
//   14  ·  ·  ·  6
//   13  ·  ·  ·  7
//   12 11 10  9  8
// side says which edge the square is on, so a territory's colour bar faces the middle
function gridSpot(square) {
  if (square <= 4) return { row: 1, col: square + 1, side: "top" };
  if (square <= 8) return { row: square - 3, col: 5, side: "right" };
  if (square <= 12) return { row: 5, col: 13 - square, side: "bottom" };
  return { row: 17 - square, col: 1, side: "left" };
}

const CORNERS = [0, 4, 8, 12];

// the squares that are not territories
const SPECIAL = {
  start: { name: "GO", note: "+100 coins as you pass" },
  quarantine: { name: "Quarantine", note: "Just visiting" },
  event: { name: "Security Alert", note: "Draw an event" },
  goToQuarantine: { name: "Breach!", note: "Go to Quarantine" },
};

export default function Board() {
  const { board, players, currentPlayer, isQuarantined, room, hack, isMyTurn } = useGame();
  // the territory number whose upgrade card is open (only on your turn)
  const [upgrading, setUpgrading] = useState(null);
  if (!board || !players) return null;

  const upgradeTile = isMyTurn && board.find((t) => t.type === "territory" && t.territory === upgrading && t.isMine);

  const currentId = idOf(currentPlayer?.user);

  // the players standing on a square; anyone serving a Quarantine sits behind bars
  const tokens = (here) =>
    here.length > 0 && (
      <span className="tile__tokens">
        {here.map((p) => {
          const id = idOf(p.user);
          const jailed = isQuarantined(p);
          return (
            <span
              key={id}
              className={`token${id === currentId ? " token--current" : ""}${jailed ? " token--quarantined" : ""}`}
              title={jailed ? `${p.user?.username} (in quarantine)` : p.user?.username}
              dangerouslySetInnerHTML={{ __html: ico(tokenOf(p)) }}
            />
          );
        })}
      </span>
    );

  const whoIsHere = (here) =>
    here.length > 0 &&
    `here: ${here.map((p) => p.user?.username + (isQuarantined(p) ? " (in quarantine)" : "")).join(", ")}`;

  return (
    <div className="board">
      <ol className="board__tiles" aria-label="Board">
        {board.map((t) => {
          const { square } = t;
          const { row, col, side } = gridSpot(square);
          const here = t.playersHere ?? [];
          const corner = CORNERS.includes(square) ? " tile--corner" : "";
          const place = { gridRow: row, gridColumn: col };

          // ---------- GO, Quarantine, Security Alert, Breach! ----------
          if (t.type !== "territory") {
            const { name, note } = SPECIAL[t.type];
            return (
              <li
                key={square}
                className={`tile tile--special tile--${t.type} tile--${side}${corner}`}
                style={place}
                aria-label={[`Square ${square}: ${name}`, note, whoIsHere(here)].filter(Boolean).join(", ")}
              >
                <span className="tile__body" aria-hidden="true">
                  <span className="tile__name">{name}</span>
                  <span className="tile__category">{note}</span>
                  <span className="tile__art">
                    <span className="tile__sticker">
                      <TileSticker type={t.type} />
                    </span>
                    {tokens(here)}
                  </span>
                </span>
              </li>
            );
          }

          // ---------- a territory ----------
          // Pay or Hack: an owned territory shows its defense; 🔒 = can't be hacked right now
          const level = t.defenseLevel || 1;
          const hardened = level >= UNHACKABLE_DEFENSE_LEVEL;
          const shielded = Boolean(t.owner) && (room?.round ?? 0) <= (t.protectedUntilRound || 0);
          const underAttack = hack?.territoryIndex === t.territory;
          // your own territory on your turn: click it to raise its defense
          const upgradable = isMyTurn && t.isMine && !t.frozen;

          const label = [
            `Square ${square}: ${t.name ?? "Loading"}`,
            t.category,
            t.value != null && `${t.value} coins`,
            t.ownerName ? `owned by ${t.ownerName}` : "free",
            t.owner && `defense ${level}`,
            t.owner && hardened && "hardened, can't be hacked",
            shielded && "just hacked, protected this round",
            underAttack && "being hacked",
            t.frozen && "frozen",
            whoIsHere(here),
          ]
            .filter(Boolean)
            .join(", ");

          return (
            <li
              key={square}
              className={`tile tile--${side}${t.isMine ? " tile--mine" : ""}${t.owner && !t.isMine ? " tile--taken" : ""}${t.frozen ? " tile--frozen" : ""}${t.territory === 9 ? " tile--boss" : ""}${underAttack ? " tile--attacked" : ""}${upgradable ? " tile--upgradable" : ""}`}
              style={{ ...place, "--band": DEED_BANDS[t.territory] }}
              aria-label={label}
            >
              {/* a property square: colour bar on the edge facing the middle,
                  then name, category, the server's sticker with anyone standing here,
                  owner and price */}
              <span className="tile__bar" aria-hidden="true">
                <span className="tile__index">{square}</span>
              </span>

              <span className="tile__body" aria-hidden="true">
                <span className="tile__name">{t.name ?? "…"}</span>
                <span className="tile__category">{t.category}</span>

                <span className="tile__art">
                  <span className="tile__sticker">
                    <TileSticker type="territory" territory={t.territory} />
                  </span>
                  {tokens(here)}
                </span>

                {/* no chip means nobody owns it yet. Next to it: the defense level,
                    a lock when it can't be hacked (Pay or Hack) */}
                {(t.owner || t.frozen) && (
                  <span className="tile__owner-row">
                    <span className="tile__owner">{t.frozen ? "Frozen" : t.ownerName}</span>
                    {t.owner && (
                      <span className={`tile__shield${hardened || shielded ? " tile__shield--locked" : ""}${upgradable && level < MAX_DEFENSE_LEVEL ? " tile__shield--plus" : ""}`}>
                        {hardened || shielded ? "🔒" : "🛡️"}{level}
                      </span>
                    )}
                  </span>
                )}

                {t.value != null && <span className="tile__price">{t.value} coins</span>}
              </span>

              {upgradable && (
                <button
                  type="button"
                  className="tile__upgrade"
                  aria-label={`${t.name}: defense ${level}. Upgrade defense`}
                  aria-haspopup="dialog"
                  onClick={() => setUpgrading(t.territory)}
                />
              )}
            </li>
          );
        })}

        {/* the middle of the board */}
        {/* like a real board's middle: the name on a red banner across it, and the
            Security Alert deck on its dashed spot. A drawn card shows over everything */}
        <li className="board__center">
          <span className="board__deck" aria-hidden="true">
            <AlertCardBack />
          </span>
          <span className="board__logo" aria-hidden="true">Hackopoly</span>
          <AlertCard />
          {upgradeTile && <UpgradeCard tile={upgradeTile} onClose={() => setUpgrading(null)} />}
        </li>
      </ol>
    </div>
  );
}
