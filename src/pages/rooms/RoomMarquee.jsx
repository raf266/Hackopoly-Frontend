import SprayText from '../../components/spray/SprayText'
import { LETTERS } from '../../components/spray/sprayLetters'
import './RoomMarquee.css'

const PAINT = '#ff1a1a'

// small hash, so the same room always gets the same sprayed letter
function hash(str) {
  let h = 2166136261
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

// The room's name as a giant scrolling strip between two red lines.
// One letter of the name has another letter sprayed over it in red.
function RoomMarquee({ name, seed = '' }) {
  const word = (name || 'Untitled Room').toUpperCase()
  const h = hash(seed + word)

  // which letter gets tagged, and what is sprayed over it (always a different letter)
  const spots = [...word].map((ch, i) => (LETTERS[ch] ? i : -1)).filter((i) => i >= 0)
  const at = spots.length ? spots[h % spots.length] : -1
  const pool = Object.keys(LETTERS).filter((k) => /[A-Z]/.test(k) && k !== word[at])
  const tag = pool[(h >>> 8) % pool.length]

  // enough copies to fill a wide screen; an even number so the loop is seamless
  const copies = 2 * Math.max(2, Math.ceil(24 / word.length))
  const seconds = (copies / 2) * (word.length + 3) * 0.9

  const copy = (k) => (
    <span key={k} className="room-marquee__copy">
      {at < 0 ? word : (
        <>
          {word.slice(0, at)}
          <span className="room-marquee__hit">
            {word[at]}
            <span className="room-marquee__tag">
              <SprayText word={tag} color={PAINT} rotate={-4} delay={200} />
            </span>
          </span>
          {word.slice(at + 1)}
        </>
      )}
    </span>
  )

  return (
    <h1 className="room-marquee" aria-label={name || 'Untitled Room'}>
      <span className="room-marquee__track" aria-hidden="true" style={{ animationDuration: `${seconds}s` }}>
        {Array.from({ length: copies }, (_, k) => copy(k))}
      </span>
    </h1>
  )
}

export default RoomMarquee
