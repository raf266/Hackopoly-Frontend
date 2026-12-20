
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import socket, { connectSocket } from "../socket/socket";
import api from "../services/api";

const GameContext = createContext(null);

const idOf = (value) => String(value?._id ?? value ?? "");

export function GameProvider({ code, user, children }) {
  const [room, setRoom] = useState(null);
  const [territoryInfo, setTerritoryInfo] = useState([]);
  const [lastRoll, setLastRoll] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [winners, setWinners] = useState(null);
  const [online, setOnline] = useState({});
  const [error, setError] = useState("");

  const upperCode = String(code).toUpperCase();

  useEffect(() => {
    api
      .get("/territories")
      .then((res) => setTerritoryInfo(res.data))
      .catch(() => setError("Could not load the board"));
  }, []);

  useEffect(() => {
    connectSocket();

    function join() {
      socket.emit("game:join", { code: upperCode }, (res) => {
        if (!res?.ok) return setError(res?.error || "Could not join the game");

        const here = (res.online || []).map(idOf);

        setOnline((o) => ({
          ...Object.fromEntries(Object.keys(o).map((id) => [id, false])),
          ...Object.fromEntries(here.map((id) => [id, true])),
        }));
      });
    }

    function onState(state) {
      if (state.code !== upperCode) return;

      setRoom(state);

      if (!state.pendingChallenge?.challengeId && state.status !== "suddenDeath") {
        setChallenge(null);
      }

      if (state.status === "finished") {
        setWinners((state.winners || []).map(idOf));
      }
    }

    const onRolled = (data) => setLastRoll(data);
    const onChanged = () => setLastRoll(null);
    const onOver = ({ winners }) => setWinners((winners || []).map(idOf));
    const onOnline = ({ userId }) => setOnline((o) => ({ ...o, [idOf(userId)]: true }));
    const onOffline = ({ userId }) => setOnline((o) => ({ ...o, [idOf(userId)]: false }));
    const onChallengeOpen = (data) => setChallenge(data);
};

    const onGaveUp = ({ userId }) => {
      if (idOf(userId) === idOf(user._id)) setChallenge(null);
    };

    join();

    socket.on("connect", join);
    socket.on("game:state", onState);
    socket.on("turn:rolled", onRolled);
    socket.on("turn:changed", onChanged);
    socket.on("game:over", onOver);
    socket.on("player:online", onOnline);
    socket.on("player:offline", onOffline);
    socket.on("challenge:open", onChallengeOpen);
    socket.on("challenge:gaveUp", onGaveUp);

    return () => {
      socket.emit("game:leave");
      socket.off("connect", join);
      socket.off("game:state", onState);
      socket.off("turn:rolled", onRolled);
      socket.off("turn:changed", onChanged);
      socket.off("game:over", onOver);
      socket.off("player:online", onOnline);
      socket.off("player:offline", onOffline);
      socket.off("challenge:open", onChallengeOpen);
      socket.off("challenge:gaveUp", onGaveUp);
    };
  }, [upperCode, user._id]);

  const derived = useMemo(() => {
    if (!room) return {};

    const myId = idOf(user._id);

    const players = [...room.players].sort((a, b) => a.turnOrder - b.turnOrder);
    const myPlayer = players.find((p) => idOf(p.user) === myId) || null;
    const currentPlayer = players.find((p) => p.turnOrder === room.currentTurn) || null;
    const isMyTurn = room.status === "active" && idOf(currentPlayer?.user) === myId;
    const isHost = idOf(room.host) === myId;

    const infoById = Object.fromEntries(territoryInfo.map((t) => [idOf(t), t]));
    const usernameById = Object.fromEntries(players.map((p) => [idOf(p.user), p.user?.username]));

    const board = room.territories
      .map((state) => {
        const info = infoById[idOf(state.territoryId)] || {};

        return {
          ...info,
          ...state,
          ownerName: state.owner ? usernameById[idOf(state.owner)] : null,
          isMine: Boolean(state.owner) && idOf(state.owner) === myId,
          playersHere: players.filter((p) => p.position === info.boardIndex),
        };
      })
      .sort((a, b) => (a.boardIndex ?? 0) - (b.boardIndex ?? 0));

    const pending = room.pendingChallenge;
    const hasOpenChallenge = Boolean(pending?.challengeId);
    const hasMyOpenChallenge = hasOpenChallenge && idOf(pending.player) === myId;

    const challengeBlocksEnd =
      hasOpenChallenge && (!pending.expiresAt || new Date(pending.expiresAt) > new Date());

    return {
      players,
      myPlayer,
      currentPlayer,
      isMyTurn,
      isHost,
      board,
      hasOpenChallenge,
      hasMyOpenChallenge,
      canRoll: isMyTurn && !room.turnRolled,
      canEndTurn: isMyTurn && room.turnRolled && !challengeBlocksEnd,
    };
  }, [room, territoryInfo, user._id]);

  const send = useCallback(
    (event, data = {}) =>
      new Promise((resolve) => {
        socket.emit(event, data, (res) => {
          if (!res?.ok) setError(res?.error || "Something went wrong");
          else setError("");
          resolve(res);
        });
      }),
    []
  );

  // Listen for the actual challenge result event.
  // The backend does not send a socket acknowledgement for challenge:submit.
  const submitFlag = useCallback(
    (flag) =>
      new Promise((resolve) => {
      const challengeId =
  challenge?.challenge?._id ||
  challenge?.challenge?.id ||
  challenge?.challengeId ||
  room?.pendingChallenge?.challengeId;

        if (!challengeId) {
          resolve({
            ok: false,
            correct: false,
            message: "Challenge ID is missing.",
          });
          return;
        }

        const handleResult = (result) => {
          if (String(result.challengeId) !== String(challengeId)) return;

          socket.off("challenge:result", handleResult);

          if (result.correct) {
            setError("");
          }

          resolve(result);
        };

        socket.on("challenge:result", handleResult);

        socket.emit("challenge:submit", {
          challengeId,
          flag,
        });
      }),
    [challenge, room]
  );

  const actions = useMemo(
    () => ({
      startGame: () => send("game:start"),
      rollDice: () => send("turn:roll"),
      endTurn: () => send("turn:end"),
      giveUpChallenge: () => send("challenge:giveUp"),
      submitFlag,
      clearError: () => setError(""),
    }),
    [send, submitFlag]
  );

  const value = {
    code: upperCode,
    user,
    room,
    lastRoll,
    challenge,
    winners,
    online,
    error,
    loading: !room,
    ...derived,
    ...actions,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);

  if (!ctx) {
    throw new Error("useGame() must be used inside <GameProvider>");
  }

  return ctx;
}
