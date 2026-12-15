import { useGame } from "../../context/GameContext";
import { colorFor } from "./playerColors";
import "./Board.css";

const idOf = (value) => String(value?._id ?? value ?? "");

// 10 squares go round the edge of a 4×3 grid, clockwise from the top-left corner:
//   0 1 2 3
//   9 · · 4
//   8 7 6 5
function gridSpot(index) {
  if (index <= 3) return { row: 1, col: index + 1 }; // top row, left → right
  if (index === 4) return { row: 2, col: 4 }; // right side
  if (index <= 8) return { row: 3, col: 9 - index }; // bottom row, right → left
  return { row: 2, col: 1 }; // left side (9)
}

export default function Board({ children }) {
  const { board, players, currentPlayer } = useGame();
  if (!board || !players) return null;

  const currentId = idOf(currentPlayer?.user);

  return (
    <div className="board">
      <ol className="board__tiles" aria-label="Board">
        {board.map((t, i) => {
          const index = t.boardIndex ?? i;
          const { row, col } = gridSpot(index);
          const here = t.playersHere ?? [];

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
              className={`tile${t.isMine ? " tile--mine" : ""}${t.frozen ? " tile--frozen" : ""}`}
              style={{ gridRow: row, gridColumn: col }}
              aria-label={label}
            >
              <span className="tile__top" aria-hidden="true">
                <span className="tile__index">{index}</span>
                {t.value != null && (
                  <span className="tile__value">
                    <span className="tile__coin" />
                    {t.value}
                  </span>
                )}
              </span>

              <span className="tile__name" aria-hidden="true">{t.name ?? "…"}</span>
              <span className="tile__category" aria-hidden="true">{t.category}</span>

              <span className="tile__tokens" aria-hidden="true">
                {here.map((p) => {
                  const id = idOf(p.user);
                  return (
                    <span
                      key={id}
                      className={`token${id === currentId ? " token--current" : ""}`}
                      style={{ background: colorFor(p.turnOrder) }}
                      title={p.user?.username}
                    >
                      {p.user?.username?.charAt(0).toUpperCase()}
                    </span>
                  );
                })}
              </span>

              <span className={`tile__owner${t.owner ? "" : " tile__owner--free"}`} aria-hidden="true">
                {t.frozen ? "Frozen" : t.ownerName ?? "Free"}
              </span>
            </li>
          );
        })}

        {/* the middle of the board */}
        <li className="board__center" aria-label="Dice">
          {children}
        </li>
      </ol>
    </div>
  );
}
