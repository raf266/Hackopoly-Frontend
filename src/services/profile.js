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


// edit your own username / avatar; the server sends a new sign-in token
export async function updateProfile(changes) {
  const response = await api.put("/profile", changes);
  if (response.data.accessToken) {
    localStorage.setItem("token", response.data.accessToken);
  }
  return response.data.user;
}

export async function changePassword(currentPassword, newPassword) {
  const response = await api.put("/profile/password", { currentPassword, newPassword });
  return response.data;
}


export async function createChallenge(challengeData) {
  const response = await api.post(
    "/api/admin/challenges",
    challengeData
  );
  return response.data;
}