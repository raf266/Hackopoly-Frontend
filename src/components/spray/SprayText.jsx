import { useId, useLayoutEffect, useMemo, useRef } from 'react'
import { LETTERS } from './sprayLetters'
import './SprayText.css'

// A graffiti word that tags itself over a heading when the heading scrolls into view:
// each letter is drawn stroke by stroke with a glowing nozzle dot at the tip, then paint drips run down.
// Size and place it from outside: give .spray-text a height (and position it) in the page's CSS.
//
// <SprayText word="PWNED" color="#e8255a" rotate={-4} delay={0} />

const BOX_H = 120 // a letter's box
const DROP = 44 // room under the letters for the drips
const PAD = 14 // room round the outside for the thick strokes
const PER_LETTER = 400 // ms to spray one letter (so a 4-letter word takes about 1.6 s)
const GAP_STROKE = 40 // ms the can lifts between strokes of a letter
const GAP_LETTER = 80 // ms between letters

// small seeded random, so the hand-made wobble is the same every time for the same word
function seeded(str) {
  let a = 2166136261
  for (const c of str) a = Math.imul(a ^ c.charCodeAt(0), 16777619)
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// CSS cubic-bezier() as a JS function of progress 0..1
function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
  const x = (t) => ((ax * t + bx) * t + cx) * t
  const y = (t) => ((ay * t + by) * t + cy) * t
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx
  return (p) => {
    if (p <= 0) return 0
    if (p >= 1) return 1
    let t = p
    for (let i = 0; i < 8; i++) {
      const err = x(t) - p
      const d = dx(t)
      if (Math.abs(err) < 1e-4 || !d) break
      t -= err / d
    }
    return y(Math.min(1, Math.max(0, t)))
  }
}
const ease = cubicBezier(0.6, 0.05, 0.4, 1) // fast start, slow finish

// where each letter goes, its little tilt and bounce, and which drips it gets
function layout(word) {
  const rand = seeded(word)
  const letters = []
  let x = PAD
  for (const ch of word.toUpperCase()) {
    const L = LETTERS[ch]
    const w = L?.w ?? 100
    if (L) {
      const spots = [...L.d].sort(() => rand() - 0.5).slice(0, 1 + Math.floor(rand() * 3))
      letters.push({
        x,
        w,
        dy: (rand() - 0.5) * 14,
        tilt: (rand() - 0.5) * 12,
        strokes: L.s,
        drips: spots.map(([dx, dy]) => ({ x: dx, y: dy, len: 16 + rand() * 40, dur: 450 + rand() * 350 })),
      })
    }
    x += w - 6 // letters crowd a little, like a quick hand
  }
  return { letters, width: x + PAD }
}

function SprayText({ word, color = '#e8255a', rotate = -4, delay = 0, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const rootRef = useRef(null)
  const { letters, width } = useMemo(() => layout(word), [word])
  const height = BOX_H + DROP

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (calm || !('IntersectionObserver' in window)) {
      root.classList.add('spray-text--static') // the finished tag, drips and all
      return () => root.classList.remove('spray-text--static')
    }

    const mains = [...root.querySelectorAll('.spray-text__stroke')]
    const overs = [...root.querySelectorAll('.spray-text__over')]
    const dots = [...root.querySelectorAll('.spray-text__dot')]
    const drips = [...root.querySelectorAll('.spray-text__drips')]
    const strokes = mains.map((el, i) => ({ el, over: overs[i], letter: Number(el.dataset.l), len: el.getTotalLength() }))

    // the timeline: each letter gets about PER_LETTER ms, split between its strokes by their length
    let t = 0
    const letterEnd = []
    letters.forEach((_, li) => {
      const own = strokes.filter((s) => s.letter === li)
      const total = own.reduce((sum, s) => sum + s.len, 0)
      const drawing = Math.max(PER_LETTER - GAP_STROKE * (own.length - 1), own.length * 90)
      own.forEach((s, k) => {
        s.start = t
        s.dur = Math.max(90, (drawing * s.len) / total)
        t += s.dur + (k < own.length - 1 ? GAP_STROKE : 0)
      })
      letterEnd[li] = t
      t += GAP_LETTER
    })
    const end = t

    // hide every stroke until the can gets to it
    for (const s of strokes) {
      for (const el of [s.el, s.over]) {
        el.style.strokeDasharray = `${s.len} ${s.len}`
        el.style.strokeDashoffset = String(s.len)
        el.style.opacity = '0'
      }
    }

    let raf = 0
    let start = 0
    const dripped = new Set()
    const frame = () => {
      const at = performance.now() - start
      let tip = null
      for (const s of strokes) {
        const p = (at - s.start) / s.dur
        if (p <= 0) continue
        const done = ease(Math.min(1, p))
        for (const el of [s.el, s.over]) {
          el.style.opacity = ''
          el.style.strokeDashoffset = String(s.len * (1 - done))
        }
        if (p < 1) tip = { s, along: s.len * done }
      }
      // the nozzle rides on the tip of the stroke being drawn (each letter has its own dot)
      dots.forEach((dot, li) => {
        if (tip && tip.s.letter === li) {
          const pt = tip.s.el.getPointAtLength(tip.along)
          dot.setAttribute('cx', pt.x)
          dot.setAttribute('cy', pt.y)
          dot.style.opacity = '1'
        } else {
          dot.style.opacity = '0'
        }
      })
      // a finished letter starts to drip
      letterEnd.forEach((e, li) => {
        if (at >= e && !dripped.has(li)) {
          dripped.add(li)
          drips[li]?.classList.add('is-on')
        }
      })
      if (at < end) raf = requestAnimationFrame(frame)
      else dots.forEach((dot) => (dot.style.opacity = '0'))
    }

    // play once, when 40% of the heading it sits in is on screen
    const target = root.closest('h1, h2, h3, h4, h5, h6') ?? root.parentElement ?? root
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        start = performance.now() + delay
        raf = requestAnimationFrame(frame)
      },
      { threshold: 0.4 },
    )
    io.observe(target)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      for (const s of strokes) {
        for (const el of [s.el, s.over]) {
          el.style.strokeDasharray = ''
          el.style.strokeDashoffset = ''
          el.style.opacity = ''
        }
      }
      drips.forEach((d) => d.classList.remove('is-on'))
      dots.forEach((dot) => (dot.style.opacity = '0'))
    }
  }, [letters, delay])

  return (
    <span
      ref={rootRef}
      className={`spray-text ${className}`}
      style={{ '--spray-color': color, '--spray-rotate': `${rotate}deg`, aspectRatio: `${width} / ${height}` }}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${width} ${height}`}>
        <defs>
          {/* messy paint: wobbly, jagged edges that break up into spray grain */}
          <filter id={`${uid}-rough`} x="-15%" y="-15%" width="130%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="3" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G" result="jagged" />
            <feGaussianBlur in="jagged" stdDeviation="3" result="soft" />
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" result="grain" />
            {/* solid in the middle of a stroke, dithered into specks where the soft edge fades */}
            <feComposite in="soft" in2="grain" operator="arithmetic" k2="3" k3="-1.2" k4="-0.6" result="speckled" />
            <feFlood floodColor={color} result="paint" />
            <feComposite in="paint" in2="speckled" operator="in" />
          </filter>
          {/* overspray: a wide mist of dots round the strokes */}
          <filter id={`${uid}-over`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" seed="3" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4 2.5" result="speck" />
            <feComposite in="blur" in2="speck" operator="in" />
          </filter>
          {/* the nozzle's soft glow */}
          <filter id={`${uid}-glow`} x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {letters.map((L, li) => (
          <g key={li} transform={`translate(${L.x} ${L.dy}) rotate(${L.tilt} ${L.w / 2} 60)`}>
            <g className="spray-text__overspray" filter={`url(#${uid}-over)`}>
              {L.strokes.map((d, si) => <path key={si} className="spray-text__over" d={d} />)}
            </g>
            <g filter={`url(#${uid}-rough)`}>
              {L.strokes.map((d, si) => <path key={si} className="spray-text__stroke" data-l={li} d={d} />)}
              <g className="spray-text__drips">
                {L.drips.map((drip, di) => (
                  <g
                    key={di}
                    className="spray-text__drip"
                    transform={`translate(${drip.x} ${drip.y})`}
                    style={{ '--len': `${drip.len}px`, '--dur': `${drip.dur}ms` }}
                  >
                    <line x1="0" y1="0" x2="0" y2={drip.len} />
                    <circle r="6.5" />
                  </g>
                ))}
              </g>
            </g>
            <circle className="spray-text__dot" r="17" filter={`url(#${uid}-glow)`} />
          </g>
        ))}
      </svg>
    </span>
  )
}

export default SprayText
