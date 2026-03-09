import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserCircle2 } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username.trim());
      navigate('/');
    }
  };

  return (
    <div className="page-container center-content login-page">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      
      <div className="card glass-panel login-card">
        <div className="login-icon">
          <UserCircle2 size={64} color="var(--primary)" />
        </div>
        <h1 className="login-title">Welcome to QuizEngine</h1>
        <p className="login-subtitle">Enter a username to track your progress and compete on the leaderboard.</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="text-input"
            required
            autoComplete="off"
            maxLength={20}
          />
          <button type="submit" className="primary-btn full-width">
            Start Learning
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
