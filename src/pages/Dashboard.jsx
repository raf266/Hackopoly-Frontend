import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getDashboard } from "../services/profile";
import "./rooms/Hub.css";
import "./Stats.css";

function Ticker() {
  return (
    <div className="hub__ticker" aria-hidden="true">
      <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Roll the dice • Crack the servers • Own the network • Climb the ranks • </span>)}</div>
    </div>
  );
}

// a number that rolls up from 0 to its value when the page opens
// (shown straight away for people who turned on reduced motion)
const COUNT_MS = 1100;
function CountUp({ to }) {
  const target = Number(to) || 0;
  const [shown, setShown] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? target : 0
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / COUNT_MS, 1);
      const eased = 1 - (1 - t) ** 3; // quick at first, slowing down at the end
      setShown(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <span className="stats__count">{shown.toLocaleString()}</span>;
}

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch((err) => {
        setError(
          err.response?.data?.message || "Unable to load dashboard"
        );
      });
  }, []);

  if (error || !data) {
    return (
      <main className="hub">
        <Ticker />
        <header className="hub__hero">
          <h1 className="hub__big">Dashboard</h1>
          <p className="hub__sub">{error || "Loading dashboard..."}</p>
        </header>
      </main>
    );
  }

  return (
    <main className="hub">
      <Ticker />

      <header className="hub__hero">
        <h1 className="hub__big">{data.username}</h1>
        <p className="hub__sub">Welcome back, hacker.</p>
      </header>

      {/* your numbers */}
      <section className="stats__tiles" aria-label="Your summary">
        <div className="stats__tile stats__tile--red">
          <small>XP</small>
          <b><CountUp to={data.xp} /></b>
        </div>
        <div className="stats__tile">
          <small>Rank</small>
          {/* the rank is a word, so it slides in instead of counting */}
          <b className="stats__rank-in">{data.rank}</b>
        </div>
        <div className="stats__tile stats__tile--ink">
          <small>Wins</small>
          <b><CountUp to={data.wins} /></b>
        </div>
      </section>

      <nav className="stats__actions" aria-label="Quick actions">
        <Link className="hub__btn" to="/create-room">Create Room</Link>
        <Link className="hub__btn" to="/lobby">Join Room</Link>
        <Link className="hub__btn" to="/challenges">Practice Mode</Link>
        <Link className="hub__btn hub__btn--white" to="/match-history">Match History</Link>
      </nav>

      <section className="hub__rooms">
        <div className="hub__rooms-head">
          <h2>Recent matches</h2>
        </div>

        {data.recentMatches.length === 0 ? (
          <div className="hub__empty">
            <b>No matches yet</b>
            <p>Finish a game and it shows up here.</p>
          </div>
        ) : (
          <ul className="hub__list">
            {data.recentMatches.map((match) => (
              <li key={match.matchId} className="stats__row stats__row--match">
                <span className={`stats__result stats__result--${match.result === "Won" ? "won" : "lost"}`}>
                  {match.result}
                </span>
                <span className="hub__code">{match.roomCode}</span>
                <span className="stats__num"><small>Score</small>{match.score}</span>
                <span className="stats__num"><small>Coins</small>{match.coins}</span>
                <span className="stats__date">
                  {match.endedAt && new Date(match.endedAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="hub__rooms">
        <div className="hub__rooms-head">
          <h2>Active games</h2>
        </div>

        {data.activeGames.length === 0 ? (
          <div className="hub__empty">
            <b>No active games</b>
            <Link className="hub__btn" to="/lobby">Find a room</Link>
          </div>
        ) : (
          <ul className="hub__list">
            {data.activeGames.map((game) => (
              <li key={game._id} className="stats__row stats__row--game">
                <span className="hub__code">{game.code}</span>
                <span className="hub__status">{game.status}</span>
                <Link className="hub__btn" to={`/room/${game.code}`}>Rejoin</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
