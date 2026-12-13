import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRoom } from '../../services/roomService'

function CreateRoom() {

    const [roomName, setRoomName] = useState("")
    const [roomDescription, setRoomDescription] = useState("")
    const [maxRounds, setMaxRounds] = useState(10)

    const navigate = useNavigate();

    async function handleCreateRoom() {
        try {
            const roomData = { 
                name: roomName,
                description: roomDescription,
                maxRounds: maxRounds
            };
            const newRoom = await createRoom(roomData)
            console.log("Room created:", newRoom)
            navigate(`/lobby/${newRoom.code}`) 
        } catch (error) {
            console.error("Error creating room:", error)
        }
    }

  return (
    <div>
      <h1>Create Room</h1>
        <div>
            <label> Room Name: </label>
            <input
                type="text"
                value={roomName}
                onChange={(event) => setRoomName(event.target.value)}
            />
            <br/>
            <label> Room Description: </label>
            <textarea
              value={roomDescription}
              onChange={(event) => setRoomDescription(event.target.value)}
            />
            <br/>
            <label> Max Rounds: </label>
            <input
              type="number"
              value={maxRounds}
              onChange={(event) => setMaxRounds(parseInt(event.target.value))}
            />
            <br/>
            <button onClick={handleCreateRoom}>Create Room</button>
        </div>
    </div>
  )
}

export default CreateRoom