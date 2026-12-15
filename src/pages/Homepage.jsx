import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import api from '../services/api'
import TokenIcon from '../components/hackopoly/TokenIcon'
import SprayText from '../components/spray/SprayText'
import ScrollType from '../components/scrolltype/ScrollType'
import { boardMarkup } from '../components/hackopoly/art'
import './Homepage.css'

// same as the backend seed; replaced by GET /territories when the server answers
const SEED = [
  { name: 'Email Server', category: 'Phishing Analysis', value: 200 },
  { name: 'Web Server', category: 'Web Security', value: 250 },
  { name: 'Workstation', category: 'Digital Forensics', value: 250 },
  { name: 'Database', category: 'Cryptography', value: 300 },
  { name: 'Dark Market', category: 'OSINT', value: 300 },
  { name: 'Firewall', category: 'Networking', value: 350 },
  { name: 'Cloud Server', category: 'Cloud Security', value: 400 },
  { name: 'Security Operations Center', category: 'Log Analysis', value: 500 },
  { name: 'Data Center', category: 'Mixed', value: 750 },
  { name: 'Headquarters', category: 'Advanced CTF', value: 1000 },
]
const BAND = ['#e0353d', '#1f6fe0', '#f08a1c', '#7b3fe4', '#13a05a', '#d9408f', '#00a6b8', '#c9a50e', '#e0353d', '#0a0f0c']

// the tokens, each saying something they shouldn't
const PANELS = [
  { token: 'horse', color: '#28925b', line: 'Delivery for the firewall. Totally normal horse.' },
  { token: 'hook', color: '#b2ec2f', line: 'URGENT!!! Your password expires. Click here.' },
  { token: 'worm', color: '#e0fac0', line: 'I am already in your database.' },
  { token: 'usb', color: '#28925b', line: 'Found me in the car park? Plug me in.' },
  { token: 'lock', color: '#b2ec2f', line: 'Nobody gets past me. Probably.' },
]

// the story at the end of the black section, written out by the scroll (an empty line starts a new paragraph)
const STORY = `Nobody remembers who left the ports open. The logs don't say. The admins aren't answering.

What we do know: ten servers sit on this board, wide open, and every one of them hides a flag.

Roll the dice. Land on a server. Crack its challenge before the clock hits zero and it's yours. The richest network when the last round ends wins.`

// the boot terminal from the old TV, telling the Headquarters story
const HQ_LINES = [
  'Board.MoveTo("Headquarters");',
  '=> Advanced CTF, worth 1000 coins',
  'Challenge.Load("Advanced CTF");',
  '=> 2:00 on the clock',
  'Flag.Submit("flag{guess}");',
  '[denied] wrong flag, 1:31 left',
  'Flag.Submit("flag{d0nt_tru5t_th3_h34d3rs}");',
  '=> access granted. Headquarters is yours',
]

const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function Ticker({ items, className = '' }) {
  const row = [...items, ...items, ...items]
  return (
    <div className={`tick ${className}`} aria-hidden="true">
      <div>{[...row, ...row].map((t, i) => <span key={i}>{t}<em>•</em></span>)}</div>
    </div>
  )
}

// a word with another word sprayed over it in red, drawn on stroke by stroke when it scrolls into view
function Sprayed({ word, spray }) {
  return (
    <span className="sprayed">
      {word}
      <span className="sprayed__tag">
        <SprayText word={spray.toUpperCase()} color="#e8255a" rotate={-6} delay={150} />
      </span>
    </span>
  )
}

function Terminal() {
  const [shown, setShown] = useState(() => (calm() ? HQ_LINES.length : 0))
  const box = useRef(null)
  useEffect(() => {
    if (calm()) return
    let t
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const tick = (n) => { setShown(n); if (n < HQ_LINES.length) t = setTimeout(() => tick(n + 1), 520) }
      tick(1)
    }, { threshold: 0.4 })
    io.observe(box.current)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])
  return (
    <div className="hq__term" ref={box}>
      <div className="hq__bar"><i /><i /><i /><span>hq · advanced ctf</span></div>
      <pre aria-label="Example of a Headquarters challenge">
        {HQ_LINES.slice(0, shown).map((l) => (l.startsWith('[') ? <b key={l}>{l + '\n'}</b> : <span key={l}>{l + '\n'}</span>))}
        <span className="hq__cur" />
      </pre>
    </div>
  )
}

// three players standing on tiles they own: Web Server, Dark Market, SOC
const OWNED = [
  { t: 'lock', x: 282, y: 542 },
  { t: 'worm', x: 16, y: 112 },
  { t: 'hook', x: 500, y: 18 },
]

// the tokens' comic strip as a film reel that slides left to right as you scroll past it
function FilmStrip() {
  const reel = useRef(null)

  useEffect(() => {
    const el = reel.current
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    function place() {
      frame = 0
      const box = el.parentElement.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the strip comes in at the bottom, 1 when it leaves at the top
      const p = Math.min(1, Math.max(0, (vh - box.top) / (vh + box.height)))
      // starts with its far end in view on the right, ends with its first panel at the left edge
      const start = Math.min(0, window.innerWidth * 0.82 - el.offsetWidth)
      el.style.setProperty('--reel-x', `${start * (1 - p)}px`)
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(place)
    }
    place()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="reel-track">
      <div className="reel" ref={reel}>
        <ol className="strip" aria-label="The tokens">
          {PANELS.map((p) => (
            <li key={p.token} style={{ '--c': p.color }}>
              <p className="strip__say">{p.line}</p>
              <TokenIcon token={p.token} object className="strip__tok" />
            </li>
          ))}
        </ol>
        <div className="reel__end" aria-hidden="true"><span>Hackopoly · the cast</span></div>
      </div>
    </div>
  )
}

function Homepage({ user }) {
  const [territories, setTerritories] = useState(SEED)

  useEffect(() => {
    api.get('/territories')
      .then((res) => {
        const list = [...res.data].sort((a, b) => a.boardIndex - b.boardIndex)
        if (list.length === 10) setTerritories(list)
      })
      .catch(() => {}) // keep the seed list
  }, [])

  const play = user ? '/lobby' : '/sign-up'

  return (
    <main className="loud">
      {/* ---------- hero ---------- */}
      <section className="hero">
        <Ticker items={['Roll the dice', 'Crack the flag', 'Own the server', 'Two to six players', 'The ports are open']} />
        <div className="hero__stage">
          <h1 className="sr-only">Hackopoly, the multiplayer CTF board game</h1>
          {/* MONOPOLY, then HACK gets sprayed over the MON: HACK-OPOLY */}
          <div className="hero__wordwrap" aria-hidden="true">
            <svg className="hero__word" viewBox="0 0 1000 180">
              <text x="0" y="176" textLength="1000" lengthAdjust="spacingAndGlyphs">MONOPOLY</text>
            </svg>
            <SprayText word="HACK" color="#0a0f0c" rotate={-4} delay={700} />
          </div>
          <p className="hero__left">Roll<br />the dice</p>
          <p className="hero__right">crack<br />the flag</p>
          <div className="hero__cast" aria-hidden="true">
            <TokenIcon token="horse" object className="hero__tok hero__tok--a" />
            <TokenIcon token="lock" object className="hero__tok hero__tok--b" />
            <TokenIcon token="worm" object className="hero__tok hero__tok--c" />
          </div>
          <a className="hero__down" href="#story"><span aria-hidden="true">↓</span>The heist<br />has begun</a>
          <div className="hero__cta">
            <Link className="pill" to={play}>{user ? 'Enter the lobby' : 'Play free'}</Link>
          </div>
        </div>
      </section>

      <div className="mega" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Roll · Crack · Own · </span>)}</div>
      </div>

      {/* ---------- story ---------- */}
      <section className="story" id="story">
        <div className="story__window" aria-hidden="true">
          <svg viewBox="0 0 1120 760" dangerouslySetInnerHTML={{ __html: boardMarkup([], { room: false, seats: false, owned: OWNED }) }} />
        </div>
        <h2 className="shout">Ten servers.<br />Zero defences.</h2>

        <FilmStrip />

        <ScrollType text={STORY} flow color="#ffffff" bg="#0a0f0c" />
      </section>

      {/* ---------- call to action ---------- */}
      <section className="era" id="how">
        <h2 className="shout">Time to <Sprayed word="own" spray="pwn" /><br />the network</h2>
        <div className="era__cta">
          {user ? (
            <>
              <Link className="pill" to="/lobby">Join a room</Link>
              <Link className="pill pill--white" to="/create-room">Host a room</Link>
            </>
          ) : (
            <>
              <Link className="pill" to="/sign-up">Create account</Link>
              <Link className="pill pill--white" to="/sign-in">Sign in</Link>
            </>
          )}
        </div>
      </section>

      {/* ---------- the board ---------- */}
      <section className="board-list">
        <p className="kicker">Welcome to the</p>
        <h2 className="shout"><Sprayed word="board" spray="loot" /></h2>
        <p className="board-list__sub">Ten servers. The more one is worth, the harder its flag.</p>
        <ol className="deeds">
          {territories.map((t, i) => (
            <li key={t.name} className={i === 9 ? 'deeds__boss' : ''} style={{ '--band': BAND[i] }}>
              <header><span>#{i}</span><b>{t.name}</b></header>
              <dl>
                <dt>Challenge</dt><dd>{t.category}</dd>
                <dt>Worth</dt><dd>{t.value} coins</dd>
              </dl>
            </li>
          ))}
        </ol>
        <Link className="pill" to={play}>{user ? 'Enter the lobby' : 'Claim your first server'}</Link>
      </section>

      {/* ---------- headquarters ---------- */}
      <section className="hq">
        <div>
          <p className="kicker">Final server · 1000 coins</p>
          <h2 className="shout">Break into<br />headquarters</h2>
          <p className="hq__say">The last square on the board. The Advanced CTF. The hardest flag in the game, and the biggest payout.</p>
          <Link className="pill pill--dark" to={play}>Take the challenge</Link>
        </div>
        <Terminal />
      </section>

      {/* ---------- footer ---------- */}
      <footer className="foot">
        <Ticker items={['Capture', 'Defend', 'Conquer', 'Roll', 'Crack', 'Own']} />
        <svg className="foot__word" viewBox="0 0 1000 150" aria-hidden="true">
          <text x="0" y="132" textLength="1000" lengthAdjust="spacingAndGlyphs">HACKOPOLY</text>
        </svg>
        <p><span>Hackopoly · 2026</span><span>The dice are server-side. Good luck.</span></p>
      </footer>
    </main>
  )
}

export default Homepage
