import { useEffect, useState } from "react";
import { getAdminDashboard } from "../services/profile";
import { Link } from "react-router-dom";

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

  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading dashboard...</p>;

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

    </main>
  );
}

export default AdminDashboard;
