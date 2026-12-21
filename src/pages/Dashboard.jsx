import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getDashboard } from "../services/profile"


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

  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading dashboard...</p>;

  return (
    <main className="dashboard">
      <h1>Welcome, {data.username}</h1>

      <div className="dashboard-actions">
        <Link to="/rooms/create">Create Room</Link>
        <Link to="/rooms/join">Join Room</Link>
        <Link to="/practice">Practice Mode</Link>
        
        <Link to="/match-history">
          View My Match History
        </Link>
      </div>

      <section>
        <h2>Your Summary</h2>
        <p>XP: {data.xp}</p>
        <p>Rank: {data.rank}</p>
        <p>Coins won: {data.coinsWon}</p>
      </section>

      <section>
        <h2>Recent Matches</h2>

        {data.recentMatches.length === 0 ? (
          <p>No matches yet.</p>
        ) : (
          data.recentMatches.map((match) => (
            <div key={match.matchId}>
              <p>{match.result}</p>
              <p>Score: {match.score}</p>
              <p>Coins: {match.coins}</p>
              <p>
                {match.endedAt &&
                  new Date(match.endedAt).toLocaleDateString()}
              </p>

            </div>
          ))
        )}
      </section>

      <section>
        <h2>Active Games</h2>

        {data.activeGames.length === 0 ? (
          <p>You are not in an active game.</p>
        ) : (
          data.activeGames.map((game) => (
            <div key={game._id}>
              <p>Room: {game.roomCode}</p>
              <p>Status: {game.status}</p>
              <Link to={`/rooms/${game.roomCode}`}>Rejoin</Link>
              

            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default Dashboard;
