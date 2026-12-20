
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { GameProvider, useGame } from "../../context/GameContext";
import DiceRoller from "../../components/game/DiceRoller";
import PlayerList from "../../components/game/PlayerList";
import Board from "../../components/game/Board";
import "./GamePage.css";
import GameOverPopup from "../../components/game/GameOverPopup";
import ChallengeModal from "../../components/ChallengeModal";

function GameScreen() {
  const navigate = useNavigate();

  const {
    room,
    loading,
    error,
    players,
    challenge,
    hasMyOpenChallenge,
    winners,
    notice,
    giveUpChallenge,
    submitFlag,
  } = useGame();

  const [hideResults, setHideResults] = useState(false);

  const hasWinners = winners?.length > 0;

  useEffect(() => {
    if (room?.status === "waiting") {
      navigate(`/room/${room.code}`);
    }
  }, [room?.status, room?.code, navigate]);

  if (error && !room) {
    return (
      <main className="center-card">
        <section className="panel">
          <p className="error">{error}</p>
          <button onClick={() => navigate("/lobby")}>
            Back to Lobby
          </button>
        </section>
      </main>
    );
  }

  if (loading || !room || room.status === "waiting") {
    return <p className="page muted">Loading game...</p>;
  }

  return (
    <div className="game-page">
      <div className="game-page__layout">
        <main className="game-page__main">
          <Board />

          {(challenge || hasMyOpenChallenge) && (
            <section className="pixel-window pixel-window--alert game-page__challenge">
              {challenge?.challenge ? (
                <ChallengeModal
                  key={`${challenge.challenge._id || challenge.challenge.id}-${challenge.expiresAt}`}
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
                    <span className="pixel-window__x" aria-hidden="true">
                      X
                    </span>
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

        <aside className="game-page__side">
          <header className="game-page__header">
            <h1>{room.name || "Hackopoly"}</h1>

            {error && <p className="error">{error}</p>}

            {notice && !hasWinners && (
              <p className="game-page__notice" role="status">
                <b>
                  {players.find(
                    (p) =>
                      String(p.user._id) === String(notice.userId)
                  )?.user.username ?? "Someone"}
                </b>{" "}
                {notice.text}
              </p>
            )}

            {hasWinners && hideResults && (
              <button
                className="game-page__results"
                onClick={() => setHideResults(false)}
              >
                {room.decidedBy === "draw"
                  ? "Draw!"
                  : "Game over!"}{" "}
                See the ranking
              </button>
            )}
          </header>

          <PlayerList />

          {!hasWinners && room.status === "active" && (
            <section className="game-page__dice" aria-label="Dice">
              <DiceRoller />
            </section>
          )}
        </aside>
      </div>

      {hasWinners && !hideResults && (
        <GameOverPopup
          onClose={() => setHideResults(true)}
          onLobby={() => navigate("/lobby")}
        />
      )}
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
