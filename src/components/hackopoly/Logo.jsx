import { useId } from 'react'
import { logoMarkup } from './logoArt'

// the Hackopoly badge as an inline svg (sized by its className)
function Logo({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  return <span className={`logo ${className}`} dangerouslySetInnerHTML={{ __html: logoMarkup(`hl${id}`) }} />
}

export default Logo
