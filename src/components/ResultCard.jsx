import React from 'react';

const ResultCard = ({ results, onRestart }) => {
  const { score, correctAnswers, wrongAnswers, totalQuestions } = results;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  return (
    <div className="card result-card glass-panel">
      <h1 className="result-title">Quiz Completed!</h1>
      
      <div className="score-circle">
        <div className="score-value">
          <span className="score-number">{score}</span>
          <span className="score-total">/ {totalQuestions}</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Total Questions</span>
          <span className="stat-value">{totalQuestions}</span>
        </div>
        <div className="stat-item correct">
          <span className="stat-label">Correct</span>
          <span className="stat-value">{correctAnswers}</span>
        </div>
        <div className="stat-item wrong">
          <span className="stat-label">Wrong</span>
          <span className="stat-value">{wrongAnswers}</span>
        </div>
        <div className="stat-item accuracy">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value">{percentage}%</span>
        </div>
      </div>

      <p className="note">* Includes negative marking (-0.25) for wrong answers.</p>

      <button className="primary-btn restart-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
};

export default ResultCard;
