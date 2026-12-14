import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { GameProvider, useGame } from "../../context/GameContext";
import DiceRoller from "../../components/game/DiceRoller";
import PlayerList from "../../components/game/PlayerList";
import Board from "../../components/game/Board";
import "./GamePage.css";

// Member 4 replaces the board section with <Board />, Member 2 adds <DiceRoller />
// and <PlayerList />, Member 3 adds <ChallengeModal />.

function GameScreen() {
  const navigate = useNavigate();
  const {
    room, loading, error, players,
    challenge, hasMyOpenChallenge, winners,
    giveUpChallenge,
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
    <div className="game-page">
      <header className="game-page__header">
        <h1>{room.name || "Hackopoly"}</h1>
        {error && <p className="error">{error}</p>}

        {winners && (
          <h2>
            Game over! Winner:{" "}
            {players.filter((p) => winners.includes(String(p.user._id))).map((p) => p.user.username).join(" & ")}
          </h2>
        )}
      </header>

      <div className="game-page__layout">
        {/* left: the board and everything you do on it */}
        <main className="game-page__main">
          {/* tiles round the edge, dice in the middle */}
          <Board>{!winners && <DiceRoller />}</Board>

          {(challenge || hasMyOpenChallenge) && (
            <div>
              <h3>Challenge open</h3>
              {challenge?.challenge?.title && <p>{challenge.challenge.title}</p>}
              <button onClick={giveUpChallenge}>Give up</button>
            </div>
          )}
        </main>

        {/* right: the players, next to the board */}
        <aside className="game-page__side">
          <PlayerList />
          <button onClick={() => navigate("/lobby")}>Back to Lobby</button>
        </aside>
      </div>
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
