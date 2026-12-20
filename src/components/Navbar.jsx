import { Link, NavLink } from 'react-router'
import Logo from './hackopoly/Logo.jsx'

function Navbar({ user, handleLogout }) {
  return (
    <nav className='nav nav--loud'>
      <Link className='nav__brand' to='/'><Logo className='nav__logo' />Hackopoly</Link>
      <div className='nav__links'>
        {user
        ?
        (<>
          <NavLink to='/lobby'>Lobby</NavLink>
          <NavLink to='/challenges'>Challenges</NavLink>
          <NavLink to='/leaderboard'>Leaderboard</NavLink>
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
