import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import { getRoom, updateRoom } from '../../services/roomService'
import socket from '../../socket/socket'
import { T, TOKEN_KEYS, ico, tokenOf } from '../../components/hackopoly/art'
import RoomMarquee from './RoomMarquee'
import TermWindow from './TermWindow'
import './Hub.css'
import './RoomDetails.css'

const MAX_PLAYERS = 6;
const MIN_PLAYERS = 2;

const STATUS = {
    waiting: 'Waiting for players',
    active: 'In game',
    suddenDeath: 'Sudden Death',
    finished: 'Finished',
};

function userIdOf(player) {
    return String(player.user?._id || player.user);
}

function RoomDetails({ user }) {

    const { code } = useParams();
    const [room, setRoom] = useState(null);
    const [error, setError] = useState('');
    const [actionError, setActionError] = useState('');
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(false);
    const [picking, setPicking] = useState(false);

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
        // the game has started (Sudden Death is its tie-breaker at the end)
        if (isPlayer && ['active', 'suddenDeath', 'finished'].includes(room?.status)) {
            navigate(`/game/${room.code}`);
        }
    }, [isPlayer, room?.status, room?.code, navigate]);

    // After a dropped connection, go back into the room
    useEffect(() => {
        if (!isPlayer) return;
        const rejoin = () => socket.emit('game:join', { code });
        socket.on('connect', rejoin);
        return () => socket.off('connect', rejoin);
    }, [isPlayer, code]);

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

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(room.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setActionError(`Copy failed. Share the code ${room.code} by hand.`);
        }
    }

    async function handleRounds(event) {
        const maxRounds = Number(event.target.value);
        setActionError('');
        try {
            await updateRoom(room.code, { maxRounds });
            setRoom((r) => ({ ...r, maxRounds }));
        } catch (err) {
            setActionError(err.response?.data?.message || 'Could not change the rounds');
        }
    }

    function handleToken(token, close) {
        setActionError('');
        socket.emit('room:token', { code, token }, (response) => {
            if (response?.ok) close();
            else setActionError(response?.error || 'Could not change token');
        });
    }

    if (error) {
        return (
            <main className="hub rd">
                <section className="rd__missing">
                    <h1>Room not found</h1>
                    <p>{error}</p>
                    <button className="hub__btn" onClick={() => navigate('/lobby')}>Back to lobby</button>
                </section>
            </main>
        );
    }

    if (!room) return <main className="hub rd"><p className="rd__loading">Loading...</p></main>;

  const hostId = String(room.host?._id || room.host);
  const count = room.players.length;
  const rounds = [...new Set([5, 10, 15, 20, room.maxRounds])].sort((a, b) => a - b);
  const players = room.players.map((p, i) => ({
    id: userIdOf(p),
    name: p.user?.username || 'Player',
    token: tokenOf(p, i),
    host: userIdOf(p) === hostId,
    me: userIdOf(p) === String(user._id),
  }));
  const mine = players.find((p) => p.me);
  const taken = Object.fromEntries(players.filter((p) => !p.me).map((p) => [p.token, p.name]));

  return (
    <main className="hub rd">
      <RoomMarquee name={room.name} seed={room.code} />

      <div className="rd__grid">
        {/* left: the room's code, facts and what you can do */}
        <section className="rd__info" aria-label="Room">
          <div className="rd__code">
            <span className="rd__label">Room code</span>
            <span className="rd__plate">{room.code}</span>
            <button className="hub__btn hub__btn--white" onClick={handleCopy}>{copied ? 'Copied!' : 'Copy code'}</button>
          </div>

          {room.description && <p className="rd__desc">{room.description}</p>}

          <dl className="rd__facts">
            <div>
              <dt>Status</dt>
              <dd><span className={`rd__status rd__status--${room.status}`}>{STATUS[room.status] ?? room.status}</span></dd>
            </div>
            <div>
              <dt>Rounds</dt>
              <dd>
                {isHost && isWaiting ? (
                  <select className="rd__select" value={room.maxRounds} onChange={handleRounds} aria-label="Max rounds">
                    {rounds.map((r) => <option key={r} value={r}>{r} rounds</option>)}
                  </select>
                ) : `${room.maxRounds} rounds`}
              </dd>
            </div>
          </dl>

          <p className="rd__error" role="alert">{actionError}</p>

          <div className="rd__actions">
            {isWaiting && !isPlayer && (
              <button className="hub__btn" onClick={handleJoin} disabled={busy || count >= MAX_PLAYERS}>
                {count >= MAX_PLAYERS ? 'Room full' : 'Join room'}
              </button>
            )}

            {isWaiting && isHost && (
              <button className="hub__btn rd__btn--red" onClick={handleStart} disabled={busy || count < MIN_PLAYERS}>
                Start game
              </button>
            )}

            {isWaiting && isPlayer && (
              <button className="hub__btn hub__btn--white" onClick={handleLeave} disabled={busy}>Leave room</button>
            )}

            <button className="hub__btn hub__btn--white" onClick={() => navigate('/lobby')}>Back to lobby</button>
          </div>

          {isWaiting && isHost && count < MIN_PLAYERS && (
            <p className="rd__hint">Need at least {MIN_PLAYERS} players to start. Share the code with a friend.</p>
          )}
          {isWaiting && isPlayer && !isHost && (
            <p className="rd__hint">Waiting for the host to start the game.</p>
          )}
        </section>

        {/* right: the players, in a big red panel */}
        <section className="rd__players" aria-labelledby="players-title">
          <header className="hub__rooms-head">
            <h2 id="players-title">Players</h2>
            <span className="hub__count">{count} / {MAX_PLAYERS}</span>
            {isWaiting && mine && (
              <button className="hub__btn hub__btn--white" onClick={() => setPicking(true)}>Change my token</button>
            )}
          </header>

          <ul className="rd__list">
            {players.map((p) => (
              <li key={p.id} className={p.me ? 'rd__me' : ''}>
                <span className="rd__token" dangerouslySetInnerHTML={{ __html: ico(p.token) }} />
                <span className="rd__name">
                  <b>{p.name}</b>
                  <small>{T[p.token][0]} token</small>
                </span>
                {p.host && <span className="rd__tag">Host</span>}
                {p.me && <span className="rd__tag rd__tag--you">You</span>}
              </li>
            ))}
            {isWaiting && count < MAX_PLAYERS && (
              <li className="rd__open">
                <span className="rd__token rd__token--empty" />
                <span className="rd__name">
                  <b>{MAX_PLAYERS - count} open {MAX_PLAYERS - count === 1 ? 'seat' : 'seats'}</b>
                  <small>Share the code to fill {MAX_PLAYERS - count === 1 ? 'it' : 'them'}</small>
                </span>
              </li>
            )}
          </ul>
        </section>
      </div>

      <Popup open={picking} onClose={() => setPicking(false)} modal className="term-popup">
        <TermWindow title="Your token" onClose={() => setPicking(false)}>
          <div className="code-form">
            <div className="token-grid">
              {TOKEN_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={mine ? k === mine.token : false}
                  disabled={Boolean(taken[k])}
                  onClick={() => handleToken(k, () => setPicking(false))}
                >
                  <span dangerouslySetInnerHTML={{ __html: ico(k) }} />
                  {taken[k] || T[k][0]}
                </button>
              ))}
            </div>
            <p className="code-form__error" role="alert">{actionError}</p>
            <div className="code-form__buttons">
              <button type="button" className="term__btn" onClick={() => setPicking(false)}>Done</button>
            </div>
          </div>
        </TermWindow>
      </Popup>
    </main>
  )
}

export default RoomDetails
