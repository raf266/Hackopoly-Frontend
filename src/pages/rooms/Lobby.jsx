import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRooms, getRoom } from '../../services/roomService'
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';

function Lobby() {

    const [rooms, setRooms] = useState([]);
    const [code, setCode] = useState('');
    const [codeError, setCodeError] = useState('');
    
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

    async function handleCodeSubmit(event, close) {
        event.preventDefault();
        const trimmed = code.trim();
        if (!trimmed) {
            setCodeError('Please enter a room code.');
            return;
        }
        try {
            const room = await getRoom(trimmed);
            if (!room) {
                setCodeError(`No room found with code "${trimmed}".`);
                return;
            }
            setCode('');
            setCodeError('');
            close();
            navigate(`/room/${trimmed}`);
        } catch (error) {
            console.error("Error finding room:", error);
            setCodeError(`No room found with code "${trimmed}".`);
        }
    }

    function resetCodeForm() {
        setCode('');
        setCodeError('');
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
      <Popup trigger={<button>Room By Code</button>} modal onClose={resetCodeForm}>
        {(close) => (
          <form onSubmit={(event) => handleCodeSubmit(event, close)}>
            <label htmlFor="room-code">Enter room code:</label>
            <input
              id="room-code"
              type="text"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setCodeError('');
              }}
              autoFocus
            />
            {codeError && <p style={{ color: 'red' }}>{codeError}</p>}
            <button type="submit">Join</button>
            <button type="button" onClick={close}>Cancel</button>
          </form>
        )}
      </Popup>
    </div>
  )
}

export default Lobby