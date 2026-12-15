import { Link, NavLink, useLocation } from 'react-router'
import Logo from './hackopoly/Logo.jsx'

function Navbar({ user, handleLogout }) {
  const { pathname } = useLocation()
  // every page but the dashboard uses the loud green look
  const loud = pathname === '/' || pathname === '/sign-in' || pathname === '/sign-up' || pathname === '/lobby' || pathname === '/create-room' || pathname.startsWith('/room/') || pathname.startsWith('/game/')
  return (
    <nav className={`nav${loud ? ' nav--loud' : ''}`}>
      <Link className='nav__brand' to='/'><Logo className='nav__logo' />Hackopoly</Link>
      <div className='nav__links'>
        {user
        ?
        (<>
          <NavLink to='/dashboard'>Dashboard</NavLink>
          <button className='btn-quiet' onClick={handleLogout}>Sign Out</button>
        </>) :
        (<>
          <NavLink to='/sign-up'>Sign Up</NavLink>
          <NavLink to='/sign-in'>Sign In</NavLink>
        </>)}
      </div>
    </nav>
  )
}

export default Navbar
