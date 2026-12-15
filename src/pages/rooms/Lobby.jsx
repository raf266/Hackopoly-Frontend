import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import { getRooms, getRoom } from '../../services/roomService'
import CreateRoom from './CreateRoom'
import TermWindow from './TermWindow'
import TokenIcon from '../../components/hackopoly/TokenIcon'
import './Hub.css'

const MAX_PLAYERS = 6

const STATUS = {
  waiting: 'Open',
  active: 'In game',
  finished: 'Finished',
}

// the little red arrow after each card's label
const Arrow = () => (
  <svg className="hub__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h9V3l10 9-10 9v-6H3z" /></svg>
)

// open rooms first, then games in progress, then finished ones
const ORDER = { waiting: 0, active: 1, finished: 2 }

// startCreating: open the "Create room" popup straight away (the /create-room link)
function Lobby({ user, startCreating = false }) {

    const [rooms, setRooms] = useState([]);
    const [loaded, setLoaded] = useState(false);
    const [creating, setCreating] = useState(startCreating);
    const [joining, setJoining] = useState(false);
    const [code, setCode] = useState('');
    const [codeError, setCodeError] = useState('');

    const navigate = useNavigate();

    function loadRooms() {
        return getRooms()
            .then((response) => setRooms(response))
            .catch((error) => console.error("Error loading rooms:", error))
            .finally(() => setLoaded(true));
    }

    useEffect(() => {
        loadRooms();
    }, []);

    async function handleCodeSubmit(event) {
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
            navigate(`/room/${trimmed}`);
        } catch (error) {
            console.error("Error finding room:", error);
            setCodeError(`No room found with code "${trimmed}".`);
        }
    }

    function closeJoin() {
        setJoining(false);
        setCode('');
        setCodeError('');
    }

    function closeCreate() {
        setCreating(false);
        if (startCreating) navigate('/lobby', { replace: true });
    }

    const sorted = [...rooms].sort((a, b) => (ORDER[a.status || 'waiting'] ?? 3) - (ORDER[b.status || 'waiting'] ?? 3));
    const openCount = rooms.filter((r) => !r.status || r.status === 'waiting').length;

  return (
    <main className="hub">
      <div className="hub__ticker" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Roll the dice • Crack the servers • Own the network • Join a room • </span>)}</div>
      </div>

      <header className="hub__hero">
        <h1 className="hub__big">Lobby</h1>
        <p className="hub__sub">Join an open room, or start your own<br />and share the code.</p>
      </header>

      {/* the three things you can do, as tilted cards */}
      <section className="hub__picks" aria-label="Start playing">
        <button className="hub__pick" onClick={() => setCreating(true)}>
          <span className="hub__art" aria-hidden="true">
            <span className="hub__card hub__card--red"><b>New<br />room</b></span>
            <span className="hub__card hub__card--white">
              <TokenIcon token="bot" className="hub__sticker" />
              <b>+ Create</b>
            </span>
          </span>
          <span className="hub__label">Create room <Arrow /></span>
        </button>

        <button className="hub__pick" onClick={() => setJoining(true)}>
          <span className="hub__art" aria-hidden="true">
            <TokenIcon token="key" className="hub__sticker hub__sticker--big" />
            <span className="hub__plate">#A1B2C3</span>
          </span>
          <span className="hub__label">Join by code <Arrow /></span>
        </button>

        <a className="hub__pick" href="#rooms">
          <span className="hub__art" aria-hidden="true">
            <span className="hub__card hub__card--yellow"><TokenIcon token="worm" className="hub__sticker" /></span>
            <span className="hub__card hub__card--maroon"><TokenIcon token="hook" className="hub__sticker" /><b>{openCount} open</b></span>
          </span>
          <span className="hub__label">Open rooms <Arrow /></span>
        </a>
      </section>

      {/* the rooms, in a big red panel */}
      <section className="hub__rooms" id="rooms" aria-labelledby="rooms-title">
        <header className="hub__rooms-head">
          <h2 id="rooms-title">Rooms</h2>
          <span className="hub__count">{openCount} open</span>
          <button className="hub__btn hub__btn--white" onClick={loadRooms}>Refresh</button>
        </header>

        {loaded && rooms.length === 0 ? (
          <div className="hub__empty">
            <b>No rooms yet</b>
            <p>Be the first: create a room and share its code with your friends.</p>
            <button className="hub__btn" onClick={() => setCreating(true)}>Create room</button>
          </div>
        ) : (
          <ul className="hub__list">
            {sorted.map((room) => {
              const status = room.status || 'waiting';
              const seats = room.players?.length ?? 0;
              const open = status === 'waiting';
              const full = open && seats >= MAX_PLAYERS;
              return (
                <li key={room.code} className={`hub__row hub__row--${status}`}>
                  <span className="hub__name">
                    <b>{room.name || 'Untitled Room'}</b>
                    <small>{room.description || 'No description'}</small>
                  </span>

                  <span className="hub__seats" aria-label={`${seats} of ${MAX_PLAYERS} players`}>
                    <span className="hub__dots" aria-hidden="true">
                      {Array.from({ length: MAX_PLAYERS }, (_, i) => <i key={i} className={i < seats ? 'on' : ''} />)}
                    </span>
                    {seats}/{MAX_PLAYERS}
                    {room.maxRounds ? <small>{room.maxRounds} rounds</small> : null}
                  </span>

                  <span className="hub__code">{room.code}</span>

                  <span className="hub__go">
                    {!open && <span className="hub__status">{STATUS[status] ?? status}</span>}
                    <button
                      className={`hub__btn${open && !full ? '' : ' hub__btn--white'}`}
                      onClick={() => navigate(`/room/${room.code}`)}
                    >
                      {open && !full ? 'Join' : 'View'}
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <Popup open={creating} onClose={closeCreate} modal className="term-popup">
        <TermWindow title="New room" onClose={closeCreate}>
          <CreateRoom onCancel={closeCreate} />
        </TermWindow>
      </Popup>

      <Popup open={joining} onClose={closeJoin} modal className="term-popup">
        <TermWindow title="Join room" onClose={closeJoin}>
          <form className="code-form" onSubmit={handleCodeSubmit} noValidate>
            <label className="term__field">
              <span className="term__label">Code:</span>
              <input
                id="room-code"
                className="code-form__code"
                type="text"
                value={code}
                placeholder="A1B2C3"
                maxLength={6}
                autoComplete="off"
                spellCheck="false"
                onChange={(event) => {
                  setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                  setCodeError('');
                }}
                autoFocus
              />
            </label>
            <p className="code-form__error" role="alert">{codeError}</p>
            <div className="code-form__buttons">
              <button type="submit" className="term__btn term__btn--go">Join</button>
              <button type="button" className="term__btn" onClick={closeJoin}>Cancel</button>
            </div>
          </form>
        </TermWindow>
      </Popup>
    </main>
  )
}

export default Lobby
