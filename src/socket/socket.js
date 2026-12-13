import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BACK_END_SERVER_URL, {
  autoConnect: false,
  auth: (cb) => cb({ token: localStorage.getItem("token") }),
});

socket.on("connect_error", (err) => {
  console.log("Socket error:", err.message);
  if (err.message === "Invalid token") {
    localStorage.removeItem("token");
    window.location.href = "/sign-in";
  }
});

export const connectSocket = () => {
  if (!socket.active) socket.connect();
  return socket;
};

export const disconnectSocket = () => socket.disconnect();

export default socket;
