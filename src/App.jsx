import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/SigninPage";
import Dashboard from "./pages/Dashboard";
import { logout } from "./services/authService";
import Profile from "./pages/Profile"
import Leaderboard  from "./pages/Leaderboard"
import MatchHistory from "./pages/MatchHistory"

import { connectSocket, disconnectSocket } from "./socket/socket";
import Lobby from "./pages/rooms/Lobby";
import RoomDetails from "./pages/rooms/RoomDetails";
import GamePage from "./pages/game/GamePage";
import ChallengeArena from "./pages/ChallengeArena";
import AdminDashboard from "./pages/AdminDashboard";
import CreateChallenge from "./pages/CreateChallenge";

function App() {
  function  getUserFromToken (){
    const token = localStorage.getItem("token");

    if (!token) return null;

    return JSON.parse(atob(token.split(".")[1]));
  };


  const [user, setUser] = useState(getUserFromToken());

  useEffect(() => {
    if (user) connectSocket();
    else disconnectSocket();
  }, [user]);

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <div>
      <Navbar user={user} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Homepage user={user} />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage setUser={setUser} />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/sign-in" />}
        />
          <Route
           path="/leaderboard"
          element={user ? <Leaderboard /> : <Navigate to="/sign-in" /> }/>
    <Route
        path="/profile/:id"
        element={
          user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/sign-in" />
        }
      />
<Route
  path="/match-history"
  element={
    user ? <MatchHistory user={user} /> : <Navigate to="/sign-in" />
  }
/>
        <Route path="/lobby" element={user ? <Lobby user={user} /> : <Navigate to="/sign-in" />} />
        <Route path="/create-room" element={user ? <Lobby user={user} startCreating /> : <Navigate to="/sign-in" />} />
        <Route path="/room/:code" element={user ? <RoomDetails user={user} /> : <Navigate to="/sign-in" />} />
        <Route path="/game/:code" element={user ? <GamePage user={user} /> : <Navigate to="/sign-in" />} />
        <Route path="/challenges" element={user ? <ChallengeArena />  : <Navigate to="/sign-in" />}/>
        <Route path="/admin" element={user?.isAdmin ? <AdminDashboard /> : <Navigate to={user ? "/dashboard" : "/sign-in"} />} />
        <Route path="/admin/challenges/create" element={user?.isAdmin ? <CreateChallenge /> : <Navigate to={user ? "/dashboard" : "/sign-in"} />} />
      </Routes>
    </div>
  );
}

export default App;
