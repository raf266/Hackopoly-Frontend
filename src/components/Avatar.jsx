import TokenIcon from './hackopoly/TokenIcon.jsx'
import { AVATAR_COLORS } from './avatarOptions.js'
import './Avatar.css'

// two letters, e.g. "hack_dan" -> "HD", "neo" -> "NE"
function initials(name = '') {
  const parts = name.split(/[\s_.-]+/).filter(Boolean)
  const letters = parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)
  return letters.toUpperCase() || '?'
}

// dark colours get light letters
const DARK = ['#ff1a1a', '#28925b']

// the round avatar: the chosen colour, with the chosen token or the initials
function Avatar({ name, color, token, className = '' }) {
  const bg = color || AVATAR_COLORS[0]
  return (
    <span
      className={`avatar ${DARK.includes(bg) ? 'avatar--dark' : ''} ${className}`}
      style={{ '--avatar-bg': bg }}
      aria-hidden='true'
    >
      {token ? <TokenIcon token={token} className='avatar__token' /> : initials(name)}
    </span>
  )
}

export default Avatar
