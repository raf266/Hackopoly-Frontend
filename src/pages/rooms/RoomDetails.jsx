import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRoom } from '../../services/roomService'
import socket from '../../socket/socket'

const MAX_PLAYERS = 6;
const MIN_PLAYERS = 2;

function userIdOf(player) {
    return String(player.user?._id || player.user);
}

function RoomDetails({ user }) {

    const { code } = useParams();
    const [room, setRoom] = useState(null);
    const [error, setError] = useState('');
    const [actionError, setActionError] = useState('');
    const [busy, setBusy] = useState(false);

    const navigate = useNavigate();

    const isPlayer = room ? room.players.some((p) => userIdOf(p) === String(user._id)) : false;
    const isHost = room ? String(room.host?._id || room.host) === String(user._id) : false;
    const isWaiting = room?.status === 'waiting';

    useEffect(() => {
        async function loadRoom() {
            try {
                setError('');
                const response = await getRoom(code);
                setRoom(response);

                // Members subscribe to live updates for this room
                if (response.players.some((p) => userIdOf(p) === String(user._id))) {
                    socket.emit('game:join', { code });
                }
            } catch (error) {
                console.error("Error loading room:", error);
                setError(`No room found with code "${code}".`);
            }
        }
        loadRoom();

        function handleGameState(state) {
            if (state.code === code.toUpperCase()) setRoom(state);
        }

        socket.on('game:state', handleGameState);
        return () => {
            socket.off('game:state', handleGameState);
        };
    }, [code, user._id]);

    useEffect(() => {
        if (isPlayer && (room?.status === 'active' || room?.status === 'finished')) {
            navigate(`/game/${room.code}`);
        }
    }, [isPlayer, room?.status, room?.code, navigate]);

    function handleJoin() {
        setBusy(true);
        setActionError('');
        socket.emit('room:join', { code }, (response) => {
            setBusy(false);
            if (!response?.ok) setActionError(response?.error || 'Could not join room');
        });
    }

    function handleLeave() {
        setBusy(true);
        setActionError('');
        socket.emit('room:leave', { code }, (response) => {
            setBusy(false);
            if (response?.ok) navigate('/lobby');
            else setActionError(response?.error || 'Could not leave room');
        });
    }

    function handleStart() {
        setBusy(true);
        setActionError('');
        socket.emit('game:start', {}, (response) => {
            setBusy(false);
            if (!response?.ok) setActionError(response?.error || 'Could not start game');
        });
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={() => navigate('/lobby')}>Back to Lobby</button>
            </div>
        );
    }

    if (!room) return <p>Loading...</p>;

  return (
    <div>
      <h1>{room.name || 'Untitled Room'}</h1>
      <p>Code: {room.code}</p>
      <p>{room.description}</p>
      <p>Status: {room.status}</p>
      <p>Max rounds: {room.maxRounds}</p>

      <h2>Players ({room.players.length} / {MAX_PLAYERS})</h2>
      <ul>
        {room.players.map((p) => (
          <li key={userIdOf(p)}>
            {p.user?.username || 'Player'}
            {userIdOf(p) === String(room.host?._id || room.host) && ' (host)'}
            {userIdOf(p) === String(user._id) && ' (you)'}
          </li>
        ))}
      </ul>

      {actionError && <p style={{ color: 'red' }}>{actionError}</p>}

      {isWaiting && !isPlayer && (
        <button onClick={handleJoin} disabled={busy || room.players.length >= MAX_PLAYERS}>
          {room.players.length >= MAX_PLAYERS ? 'Room Full' : 'Join Room'}
        </button>
      )}

      {isWaiting && isHost && (
        <button onClick={handleStart} disabled={busy || room.players.length < MIN_PLAYERS}>
          Start Game
        </button>
      )}
      {isWaiting && isHost && room.players.length < MIN_PLAYERS && (
        <p>Need at least {MIN_PLAYERS} players to start.</p>
      )}

      {isWaiting && isPlayer && (
        <button onClick={handleLeave} disabled={busy}>Leave Room</button>
      )}

      <button onClick={() => navigate('/lobby')}>Back to Lobby</button>
    </div>
  )
}

export default RoomDetails
