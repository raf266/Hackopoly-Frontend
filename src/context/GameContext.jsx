import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import socket, { connectSocket } from "../socket/socket";
import api from "../services/api";
import { BOARD_LAYOUT, QUARANTINE_SQUARE, HACK_PENALTY_MULTIPLIER } from "../components/game/boardLayout";
import { TERRITORIES } from "../components/hackopoly/territories";



const GameContext = createContext(null);

const idOf = (value) => String(value?._id ?? value ?? "");

export function GameProvider({ code, user, children }) {
  const [room, setRoom] = useState(null); 
  const [territoryInfo, setTerritoryInfo] = useState([]);
  const [lastRoll, setLastRoll] = useState(null); 
  const [challenge, setChallenge] = useState(null); 
  const [winners, setWinners] = useState(null); 
  const [online, setOnline] = useState({}); 
  // the last thing a square did to someone: { userId, text } (Start bonus, Security Alert, Breach!)
  const [notice, setNotice] = useState(null);
  const [alertCard, setAlertCard] = useState(null); // the Security Alert card being drawn
  const dismissAlertCard = useCallback(() => setAlertCard(null), []);
  const [error, setError] = useState("");

  const upperCode = String(code).toUpperCase();
  // the latest room, for naming players and territories inside the socket listeners
  const roomRef = useRef(null);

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
        // everyone else in the game is offline until they come back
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
      roomRef.current = state;
      // keep the Sudden Death challenge open: it lives in room.suddenDeath, not pendingChallenge
      if (!state.pendingChallenge?.challengeId && state.status !== "suddenDeath") setChallenge(null);
      if (state.status === "finished") {
        setChallenge(null);
        setWinners(state.winners.map(idOf));
      }
    }
    const onRolled = (data) => {
      setLastRoll(data);
      if (data.startBonus) setNotice({ userId: data.userId, text: `passed GO: +${data.startBonus} coins` });
    };
    // a Security Alert card, drawn on the server: { userId, card: { code, title, text, good, ... } }
    const onAlert = ({ userId, card }) => {
      setNotice({ userId, text: `drew a Security Alert. ${card.title}: ${card.text}` });
      setAlertCard({ ...card, userId, id: Date.now() }); // a new id draws the card again
    };
    const onQuarantined = ({ userId }) =>
      setNotice({ userId, text: "was breached! Straight to Quarantine, and misses the next turn." });
    // Pay or Hack results, for everyone: "Alice paid Bob 60 coins…", "Alice hacked the Database…"
    const nameOf = (id) =>
      roomRef.current?.players.find((p) => idOf(p.user) === idOf(id))?.user?.username ?? "someone";
    const territoryName = (i) => TERRITORIES[i]?.name ?? "territory";
    const onToll = ({ payer, owner, territory, toll, short }) =>
      setNotice({
        userId: payer,
        text: `paid ${nameOf(owner)} a ${toll}-coin toll on the ${territoryName(territory)}${short ? " (all they had)" : ""}.`,
      });
    const onHacked = ({ attacker, owner, territory, reward }) =>
      setNotice({
        userId: attacker,
        text: `⚡ hacked the ${territoryName(territory)} from ${nameOf(owner)}!${reward ? ` +${reward} coins` : ""}`,
      });
    const onHackFailed = ({ attacker, owner, territory, penalty, reason }) =>
      setNotice({
        userId: attacker,
        text: `🛡️ ${reason === "wrongFlag" ? "got the flag wrong on" : "couldn't break"} ${nameOf(owner)}'s ${territoryName(territory)} and pays ${penalty} coins.`,
      });
    // one try: a wrong flag on a free territory ends the challenge
    const onFailed = ({ userId, territory }) =>
      setNotice({ userId, text: `got the flag wrong. No capture of the ${territoryName(territory)}.` });
    const onChanged = () => setLastRoll(null);
    const onOver = ({ winners }) => setWinners(winners.map(idOf));
    const onOnline = ({ userId }) => setOnline((o) => ({ ...o, [idOf(userId)]: true }));
    const onOffline = ({ userId }) => setOnline((o) => ({ ...o, [idOf(userId)]: false }));
    const onChallengeOpen = (data) => setChallenge(data); // sent only to the player who landed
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
    socket.on("event:triggered", onAlert);
    socket.on("player:quarantined", onQuarantined);
    socket.on("territory:toll", onToll);
    socket.on("territory:hacked", onHacked);
    socket.on("territory:hackFailed", onHackFailed);
    socket.on("challenge:failed", onFailed);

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
      socket.off("event:triggered", onAlert);
      socket.off("player:quarantined", onQuarantined);
      socket.off("territory:toll", onToll);
      socket.off("territory:hacked", onHacked);
      socket.off("territory:hackFailed", onHackFailed);
      socket.off("challenge:failed", onFailed);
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

    // the 16 squares (BOARD_LAYOUT); territory squares get their territory's details and state
    const infoByNumber = Object.fromEntries(territoryInfo.map((t) => [t.boardIndex, t]));
    const usernameById = Object.fromEntries(players.map((p) => [idOf(p.user), p.user?.username]));
    const board = BOARD_LAYOUT.map((layout, square) => {
      const here = players.filter((p) => p.position === square);
      const base = { ...layout, square, playersHere: here };
      if (layout.type !== "territory") return base;

      const state = room.territories[layout.territory] || {};
      return {
        ...TERRITORIES[layout.territory], // the built-in name and price, if the database lacks them
        ...infoByNumber[layout.territory],
        ...state,
        ...base,
        ownerName: state.owner ? usernameById[idOf(state.owner)] : null,
        isMine: Boolean(state.owner) && idOf(state.owner) === myId,
      };
    });

    // sent to Quarantine by Breach! and still waiting out the missed turn
    const isQuarantined = (p) => p.position === QUARANTINE_SQUARE && p.skipNextTurn;

    const pending = room.pendingChallenge;
    const hasOpenChallenge = Boolean(pending?.challengeId);
    const hasMyOpenChallenge = hasOpenChallenge && idOf(pending.player) === myId;

    // Pay or Hack: someone landed on another player's territory and is choosing
    // (comes from game state, so it is back after a refresh)
    const pd = room.pendingDecision;
    const territorySquare = (index) => board.find((t) => t.type === "territory" && t.territory === index);
    const decision = pd?.player
      ? {
          ...pd,
          playerName: usernameById[idOf(pd.player)],
          mine: idOf(pd.player) === myId,
          tile: territorySquare(pd.territoryIndex),
        }
      : null;
    // ...or is hacking one right now
    const hack = hasOpenChallenge && pending.kind === "hack"
      ? {
          playerName: usernameById[idOf(pending.player)],
          mine: idOf(pending.player) === myId,
          ownerName: usernameById[idOf(pending.owner)],
          tile: territorySquare(pending.territoryIndex),
          territoryIndex: pending.territoryIndex,
          penalty: (pending.toll || 0) * HACK_PENALTY_MULTIPLIER,
        }
      : null;

    return {
      players,
      myPlayer,
      currentPlayer,
      isMyTurn,
      isHost,
      board,
      isQuarantined,
      hasOpenChallenge,
      hasMyOpenChallenge,
      decision,
      hack,
      canRoll: isMyTurn && !room.turnRolled,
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

  const actions = useMemo(
    () => ({
      startGame: () => send("game:start"),
      rollDice: () => send("turn:roll"),
      giveUpChallenge: () => send("challenge:giveUp"),
      payToll: () => send("territory:payToll"),
      hackTerritory: () => send("territory:hack"),
      submitFlag: (flag) =>
        send("challenge:submit", {
          challengeId: challenge?.challenge?._id ?? challenge?.challengeId ?? room?.pendingChallenge?.challengeId,
          flag,
        }),
      clearError: () => setError(""),
    }),
    [send, challenge, room]
  );

  const value = {
    code: upperCode,
    user,
    room,
    lastRoll,
    challenge,
    winners,
    notice,
    alertCard,
    dismissAlertCard,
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
  if (!ctx) throw new Error("useGame() must be used inside <GameProvider>");
  return ctx;
}
