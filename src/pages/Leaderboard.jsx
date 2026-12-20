import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getLeaderboard } from "../services/profile";
import SprayText from "../components/spray/SprayText";
import Avatar from "../components/Avatar";
import Logo from "../components/hackopoly/Logo";
import "./rooms/Hub.css";
import "./Leaderboard.css";

// each player's own avatar: the colour and token they picked on their profile
function PlayerAvatar({ player, className }) {
  return (
    <Avatar
      className={className}
      name={player.username}
      color={player.avatarColor}
      token={player.avatarToken}
    />
  );
}

function Crown() {
  return (
    <svg className="lb__crown" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" />
    </svg>
  );
}

function Name({ player }) {
  return (
    <>
      <Link to={`/profile/${player.userId}`}>{player.username}</Link>
      {player.isYou && <span className="lb__you">You</span>}
    </>
  );
}

// one of the top three: place, their avatar in a ring, name, XP
function Podium({ player }) {
  if (!player) return <li className="lb__spot lb__spot--empty" aria-hidden="true" />;
  const first = player.position === 1;
  return (
    <li className={`lb__spot lb__spot--${player.position}${player.isYou ? " lb__spot--you" : ""}`}>
      <span className="lb__place">
        <span className="sr-only">Place </span>#{player.position}
      </span>
      <span className="lb__ring">
        {first && <Crown />}
        <PlayerAvatar player={player} className="lb__face" />
      </span>
      <b className="lb__spot-name"><Name player={player} /></b>
      <span className="lb__spot-xp">{player.xp} XP</span>
      <small className="lb__spot-wins">{player.wins} {player.wins === 1 ? "win" : "wins"} · {player.rank}</small>
    </li>
  );
}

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

  const [first, second, third] = players;
  const rest = players.slice(3);

  return (
    <main className="hub lb">
      <div className="hub__ticker" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Top hackers • Most XP • Most wins • Own the network • </span>)}</div>
      </div>

      {/* the title between two Hackopoly badges, boxed in red lines */}
      <header className="lb__band">
        <div className="lb__side" aria-hidden="true">
          <Logo className="lb__logo" />
        </div>
        <div className="lb__middle">
          <h1 className="lb__title" aria-label="Leaderboard">
            <span className="lb__hit" aria-hidden="true">
              L
              <span className="lb__tag">
                <SprayText word="H" color="#ff1a1a" rotate={-6} delay={200} />
              </span>
            </span>
            <span aria-hidden="true">eaderboard</span>
          </h1>
        </div>
        <div className="lb__side" aria-hidden="true">
          <Logo className="lb__logo" />
        </div>
      </header>

      {loading || error || players.length === 0 ? (
        <p className="lb__message">
          {error || (loading ? "Loading leaderboard..." : "No players yet")}
        </p>
      ) : (
        <>
          {/* the top three: second, first (raised), third */}
          <ol className="lb__podium">
            <Podium player={second} />
            <Podium player={first} />
            <Podium player={third} />
          </ol>

          {/* everyone else, as rounded rows */}
          {rest.length > 0 && (
            <ol className="lb__list" start={4}>
              {rest.map((player) => (
                <li key={player.userId} className={`lb__row${player.isYou ? " lb__row--you" : ""}`}>
                  <span className="lb__pos">#{player.position}</span>
                  <PlayerAvatar player={player} className="lb__avatar" />
                  <span className="lb__who">
                    <b><Name player={player} /></b>
                    <small>{player.rank} · {player.wins} {player.wins === 1 ? "win" : "wins"}</small>
                  </span>
                  <span className="lb__xp">{player.xp}<small>XP</small></span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </main>
  );
}

export default Leaderboard;
