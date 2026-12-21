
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
// Member 4 replaces the board section with <Board />, Member 2 adds <DiceRoller />
// and <PlayerList />, Member 3 adds <ChallengeModal />.

function GameScreen() {
  const navigate = useNavigate();
  const {
    room, loading, error, players, user,
    challenge, hasMyOpenChallenge, winners, notice, decision, hack,
    giveUpChallenge, submitFlag,
  } = useGame();
  const [hideResults, setHideResults] = useState(false); // the X on the game-over pop-up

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

  // Sudden Death: only the tied players get the challenge, and it can't be given up
  const inSuddenDeath = room.status === "suddenDeath";
  const canPlaySuddenDeath = inSuddenDeath &&
    room.suddenDeath?.eligiblePlayers?.some((id) => String(id?._id ?? id) === String(user?._id));
  const showChallenge = inSuddenDeath ? canPlaySuddenDeath && challenge : (challenge || hasMyOpenChallenge);

  return (
    <div className="game-page">
      <div className="game-page__layout">
        {/* left: the board and everything you do on it */}
        <main className="game-page__main">
          {/* tiles round the edge, the name and the alert cards in the middle */}
          <Board />

          {showChallenge && (
            <section className="pixel-window pixel-window--alert game-page__challenge">
              {challenge?.challenge ? (
                <ChallengeModal
                  key={`${challenge.challenge._id}-${challenge.expiresAt}`}
                  challenge={challenge.challenge}
                  expiresAt={challenge.expiresAt}
                  multiplayer={true}
                  onSubmitFlag={submitFlag}
                  hack={hack?.mine ? hack : null}
                  onClose={inSuddenDeath ? undefined : () => giveUpChallenge()}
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

        {/* right: the room name and what just happened, then the players.
            Up here so the board can start under the navbar and fit the window */}
        <aside className="game-page__side">
          <header className="game-page__header">
            <h1>{room.name || "Hackopoly"}</h1>
            {error && <p className="error">{error}</p>}
            {/* what a square just did: passing GO, a Security Alert, a Breach! */}
            {notice && !winners && (
              <p className="game-page__notice" role="status">
                <b>{players.find((p) => String(p.user._id) === String(notice.userId))?.user.username ?? "Someone"}</b>{" "}
                {notice.text}
              </p>
            )}

            {/* everyone who isn't tied watches the race */}
            {inSuddenDeath && !canPlaySuddenDeath && (
              <p className="game-page__notice" role="status">
                ⚡ Sudden Death: the tied players are racing to solve a challenge…
              </p>
            )}

            {/* Pay or Hack, as everyone else sees it */}
            {decision && !decision.mine && (
              <p className="game-page__notice" role="status">
                <b>{decision.playerName ?? "Someone"}</b> is deciding: pay or hack{" "}
                {decision.tile?.ownerName ?? "someone"}'s {decision.tile?.name ?? "territory"}…
              </p>
            )}
            {hack && !hack.mine && (
              <p className="game-page__notice game-page__notice--hack" role="status">
                ⚡ <b>{hack.playerName ?? "Someone"}</b> is hacking {hack.ownerName ?? "someone"}'s{" "}
                {hack.tile?.name ?? "territory"} 🛡️{hack.tile?.defenseLevel ?? 1}…
              </p>
            )}

            {/* once the pop-up is closed, this brings the ranking back */}
            {winners && hideResults && (
              <button className="game-page__results" onClick={() => setHideResults(false)}>
                {room.decidedBy === "draw" ? "Draw!" : "Game over!"} See the ranking
              </button>
            )}
          </header>
          <PlayerList />
          {/* the dice under the players, with the turn timer, down at the bottom of the column
              (no Back to Lobby here: the navbar has Lobby, and the game-over pop-up its own button) */}
          {!winners && (
            <section className="game-page__dice" aria-label="Dice">
              <DiceRoller />
            </section>
          )}
        </aside>
      </div>

      {/* Pay or Hack: only for the player who landed on someone else's territory */}
      <DecisionCard />

      {/* a draw: Sudden Death ended with nobody solving it, so the tied players share it */}
      {winners && !hideResults && (
        <GameOverPopup onClose={() => setHideResults(true)} onLobby={() => navigate("/lobby")} />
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
