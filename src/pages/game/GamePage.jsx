
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { GameProvider, useGame } from "../../context/GameContext";
import DiceRoller from "../../components/game/DiceRoller";
import PlayerList from "../../components/game/PlayerList";
import Board from "../../components/game/Board";
import "./GamePage.css";
import GameOverPopup from "../../components/game/GameOverPopup";
import ChallengeModal from "../../components/ChallengeModal";
import DecisionCard from "../../components/game/DecisionCard";

function GameScreen() {
  const navigate = useNavigate();

  const {
    room,
    loading,
    error,
    players,
    user,
    challenge,
    hasMyOpenChallenge,
    winners,
    notice,
    decision,
    hack,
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

  // Only tied players can participate in Sudden Death.
  const inSuddenDeath = room.status === "suddenDeath";

  const canPlaySuddenDeath =
    inSuddenDeath &&
    room.suddenDeath?.eligiblePlayers?.some(
      (id) => String(id?._id ?? id) === String(user?._id)
    );

  const showChallenge = inSuddenDeath
    ? canPlaySuddenDeath && challenge
    : challenge || hasMyOpenChallenge;

  return (
    <div className="game-page">
      <div className="game-page__layout">
        <main className="game-page__main">
          <Board />

          {showChallenge && (
            <section className="pixel-window pixel-window--alert game-page__challenge">
              {challenge?.challenge ? (
                <ChallengeModal
                  key={`${challenge.challenge._id || challenge.challenge.id}-${challenge.expiresAt}`}
                  challenge={challenge.challenge}
                  expiresAt={challenge.expiresAt}
                  multiplayer={true}
                  onSubmitFlag={submitFlag}
                  hack={hack?.mine ? hack : null}
                  onClose={
                    inSuddenDeath
                      ? undefined
                      : () => giveUpChallenge()
                  }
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

            {/* Players who aren't tied watch the Sudden Death challenge. */}
            {inSuddenDeath && !canPlaySuddenDeath && (
              <p className="game-page__notice" role="status">
                ⚡ Sudden Death: the tied players are racing to solve a challenge…
              </p>
            )}

            {/* Show Pay or Hack activity to the other players. */}
            {decision && !decision.mine && (
              <p className="game-page__notice" role="status">
                <b>{decision.playerName ?? "Someone"}</b> is deciding: pay or hack{" "}
                {decision.tile?.ownerName ?? "someone"}'s{" "}
                {decision.tile?.name ?? "territory"}…
              </p>
            )}

            {hack && !hack.mine && (
              <p className="game-page__notice game-page__notice--hack" role="status">
                ⚡ <b>{hack.playerName ?? "Someone"}</b> is hacking{" "}
                {hack.ownerName ?? "someone"}'s{" "}
                {hack.tile?.name ?? "territory"} 🛡️
                {hack.tile?.defenseLevel ?? 1}…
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

      {/* Pay or Hack decision for the player who landed on a territory. */}
      <DecisionCard />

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
