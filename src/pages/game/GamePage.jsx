import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { GameProvider, useGame } from "../../context/GameContext";

// Member 4 replaces the board section with <Board />, Member 2 adds <DiceRoller />,
// <TurnIndicator /> and <PlayerList />, Member 3 adds <ChallengeModal />.

function GameScreen() {
  const navigate = useNavigate();
  const {
    room, loading, error, board, players, currentPlayer, myPlayer,
    isMyTurn, canRoll, canEndTurn, lastRoll, challenge, hasMyOpenChallenge, winners,
    rollDice, endTurn, giveUpChallenge,
  } = useGame();

  useEffect(() => {
    if (room?.status === "waiting") navigate(`/room/${room.code}`);
  }, [room?.status, room?.code, navigate]);

  if (error && !room) {
    return (
      <div>
        <p className="error">{error}</p>
        <button onClick={() => navigate("/lobby")}>Back to Lobby</button>
      </div>
    );
  }
  if (loading || room.status === "waiting") return <p>Loading game...</p>;

  return (
    <div>
      <h1>{room.name || "Hackopoly"} · Round {room.round} / {room.maxRounds}</h1>
      {error && <p className="error">{error}</p>}

      {winners && (
        <h2>
          Game over! Winner:{" "}
          {players.filter((p) => winners.includes(String(p.user._id))).map((p) => p.user.username).join(" & ")}
        </h2>
      )}

      {!winners && <h2>{isMyTurn ? "Your turn" : `${currentPlayer?.user?.username}'s turn`}</h2>}
      {lastRoll && <p>Rolled a {lastRoll.roll}</p>}

      {!winners && (
        <>
          <button onClick={rollDice} disabled={!canRoll}>Roll dice</button>
          <button onClick={endTurn} disabled={!canEndTurn}>End turn</button>
        </>
      )}

      {(challenge || hasMyOpenChallenge) && (
        <div>
          <h3>Challenge open</h3>
          {challenge?.challenge?.title && <p>{challenge.challenge.title}</p>}
          <button onClick={giveUpChallenge}>Give up</button>
        </div>
      )}

      <h3>Players</h3>
      <ul>
        {players.map((p) => (
          <li key={p.user._id}>
            {p.user.username} · {p.coins} coins · square {p.position}
            {p === myPlayer && " (you)"}
          </li>
        ))}
      </ul>

      <h3>Board</h3>
      <ol start={0}>
        {board.map((t) => (
          <li key={String(t.territoryId)}>
            {t.name} ({t.category}, {t.value}) — {t.ownerName ? `owned by ${t.ownerName}` : "free"}
            {t.playersHere.length > 0 && ` · here: ${t.playersHere.map((p) => p.user.username).join(", ")}`}
          </li>
        ))}
      </ol>

      <button onClick={() => navigate("/lobby")}>Back to Lobby</button>
    </div>
  );
}

export default function GamePage({ user }) {
  const { code } = useParams();
  return (
    <GameProvider code={code} user={user}>
      <GameScreen />
    </GameProvider>
  );
}
