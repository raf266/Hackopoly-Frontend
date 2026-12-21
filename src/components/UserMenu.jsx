import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { getProfile } from '../services/profile'
import Avatar from './Avatar.jsx'
import './UserMenu.css'

function UserMenu({ user, handleLogout }) {
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState(null)
  const box = useRef(null)

  // rank, XP and avatar look; the name alone is fine if this fails.
  // runs again when the user changes (e.g. after editing the profile)
  useEffect(() => {
    if (!user?._id) return
    getProfile(user._id).then(setProfile).catch(() => {})
  }, [user])

  // close when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return
    const onClick = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const name = user.username || profile?.username
  const role = profile?.rank || 'Hacker'
  const close = () => setOpen(false)

  return (
    <div className='user-menu' ref={box}>
      <button
        type='button'
        className='user-menu__trigger'
        aria-haspopup='menu'
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Avatar className='user-menu__avatar' name={name} color={profile?.avatarColor} token={profile?.avatarToken} />
        <span className='user-menu__who'>
          <b>{name}</b>
          <small>{role}</small>
        </span>
        <svg className='user-menu__chevron' viewBox='0 0 24 24' aria-hidden='true'>
          <path d='M6 9l6 6 6-6' />
        </svg>
      </button>

      {open && (
        <div className='user-menu__card' role='menu'>
          <div className='user-menu__head'>
            <Avatar className='user-menu__avatar user-menu__avatar--big' name={name} color={profile?.avatarColor} token={profile?.avatarToken} />
            <div>
              <b>{name}</b>
              <small>{role}</small>
              {profile && <small>{(profile.xp || 0).toLocaleString()} XP · {profile.stats?.wins || 0} wins</small>}
            </div>
          </div>

          <hr />

          <Link role='menuitem' to={`/profile/${user._id}`} onClick={close}>My profile</Link>
          <Link role='menuitem' to='/match-history' onClick={close}>Match history</Link>
          <Link role='menuitem' to='/dashboard' onClick={close}>Dashboard</Link>
          {user.isAdmin && <Link role='menuitem' to='/admin' onClick={close}>Admin dashboard</Link>}

          <hr />

          <button
            type='button'
            role='menuitem'
            className='user-menu__signout'
            onClick={() => { close(); handleLogout() }}
          >
            <svg viewBox='0 0 24 24' aria-hidden='true'>
              <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9' />
            </svg>
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
