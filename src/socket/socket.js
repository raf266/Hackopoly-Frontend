import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BACK_END_SERVER_URL, {
  autoConnect: false,
  auth: (cb) => cb({ token: localStorage.getItem("token") }),
});

export const connectSocket = () => {
  if (!socket.connected) socket.connect();
  return socket;
};

export const disconnectSocket = () => {
  if (socket.connected) socket.disconnect();
};

export default socket;
