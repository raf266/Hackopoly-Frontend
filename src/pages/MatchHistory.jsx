import { useEffect, useState } from "react";
import { getMatchHistory } from "../services/profile";
import SprayText from "../components/spray/SprayText";
import Logo from "../components/hackopoly/Logo";
import "./rooms/Hub.css";
import "./Leaderboard.css";
import "./MatchHistory.css";

function MatchHistory({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = user?._id || user?.id;

    if (!userId) {
      setError("User information is missing.");
      setLoading(false);
      return;
    }

    getMatchHistory(userId)
      .then((result) => setData(result))
      .catch((err) => {
        setError(
          err.response?.data?.message ||
            "Unable to load match history."
        );
      })
      .finally(() => setLoading(false));
  }, [user]);

  const matches = data?.matches ?? [];
  const wins = matches.filter((match) => match.result === "Won").length;

  return (
    <main className="hub lb mh">
      <div className="hub__ticker" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Every game • Every win • Every loss • Own the network • </span>)}</div>
      </div>

      {/* the title between two Hackopoly badges, boxed in red lines (styles in Leaderboard.css) */}
      <header className="lb__band">
        <div className="lb__side" aria-hidden="true">
          <Logo className="lb__logo" />
        </div>
        <div className="lb__middle">
          <h1 className="lb__title" aria-label="Match history">
            <span className="lb__hit" aria-hidden="true">
              M
              <span className="lb__tag">
                <SprayText word="H" color="#ff1a1a" rotate={-6} delay={200} />
              </span>
            </span>
            <span aria-hidden="true">atches</span>
          </h1>
        </div>
        <div className="lb__side" aria-hidden="true">
          <Logo className="lb__logo" />
        </div>
      </header>

      {loading || error ? (
        <p className="lb__message">{error || "Loading match history..."}</p>
      ) : (
        <section className="mh__body">
          {/* whose history, and the totals */}
          <div className="mh__head">
            <h2>{data.username}</h2>
            <ul className="mh__totals">
              <li><b>{matches.length}</b> played</li>
              <li className="mh__total--won"><b>{wins}</b> won</li>
              <li><b>{matches.length - wins}</b> lost</li>
            </ul>
          </div>

          {matches.length === 0 ? (
            <p className="mh__empty">
              <b>No completed matches yet</b>
              Finish a game and it shows up here.
            </p>
          ) : (
            <ol className="mh__list">
              {matches.map((match) => {
                const won = match.result === "Won";
                return (
                  <li key={match.matchId} className={`mh__row${won ? " mh__row--won" : ""}`}>
                    <span className={`mh__result mh__result--${won ? "won" : "lost"}`}>
                      {match.result}
                    </span>
                    <span className="mh__code">{match.roomCode}</span>
                    <span className="mh__num"><small>Score</small>{match.score}</span>
                    <span className="mh__num"><small>Coins</small>{match.coins}</span>
                    <span className="mh__date">
                      {match.finishedAt
                        ? new Date(match.finishedAt).toLocaleDateString()
                        : "Unknown"}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}
    </main>
  );
}

export default MatchHistory;
