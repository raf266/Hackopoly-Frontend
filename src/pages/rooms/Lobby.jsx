import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRooms, getRoom } from '../../services/roomService'
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';

function Lobby() {

    const [rooms, setRooms] = useState([]);
    const [code, setCode] = useState('');

    const navigate = useNavigate();

    async function loadRooms() {
        try {
            const response = await getRooms();
            setRooms(response);
        }
        catch (error) {
            console.error("Error loading rooms:", error);
        }
    }

    async function handleShowRoom(roomCode) {
        try {
            const room = await getRoom(roomCode);
            navigate(`/room/${roomCode}`);
        } catch (error) {
            console.error("Error showing room:", error);
        }
    }

    function handleCodeSubmit(event, close) {
        event.preventDefault();
        const trimmed = code.trim();
        if (!trimmed) return;
        handleShowRoom(trimmed);
        setCode('');
        close();
    }

    useEffect(() => {
        loadRooms();
    }, []);

  return (
    <div>
      <h1>Lobby</h1>

      {rooms.map((room) => (
        <div key={room.code}>
          <h2>{room.name}</h2>
          <p>{room.description}</p>
            <button onClick={() => handleShowRoom(room.code)}>Show Room</button>
        </div>
      ))}

      <button onClick={() => navigate('/create-room')}>Create New Room</button>
      <Popup trigger={<button>Room By Code</button>} modal>
        {(close) => (
          <form onSubmit={(event) => handleCodeSubmit(event, close)}>
            <label htmlFor="room-code">Enter room code:</label>
            <input
              id="room-code"
              type="text"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              autoFocus
            />
            <button type="submit">Join</button>
            <button type="button" onClick={close}>Cancel</button>
          </form>
        )}
      </Popup>
    </div>
  )
}

export default Lobby
