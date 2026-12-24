import { badgeSvg } from './badgeArt'
import './hackopoly.css'

// a profile badge drawing as a small inline svg (keys in badgeArt.js)
export default function BadgeIcon({ badge, className = '' }) {
  return <span className={`token-icon ${className}`} dangerouslySetInnerHTML={{ __html: badgeSvg(badge) }} />
}
