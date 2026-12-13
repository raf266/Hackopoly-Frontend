import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRoom } from '../../services/roomService'

function RoomDetails() {

    const { code } = useParams();
    const [room, setRoom] = useState(null);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        async function loadRoom() {
            try {
                setError('');
                const response = await getRoom(code);
                setRoom(response);
            } catch (error) {
                console.error("Error loading room:", error);
                setError(`No room found with code "${code}".`);
            }
        }
        loadRoom();
    }, [code]);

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
      <p>Players: {room.players.length} / 6</p>
      <p>Max rounds: {room.maxRounds}</p>
      <button onClick={() => navigate('/lobby')}>Back to Lobby</button>
    </div>
  )
}

export default RoomDetails
