import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar Component
 * Fixed top navigation with links to all major pages.
 * Shows user name and logout button when authenticated.
 */
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-content">
        {/* Brand */}
        <div className="navbar-brand">
          <span className="navbar-brand-icon">🛡️</span>
          <span>Shadow Care</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            id="nav-dashboard"
          >
            <span>📊</span>
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/parents"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            id="nav-parents"
          >
            <span>👴</span>
            <span>Parents</span>
          </NavLink>

          <NavLink
            to="/schedules"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            id="nav-schedules"
          >
            <span>📋</span>
            <span>Schedules</span>
          </NavLink>

          <NavLink
            to="/alerts"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            id="nav-alerts"
          >
            <span>🔔</span>
            <span>Alerts</span>
          </NavLink>

          <button
            className="btn btn-outline navbar-btn"
            onClick={handleLogout}
            id="btn-logout"
            title={`Logout ${user?.name || ''}`}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
