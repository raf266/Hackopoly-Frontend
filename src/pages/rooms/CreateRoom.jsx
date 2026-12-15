import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRoom } from '../../services/roomService'

// Must match the limits on maxRounds in the backend GameRoom model
const MIN_ROUNDS = 5
const MAX_ROUNDS = 20
const ROUND_CHOICES = [5, 10, 15, 20]

// The "Create room" form. It opens in a popup over the lobby.
function CreateRoom({ onCancel }) {

    const [roomName, setRoomName] = useState("")
    const [roomDescription, setRoomDescription] = useState("")
    const [maxRounds, setMaxRounds] = useState(10)
    const [error, setError] = useState("")
    const [busy, setBusy] = useState(false)

    const navigate = useNavigate();

    async function handleCreateRoom(event) {
        event.preventDefault()
        if (maxRounds < MIN_ROUNDS || maxRounds > MAX_ROUNDS) {
            setError(`Max rounds must be between ${MIN_ROUNDS} and ${MAX_ROUNDS}.`)
            return
        }
        setError("")
        setBusy(true)
        try {
            const roomData = {
                name: roomName,
                description: roomDescription,
                maxRounds
            };
            const newRoom = await createRoom(roomData)
            navigate(`/room/${newRoom.code}`)
        } catch (error) {
            console.error("Error creating room:", error)
            setError(error.response?.data?.message || "Could not create room.")
            setBusy(false)
        }
    }

  return (
    <form className="code-form" onSubmit={handleCreateRoom} noValidate>
      <p className="code-form__lead">You'll get a code to share. Up to six players.</p>

      <label className="term__field">
        <span className="term__label">Name:</span>
        <input
          type="text"
          value={roomName}
          placeholder="Friday CTF"
          onChange={(event) => setRoomName(event.target.value)}
          autoFocus
        />
      </label>

      <label className="term__field">
        <span className="term__label">Notes:</span>
        <textarea
          rows={2}
          value={roomDescription}
          placeholder="Optional: who is it for? House rules?"
          onChange={(event) => setRoomDescription(event.target.value)}
        />
      </label>

      <div className="rounds-pick" role="radiogroup" aria-labelledby="rounds-label">
        <span className="term__label" id="rounds-label">Rounds:</span>
        {ROUND_CHOICES.map((r) => (
          <label key={r}>
            <input
              type="radio"
              name="maxRounds"
              value={r}
              checked={maxRounds === r}
              onChange={() => { setMaxRounds(r); setError("") }}
            />
            <span>{r}</span>
          </label>
        ))}
      </div>

      <p className="code-form__error" role="alert">{error}</p>

      <div className="code-form__buttons">
        <button type="submit" className="term__btn term__btn--go" disabled={busy}>
          {busy ? 'Creating...' : 'Create room'}
        </button>
        <button type="button" className="term__btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default CreateRoom
