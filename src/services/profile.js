import api from "./api";
export async function getProfile(userId) {
  const response = await api.get(`/profile/${userId}`);
  return response.data;
}


export async function getLeaderboard() {
  const response = await api.get("/leaderboard");
  return response.data;
}

export async function getDashboard() {
  const response = await api.get("/dashboard");

  return response.data;
}

export async function getMatchHistory(userId) {
  const response = await api.get(`/users/${userId}/matches`);
  return response.data;
}

export async function getAdminDashboard() {
  const response = await api.get("/api/admin/dashboard");
  return response.data;
}

