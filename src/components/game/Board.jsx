import { useGame } from "../../context/GameContext";
import TokenIcon from "../hackopoly/TokenIcon";
import { tokenOf } from "../hackopoly/art";
import { BAND, TILE_ART, CORNERS } from "./boardArt";
import "./Board.css";

const idOf = (value) => String(value?._id ?? value ?? "");

// 10 servers round the edge of a 5×4 grid, clockwise like the sketch.
// The four corners are decoration (Start, Quarantine, Alert, Breach).
//   S 0 1 2 Q
//   9 · · · 3
//   8 · · · 4
//   B 7 6 5 A
function gridSpot(index) {
  if (index <= 2) return { row: 1, col: index + 2 }; // top, left → right
  if (index <= 4) return { row: index - 1, col: 5 }; // right side, down
  if (index <= 7) return { row: 4, col: 9 - index }; // bottom, right → left
  return { row: 11 - index, col: 1 }; // left side, up (8, 9)
}

export default function Board({ children }) {
  const { board, players, currentPlayer } = useGame();
  if (!board || !players) return null;

  const currentId = idOf(currentPlayer?.user);
  const ownerOf = (t) => players.find((p) => idOf(p.user) === idOf(t.owner));

  return (
    <div className="board">
      <ol className="board__tiles" aria-label="Board">
        {board.map((t, i) => {
          const index = t.boardIndex ?? i;
          const { row, col } = gridSpot(index);
          const here = t.playersHere ?? [];
          const owner = t.owner ? ownerOf(t) : null;

          const label = [
            `Square ${index}: ${t.name ?? "Loading"}`,
            t.category,
            t.value != null && `${t.value} coins`,
            t.ownerName ? `owned by ${t.ownerName}` : "free",
            t.frozen && "frozen",
            here.length > 0 && `here: ${here.map((p) => p.user?.username).join(", ")}`,
          ]
            .filter(Boolean)
            .join(", ");

          return (
            <li
              key={String(t.territoryId)}
              className={`tile tile--${row === 1 || row === 4 ? "row" : "side"}${t.isMine ? " tile--mine" : ""}${t.frozen ? " tile--frozen" : ""}`}
              style={{ gridRow: row, gridColumn: col, "--band": BAND[index % BAND.length] }}
              aria-label={label}
            >
              <span className="tile__band" aria-hidden="true">
                <span className="tile__index">{String(index).padStart(2, "0")}</span>
                <span className="tile__category">{t.category}</span>
              </span>

              <span className="tile__art" aria-hidden="true">
                {TILE_ART[index]}
                {here.length > 0 && (
                  <span className="tile__tokens">
                    {here.map((p) => {
                      const id = idOf(p.user);
                      return (
                        <span
                          key={id}
                          className={`token${id === currentId ? " token--current" : ""}`}
                          title={p.user?.username}
                        >
                          <TokenIcon token={tokenOf(p)} />
                        </span>
                      );
                    })}
                  </span>
                )}
              </span>

              <span className="tile__foot" aria-hidden="true">
                <span className="tile__name">{t.name ?? "…"}</span>
                <span className="tile__meta">
                  {t.value != null && (
                    <span className="tile__value">
                      <span className="tile__coin" />
                      {t.value}
                    </span>
                  )}
                  <span className={`tile__owner${owner ? "" : " tile__owner--free"}`}>
                    {owner && <TokenIcon token={tokenOf(owner)} />}
                    {t.frozen ? "Frozen" : t.ownerName ?? "Free"}
                  </span>
                </span>
              </span>
            </li>
          );
        })}

        {/* corners: decoration only, nobody lands here */}
        {CORNERS.map((c) => (
          <li
            key={c.key}
            className={`corner corner--${c.key}`}
            style={{ gridRow: c.row, gridColumn: c.col }}
            aria-hidden="true"
          >
            <span className="corner__art">{c.art}</span>
            <span className="corner__name">{c.name}</span>
            <span className="corner__note">{c.note}</span>
          </li>
        ))}

        {/* the middle: a pixel SYSTEM window holding the dice */}
        <li className="board__center">
          <section className="pixel-window" aria-label="Dice">
            <header className="pixel-window__bar">
              <span>SYSTEM // DICE.EXE</span>
              <span className="pixel-window__x" aria-hidden="true">X</span>
            </header>
            <div className="pixel-window__body">{children}</div>
          </section>
        </li>
      </ol>
    </div>
  );
}
