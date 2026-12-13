import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRoom } from '../../services/roomService'

// Must match the limits on maxRounds in the backend GameRoom model
const MIN_ROUNDS = 5
const MAX_ROUNDS = 20

function CreateRoom() {

    const [roomName, setRoomName] = useState("")
    const [roomDescription, setRoomDescription] = useState("")
    const [maxRounds, setMaxRounds] = useState("10")
    const [error, setError] = useState("")

    const navigate = useNavigate();

    async function handleCreateRoom() {
        const rounds = parseInt(maxRounds, 10)
        if (Number.isNaN(rounds) || rounds < MIN_ROUNDS || rounds > MAX_ROUNDS) {
            setError(`Max rounds must be between ${MIN_ROUNDS} and ${MAX_ROUNDS}.`)
            return
        }
        setError("")
        try {
            const roomData = {
                name: roomName,
                description: roomDescription,
                maxRounds: rounds
            };
            const newRoom = await createRoom(roomData)
            console.log("Room created:", newRoom)
            navigate(`/room/${newRoom.code}`)
        } catch (error) {
            console.error("Error creating room:", error)
            setError(error.response?.data?.message || "Could not create room.")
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
              min={MIN_ROUNDS}
              max={MAX_ROUNDS}
              value={maxRounds}
              onChange={(event) => {
                setMaxRounds(event.target.value)
                setError("")
              }}
            />
            <small> ({MIN_ROUNDS}–{MAX_ROUNDS})</small>
            <br/>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button onClick={handleCreateRoom}>Create Room</button>
        </div>
    </div>
  )
}

export default CreateRoom