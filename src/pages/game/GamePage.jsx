
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { GameProvider, useGame } from "../../context/GameContext";
import DiceRoller from "../../components/game/DiceRoller";
import PlayerList from "../../components/game/PlayerList";
import Board from "../../components/game/Board";
import "./GamePage.css";
import SprayText from "../../components/spray/SprayText";
import ChallengeModal from "../../components/ChallengeModal";
// Member 4 replaces the board section with <Board />, Member 2 adds <DiceRoller />
// and <PlayerList />, Member 3 adds <ChallengeModal />.

function GameScreen() {
  const navigate = useNavigate();
  const {
    room, loading, error, players,
    challenge, hasMyOpenChallenge, winners,
    giveUpChallenge, submitFlag,
  } = useGame();

  useEffect(() => {
    if (room?.status === "waiting") navigate(`/room/${room.code}`);
  }, [room?.status, room?.code, navigate]);

  if (error && !room) {
    return (
      <main className="center-card">
        <section className="panel">
          <p className="error">{error}</p>
          <button onClick={() => navigate("/lobby")}>Back to Lobby</button>
        </section>
      </main>
    );
  }
  if (loading || room.status === "waiting") return <p className="page muted">Loading game...</p>;

  return (
    <div className="game-page">
      <header className="game-page__header">
        <h1>{room.name || "Hackopoly"}</h1>
        {error && <p className="error">{error}</p>}

        {winners && (
          <section className="pixel-window pixel-window--alert game-page__winner" role="status">
            <header className="pixel-window__bar">
              <span>SYSTEM ALERT</span>
              <span className="pixel-window__x" aria-hidden="true">X</span>
            </header>
            <h2>
              {/* a draw: Sudden Death ended with nobody solving it, so the tied players share it */}
              {room.decidedBy === "draw" ? "Draw!" : "Game over!"} {winners.length > 1 ? "Winners" : "Winner"}:{" "}
              <span className="game-page__winner-name">
                {players.filter((p) => winners.includes(String(p.user._id))).map((p) => p.user.username).join(" & ")}
                <SprayText word="OWNED" color="#e8255a" rotate={-6} delay={300} />
              </span>
            </h2>
          </section>
        )}
      </header>

      <div className="game-page__layout">
        {/* left: the board and everything you do on it */}
        <main className="game-page__main">
          {/* tiles round the edge, dice in the middle */}
          <Board>{!winners && <DiceRoller />}</Board>

          {(challenge || hasMyOpenChallenge) && (
            <section className="pixel-window pixel-window--alert game-page__challenge">
              {challenge?.challenge ? (
                <ChallengeModal
                  key={`${challenge.challenge._id}-${challenge.expiresAt}`}
                  challenge={challenge.challenge}
                  expiresAt={challenge.expiresAt}
                  multiplayer={true}
                  onSubmitFlag={submitFlag}
                  onClose={() => giveUpChallenge()}
                />
              ) : (
                <>
                  <header className="pixel-window__bar">
                    <span>SYSTEM ALERT // CHALLENGE</span>
                    <span className="pixel-window__x" aria-hidden="true">X</span>
                  </header>
                  <div className="game-page__challenge-body">
                    <p>Challenge details unavailable.</p>
                    <button
                      className="game-page__giveup"
                      onClick={giveUpChallenge}
                    >
                      Give up
                    </button>
                  </div>
                </>
              )}
            </section>
          )}
        </main>

        {/* right: the players, next to the board */}
        <aside className="game-page__side">
          <PlayerList />
          <button className="game-page__back" onClick={() => navigate("/lobby")}>Back to Lobby</button>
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
