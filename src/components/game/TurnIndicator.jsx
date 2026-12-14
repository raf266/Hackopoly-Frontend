import { useState } from "react";
import { useGame } from "../../context/GameContext";

// Whose turn it is, the round, and the End turn button.
export default function TurnIndicator() {
  const { room, isMyTurn, currentPlayer, canEndTurn, endTurn, hasMyOpenChallenge } = useGame();
  const [ending, setEnding] = useState(false); 
  if (!room) return null;
  const finished = room.status === "finished";

  async function handleEndTurn() {
    setEnding(true);
    await endTurn(); 
    setEnding(false);
  }

  let title = "Game over";
  if (!finished) title = isMyTurn ? "Your turn" : `${currentPlayer?.user?.username ?? "Someone"}'s turn`;

  let hint = "";
  if (isMyTurn && !canEndTurn) {
    if (!room.turnRolled) hint = "Roll the dice first";
    else if (hasMyOpenChallenge) hint = "Solve or give up the challenge first";
  }

  return (
    <div className={`turn-indicator${isMyTurn ? " turn-indicator--mine" : ""}`}>
      <div className="turn-indicator__info">
        <h2 className="turn-indicator__title" aria-live="polite">{title}</h2>
        <p className="turn-indicator__round">
          Round {room.round} / {room.maxRounds}
        </p>
      </div>

      {!finished && isMyTurn && (
        <div className="turn-indicator__actions">
          <button type="button" onClick={handleEndTurn} disabled={!canEndTurn || ending}>
            {ending ? "Ending..." : "End turn"}
          </button>
          {hint && <p className="turn-indicator__hint">{hint}</p>}
        </div>
      )}
    </div>
  );
}
