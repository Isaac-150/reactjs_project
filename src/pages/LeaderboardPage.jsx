import React, { useState, useEffect } from 'react';
import { Trophy, Medal } from 'lucide-react';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    // Collect all history from all users in localStorage
    const allUsers = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('quiz_history_')) {
        const username = key.replace('quiz_history_', '');
        const history = JSON.parse(localStorage.getItem(key));
        
        // Find best score for this user
        if (history.length > 0) {
          const bestEntry = history.reduce((prev, current) => (prev.score > current.score) ? prev : current);
          allUsers.push({
            username,
            bestScore: bestEntry.score,
            accuracy: Math.round((bestEntry.correctAnswers / bestEntry.totalQuestions) * 100),
            date: bestEntry.date
          });
        }
      }
    }

    // Sort by best score descending
    allUsers.sort((a, b) => b.bestScore - a.bestScore);
    setLeaderboard(allUsers);
  }, []);

  return (
    <div className="page-container leaderboard-page">
      <div className="dashboard-header center-content">
        <Trophy size={48} color="#FBBF24" className="mb-4" />
        <h2 className="dashboard-title text-center">Global Leaderboard</h2>
        <p className="text-secondary">Top scores across all difficulty levels</p>
      </div>

      <div className="leaderboard-list mt-8">
        {leaderboard.length === 0 ? (
          <div className="glass-panel text-center p-8">
            <p className="text-secondary">No recorded scores yet. Be the first!</p>
          </div>
        ) : (
          leaderboard.map((user, idx) => (
            <div key={idx} className={`leaderboard-item glass-panel rank-${idx + 1}`}>
              <div className="rank-col">
                {idx === 0 && <Medal color="#FBBF24" size={24} />}
                {idx === 1 && <Medal color="#9CA3AF" size={24} />}
                {idx === 2 && <Medal color="#B45309" size={24} />}
                {idx > 2 && <span className="rank-num">#{idx + 1}</span>}
              </div>
              <div className="name-col">
                <span className="font-semibold">{user.username}</span>
                <span className="text-secondary text-sm block">Best Accuracy: {user.accuracy}%</span>
              </div>
              <div className="score-col">
                <span className="score-val text-xl font-bold">{user.bestScore}</span>
                <span className="text-secondary text-sm">pts</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LeaderboardPage;
