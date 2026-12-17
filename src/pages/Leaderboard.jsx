import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getLeaderboard } from "../services/profile";

function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getLeaderboard()
      .then((data) => {
        setPlayers(data.leaderboard);
      })
      .catch((err) => {
        setError(
          err.response?.data?.message ||
            "Unable to load leaderboard"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading leaderboard...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="leaderboard">
      <h1>Leaderboard</h1>

      {players.length === 0 ? (
        <p>No players found.</p>
      ) : (
        players.map((player) => (
          <div
            key={player.userId}
            className={`player ${
              player.position <= 3 ? "top-three" : ""
            } ${player.isYou ? "you" : ""}`}
          >
            <strong>#{player.position}</strong>

            <Link to={`/profile/${player.userId}`}>
              {player.username}
            </Link>

            <span>Rank: {player.rank}</span>
            <span>XP: {player.xp}</span>
            <span>Wins: {player.wins}</span>

            {player.isYou && <b>You</b>}
          </div>
        ))
      )}
    </main>
  );
}

export default Leaderboard;
