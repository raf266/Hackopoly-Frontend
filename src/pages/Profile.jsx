import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProfile } from "../services/profile";

function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile(id)
      .then((data) => setProfile(data))
      .catch((err) => {
        setError(
          err.response?.data?.message ||
            "Unable to load profile"
        );
      });
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!profile) return <p>Loading profile...</p>;

  return (
    <main className="profile">
      <h1>{profile.username}</h1>
      <p>Rank: {profile.rank}</p>
      <p>XP: {profile.xp}</p>
      <p>Wins: {profile.stats?.wins || 0}</p>
      <p>Games: {profile.stats?.games || 0}</p>
      <p>Challenges solved: {profile.stats?.solves || 0}</p>
    </main>
  );
}

export default Profile;
