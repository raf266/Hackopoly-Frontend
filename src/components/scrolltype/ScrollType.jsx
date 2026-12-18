import { useEffect, useMemo, useRef } from 'react'
import './ScrollType.css'

// Story text that writes itself letter by letter as you scroll down, and un-writes as you scroll back up.
// The section is tall; the text sticks on screen while you scroll through it, and the scroll position
// decides how much is written. The last few letters (the "tip") are still growing in from a flat dash.
// Scrolling only touches a CSS variable (--t) on each letter, so React never re-renders on scroll.
//
// <ScrollType text={STORY} height="300vh" color="#0d0d0d" bg="#2f9e57" />   pinned: the text sticks while you scroll a tall section
// <ScrollType text={STORY} flow color="#fff" bg="#0a0f0c" />                  flow: the text stays in place and writes itself
//                                                                              as it scrolls up through the screen

const TIP = 6 // how many letters are still growing at the writing tip

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

// "\n\n" splits paragraphs; inside a paragraph, line breaks are just spaces
function parse(text) {
  let index = 0
  return text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .map((p) =>
      p.split(' ').map((word) => [...word].map((ch) => ({ ch, i: index++ }))),
    )
}

// the hint at the bottom: a little pink capture-the-flag flag, wearing the bandit mask
function FlagIcon() {
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true">
      <rect x="5" y="3" width="4" height="43" rx="2" fill="currentColor" />
      <path d="M9 6q8-3 14 0t14 0v19q-8 3-14 0t-14 0z" fill="#e8255a" stroke="#0d0d0d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 11.5q14-2 28 0v6q-14-2-28 0z" fill="#0d0d0d" />
      <ellipse cx="17" cy="14.5" rx="3" ry="1.6" fill="#fff" />
      <ellipse cx="28" cy="14.5" rx="3" ry="1.6" fill="#fff" />
    </svg>
  )
}

function ScrollType({ text, height = '300vh', flow = false, color = '#0d0d0d', bg = '#2f9e57', className = '' }) {
  const rootRef = useRef(null)
  const paras = useMemo(() => parse(text), [text])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    // reduced motion: all the text at once, in a normal-height section
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('scroll-type--static')
      return () => root.classList.remove('scroll-type--static')
    }

    const letters = [...root.querySelectorAll('.ch')]
    const hint = root.querySelector('.scroll-type__hint')
    const shown = new Float32Array(letters.length).fill(-1) // last --t set on each letter
    let raf = 0

    const update = () => {
      raf = 0
      const box = root.getBoundingClientRect()
      const vh = window.innerHeight
      let progress
      if (flow) {
        // starts when the text's top comes up past 90% of the screen,
        // done when its bottom reaches the middle of the screen
        progress = clamp((vh * 0.9 - box.top) / (box.height + vh * 0.4), 0, 1)
      } else {
        const range = box.height - vh
        progress = range > 0 ? clamp(-box.top / range, 0, 1) : 1
      }
      // + TIP so the very last letters have finished growing when progress reaches 1
      const revealed = progress * (letters.length + TIP)
      for (let i = 0; i < letters.length; i++) {
        const t = Math.round(clamp((revealed - i) / TIP, 0, 1) * 1000) / 1000
        if (t !== shown[i]) {
          shown[i] = t
          letters[i].style.setProperty('--t', t)
        }
      }
      hint?.classList.toggle('is-done', progress > 0.95)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      letters.forEach((l) => l.style.removeProperty('--t'))
    }
  }, [paras, flow])

  return (
    <section
      ref={rootRef}
      className={`scroll-type${flow ? ' scroll-type--flow' : ''} ${className}`}
      style={{ height: flow ? undefined : height, '--st-color': color, '--st-bg': bg }}
    >
      {/* screen readers get the plain text; the letter-by-letter copy is only for the eyes */}
      <p className="sr-only">{text}</p>
      <div className="scroll-type__sticky">
        <p className="scroll-type__text" aria-hidden="true">
          {paras.map((words, pi) => (
            <span key={pi} className="scroll-type__para">
              {words.map((letters, wi) => (
                <span key={wi}>
                  <span className="w">
                    {letters.map(({ ch, i }) => <span key={i} className="ch">{ch}</span>)}
                  </span>
                  {wi < words.length - 1 ? ' ' : null}
                </span>
              ))}
            </span>
          ))}
        </p>
        <div className="scroll-type__hint" aria-hidden="true">
          <FlagIcon />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  )
}

export default ScrollType
