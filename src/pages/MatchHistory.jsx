import { useEffect, useState } from "react";
import { getMatchHistory } from "../services/profile";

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

  if (loading) return <p>Loading match history...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="match-history">
      <h1>{data.username}'s Match History</h1>

      {data.matches.length === 0 ? (
        <p>No completed matches yet.</p>
      ) : (
        data.matches.map((match) => (
          <div className="match-card" key={match.matchId}>
            <h2 className={match.result === "Won" ? "won" : "lost"}>
              {match.result}
            </h2>

            <p>Room code: {match.roomCode}</p>
            <p>Score: {match.score}</p>
            <p>Coins: {match.coins}</p>
            <p>
              Finished:{" "}
              {match.finishedAt
                ? new Date(match.finishedAt).toLocaleDateString()
                : "Unknown"}
            </p>
          </div>
        ))
      )}
    </main>
  );
}

export default MatchHistory;
