import { useEffect, useId, useRef } from 'react'
import { logoMarkup } from './logoArt'
import './Logo.css'

// where the eyes sit in the badge's 200 x 200 drawing
const EYES = [{ x: 97, y: 84 }, { x: 123, y: 84 }]
const REACH_X = 4.5 // how far a pupil can slide sideways inside the eye
const REACH_Y = 1.5 // and up or down
const FULL_AT = 180 // the mouse this many pixels away makes the pupil look all the way

// the Hackopoly badge as an inline svg (sized by its className).
// The flag waves (CSS) and the eyes follow the mouse.
function Logo({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const box = useRef(null)

  useEffect(() => {
    const svg = box.current?.querySelector('svg')
    const pupils = box.current ? [...box.current.querySelectorAll('.logo__pupil')] : []
    if (!svg || pupils.length !== EYES.length) return

    let frame = 0
    let mouse = null

    function look() {
      frame = 0
      const r = svg.getBoundingClientRect()
      if (!r.width) return
      const scale = r.width / 200
      pupils.forEach((pupil, i) => {
        if (!mouse) {
          pupil.style.transform = ''
          return
        }
        // the eye's centre on screen, then the direction and distance to the mouse
        const dx = mouse.x - (r.left + EYES[i].x * scale)
        const dy = mouse.y - (r.top + EYES[i].y * scale)
        const dist = Math.hypot(dx, dy) || 1
        const pull = Math.min(dist / FULL_AT, 1)
        pupil.style.transform = `translate(${(dx / dist) * pull * REACH_X}px, ${(dy / dist) * pull * REACH_Y}px)`
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(look)
    }
    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY }
      schedule()
    }
    // mouse left the window: look straight ahead again
    const onLeave = (e) => {
      if (!e.relatedTarget) {
        mouse = null
        schedule()
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true }) // a tap on a phone
    document.addEventListener('pointerout', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      document.removeEventListener('pointerout', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <span ref={box} className={`logo ${className}`} dangerouslySetInnerHTML={{ __html: logoMarkup(`hl${id}`) }} />
}

export default Logo
