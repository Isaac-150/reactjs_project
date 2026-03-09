import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlayCircle, BarChart3, Target, History } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [difficulty, setDifficulty] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem(`quiz_history_${user?.username}`);
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, [user]);

  const startQuiz = () => {
    navigate(`/quiz?difficulty=${difficulty}`);
  };

  const totalQuizzes = history.length;
  const avgScore = history.length > 0 
    ? (history.reduce((acc, curr) => acc + curr.score, 0) / history.length).toFixed(1) 
    : 0;
  
  const avgAccuracy = history.length > 0
    ? Math.round(history.reduce((acc, curr) => acc + (curr.correctAnswers / curr.totalQuestions), 0) / history.length * 100)
    : 0;

  return (
    <div className="page-container dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Welcome back, {user?.username}!</h2>
        <p className="text-secondary">Ready for your next challenge?</p>
      </div>

      <div className="dashboard-grid">
        <div className="card glass-panel start-quiz-card">
          <h3>Start New Quiz</h3>
          <div className="difficulty-selector">
            <label>Difficulty:</label>
            <select 
              value={difficulty} 
              onChange={(e) => setDifficulty(e.target.value)}
              className="select-input"
            >
              <option value="all">Mixed (All Levels)</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <button className="primary-btn flex-center gap-2 mt-4" onClick={startQuiz}>
            <PlayCircle size={20} /> Let's Go!
          </button>
        </div>

        <div className="analytics-section">
          <h3>Your Analytics</h3>
          <div className="stats-grid dashboard-stats">
            <div className="stat-item glass-panel">
              <History className="stat-icon" color="var(--primary)" />
              <span className="stat-label">Quizzes Taken</span>
              <span className="stat-value">{totalQuizzes}</span>
            </div>
            <div className="stat-item glass-panel">
              <BarChart3 className="stat-icon" color="var(--success)" />
              <span className="stat-label">Avg. Score</span>
              <span className="stat-value">{avgScore}</span>
            </div>
            <div className="stat-item glass-panel">
              <Target className="stat-icon" color="#A78BFA" />
              <span className="stat-label">Accuracy</span>
              <span className="stat-value">{avgAccuracy}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="history-section mt-8">
        <h3>Recent Activity</h3>
        {history.length === 0 ? (
          <p className="text-secondary mt-4">You haven't taken any quizzes yet.</p>
        ) : (
          <div className="history-list mt-4">
            {history.slice().reverse().map((entry, idx) => (
              <div key={idx} className="history-item glass-panel">
                <div className="history-info">
                  <span className="history-date">{new Date(entry.date).toLocaleDateString()}</span>
                  <span className={`history-diff diff-${entry.difficulty}`}>{entry.difficulty.toUpperCase()}</span>
                </div>
                <div className="history-score">
                  <span className="score-val">{entry.score}</span>
                  <span className="score-tot">/ {entry.totalQuestions}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
