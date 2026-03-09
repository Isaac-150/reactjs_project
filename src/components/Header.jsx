import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { Sun, Moon, LogOut, User, LayoutDashboard, Trophy } from 'lucide-react';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  if (!user) return null; // Don't show header if not logged in

  return (
    <header className="app-header glass-panel">
      <div className="header-brand">
        <h1 className="logo text-lg">QuizEngine O^</h1>
      </div>

      <nav className="header-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <Trophy size={18} />
          <span>Leaderboard</span>
        </NavLink>
      </nav>

      <div className="header-actions">
        <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="user-profile">
          <User size={18} />
          <span className="username">{user.username}</span>
          <button onClick={logout} className="icon-btn logout-btn" aria-label="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
