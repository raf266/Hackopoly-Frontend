import { useCallback, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { getProfile } from "../services/profile";
import Avatar from "../components/Avatar.jsx";
import EditProfile from "../components/EditProfile.jsx";
import BadgeIcon from "../components/hackopoly/BadgeIcon.jsx";
import "./rooms/Hub.css";
import "./Stats.css";
import "./Profile.css";

function Ticker() {
  return (
    <div className="hub__ticker" aria-hidden="true">
      <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Player file • Crack the servers • Own the network • Climb the ranks • </span>)}</div>
    </div>
  );
}

// badges worked out from the player's numbers; each one has its own drawing (keys from badgeArt.js)
const MILESTONES = [
  { badge: "die", title: "First match", text: "Play a game", done: (s) => s.games >= 1 },
  { badge: "medal", title: "First blood", text: "Win a game", done: (s) => s.wins >= 1 },
  { badge: "flag", title: "Flag hunter", text: "Capture 10 flags", done: (s) => s.solves >= 10 },
  { badge: "shield", title: "Veteran", text: "Play 10 games", done: (s) => s.games >= 10 },
  { badge: "crown", title: "Champion", text: "Win 5 games", done: (s) => s.wins >= 5 },
  { badge: "target", title: "Sharpshooter", text: "Win half of 5+ games", done: (s) => s.games >= 5 && s.winRate >= 50 },
];

function Profile({ user, setUser }) {
  const { id } = useParams();
  // ?edit=1 (from the navbar menu) opens the edit pop-up straight away
  const [search, setSearch] = useSearchParams();
  const editing = search.get("edit") === "1";
  const openEdit = () => setSearch({ edit: "1" }, { replace: true });
  const closeEdit = useCallback(() => setSearch({}, { replace: true }), [setSearch]);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile(id)
      .then((data) => setProfile(data))
      .catch((err) => {
        setError(err.response?.data?.message || "Unable to load profile");
      });
  }, [id]);

  if (error || !profile) {
    return (
      <main className="hub">
        <Ticker />
        <header className="hub__hero">
          <h1 className="hub__big">Profile</h1>
          <p className="hub__sub">{error || "Loading profile..."}</p>
        </header>
      </main>
    );
  }

  const mine = user?._id === (profile.userId || id);
  const stats = {
    wins: profile.stats?.wins || 0,
    games: profile.stats?.games || 0,
    solves: profile.stats?.solves || 0,
    winRate: profile.stats?.winRate || 0,
  };
  const xp = profile.xp || 0;
  const goal = profile.nextRankXp || 0;
  const percent = profile.progressPercent ?? (goal ? Math.min(100, Math.round((xp / goal) * 100)) : 100);
  const unlocked = MILESTONES.filter((m) => m.done(stats)).length;

  // after saving: show the new look here, and give the navbar the new name
  function handleSaved(saved) {
    setProfile((p) => ({ ...p, ...saved }));
    setUser?.({ ...user, _id: saved._id, username: saved.username, isAdmin: saved.isAdmin });
  }

  return (
    <main className="hub profile">
      <Ticker />

      {/* the player's ID card */}
      <section className="profile__card" aria-label="Player card">
        <Avatar className="profile__avatar" name={profile.username} color={profile.avatarColor} token={profile.avatarToken} />

        <div className="profile__who">
          <small className="profile__label">Player file{mine && <span className="stats__you">You</span>}</small>
          <h1>{profile.username}</h1>
          <span className="profile__rank">{profile.rank || "Beginner"}</span>
        </div>

        {mine && (
          <button type="button" className="hub__btn hub__btn--white profile__edit" onClick={openEdit}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" /></svg>
            Edit profile
          </button>
        )}

        <div className="profile__xp">
          <div className="profile__xp-head">
            <b>{xp.toLocaleString()} XP</b>
            {goal > 0 && <small>{percent >= 100 ? "Top rank reached" : `${goal.toLocaleString()} XP for next rank`}</small>}
          </div>
          <div
            className="profile__bar"
            role="progressbar"
            aria-label="Progress to next rank"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
      </section>

      {/* the numbers */}
      <section className="stats__tiles profile__tiles" aria-label="Stats">
        <div className="stats__tile stats__tile--red">
          <small>Wins</small>
          <b>{stats.wins}</b>
        </div>
        <div className="stats__tile">
          <small>Games</small>
          <b>{stats.games}</b>
        </div>
        <div className="stats__tile profile__tile--lime">
          <small>Win rate</small>
          <b>{stats.winRate}%</b>
        </div>
        <div className="stats__tile stats__tile--ink">
          <small>Flags</small>
          <b>{stats.solves}</b>
        </div>
      </section>

      <nav className="stats__actions" aria-label="Quick actions">
        {mine && <Link className="hub__btn" to="/match-history">Match History</Link>}
        <Link className="hub__btn" to="/leaderboard">Leaderboard</Link>
        <Link className="hub__btn hub__btn--white" to="/lobby">Back to Lobby</Link>
      </nav>

      {/* badges */}
      <section className="hub__rooms">
        <div className="hub__rooms-head">
          <h2>Badges</h2>
          <span className="hub__count">{unlocked} / {MILESTONES.length}</span>
        </div>

        <ul className="profile__badges">
          {MILESTONES.map((m) => {
            const done = m.done(stats);
            return (
              <li key={m.title} className={`profile__badge${done ? "" : " profile__badge--locked"}`}>
                <span className="profile__badge-icon" aria-hidden="true"><BadgeIcon badge={m.badge} /></span>
                <b>{m.title}</b>
                <small>{m.text}</small>
                <span className="sr-only">{done ? "Unlocked" : "Locked"}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {mine && editing && <EditProfile profile={profile} onSaved={handleSaved} onClose={closeEdit} />}
    </main>
  );
}

export default Profile;
