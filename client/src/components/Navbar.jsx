import { Link, NavLink, useNavigate } from 'react-router-dom';
import { HeartHandshake, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate('/');
  }

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to={user ? '/dashboard' : '/'} onClick={() => setMenuOpen(false)}>
          <span className="brand-icon"><HeartHandshake size={22} /></span>
          <span>foodlink<span className="brand-dot">.</span><small>EVERY MEAL MATTERS</small></span>
        </Link>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`nav-links${menuOpen ? ' nav-open' : ''}`}>
          {user ? (
            <>
              <NavLink className={linkClass} to="/dashboard" onClick={() => setMenuOpen(false)}>NGO dashboard</NavLink>
              <NavLink className={linkClass} to="/history" onClick={() => setMenuOpen(false)}>My pickups</NavLink>
              <NavLink className={linkClass} to="/profile" onClick={() => setMenuOpen(false)}>Profile</NavLink>
              <button className="button button-dark nav-action" onClick={handleLogout}>Sign out</button>
            </>
          ) : (
            <>
              <NavLink className={linkClass} to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink className={linkClass} to="/donate" onClick={() => setMenuOpen(false)}>Donate food</NavLink>
              <NavLink className={linkClass} to="/login" onClick={() => setMenuOpen(false)}>NGO login</NavLink>
              <Link className="button button-dark nav-action" to="/register" onClick={() => setMenuOpen(false)}>Join as NGO</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
