import { useEffect, useState } from "react";
import { getAdminDashboard } from "../services/profile";
import { Link } from "react-router-dom";
import "./rooms/Hub.css";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const dashboardData = await getAdminDashboard();
        setData(dashboardData);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load admin dashboard"
        );
      }
    }

    loadDashboard();
  }, []);

  const stats = data && [
    { label: "Total users", value: data.summary.totalUsers },
    { label: "Active games", value: data.summary.activeGames },
    { label: "Finished games", value: data.summary.finishedGames },
    { label: "Total challenges", value: data.summary.totalChallenges },
    { label: "Total submissions", value: data.summary.totalSubmissions },
  ];

  return (
    <main>
      <h1>Admin Dashboard</h1>

      <p>Total users: {data.summary.totalUsers}</p>
      <p>Active games: {data.summary.activeGames}</p>
      <p>Finished games: {data.summary.finishedGames}</p>
      <p>Total challenges: {data.summary.totalChallenges}</p>
      <p>Total submissions: {data.summary.totalSubmissions}</p>
  <Link to="/admin/challenges/create">
    <button type="button">Create Challenge</button>
  </Link>
    <main className="hub admin">
      <div className="hub__ticker" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Admin access • Watch the network • Players, games, challenges • Root only • </span>)}</div>
      </div>

      <header className="hub__hero">
        <h1 className="hub__big">Admin Dashboard</h1>
      </header>

      <section className="hub__rooms">
        <div className="hub__rooms-head">
          <h2>Overview</h2>
          <Link className="hub__btn admin__create" to="/challenges">Create Challenge</Link>
        </div>

        {error && <div className="hub__empty" role="alert"><b>{error}</b></div>}

        {!error && !data && <div className="hub__empty"><b>Loading dashboard...</b></div>}

        {!error && stats && (
          <dl className="admin__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="admin__stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value.toLocaleString()}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
