import { ico } from './art'
import './hackopoly.css'

// a token drawing as a small inline svg: a player's portrait, or with object the original object
export default function TokenIcon({ token, object = false, className = '' }) {
  return <span className={`token-icon ${className}`} dangerouslySetInnerHTML={{ __html: ico(token, object) }} />
}
