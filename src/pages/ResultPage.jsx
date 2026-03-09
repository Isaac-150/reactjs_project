import React, { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { AuthContext } from '../context/AuthContext';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const results = location.state?.results;

  useEffect(() => {
    if (!results) {
      navigate('/'); // Go home if no results are passed
      return;
    }

    if (user) {
      // Save to global history
      const historyKey = `quiz_history_${user.username}`;
      const existingHistory = JSON.parse(localStorage.getItem(historyKey) || '[]');
      
      const newEntry = {
        ...results,
        date: new Date().toISOString()
      };

      // Ensure we don't save duplicate immediate results on StrictMode re-renders
      // Simple check by looking at the last entry date
      const lastEntry = existingHistory[existingHistory.length - 1];
      const isDuplicate = lastEntry && (new Date() - new Date(lastEntry.date)) < 2000;
      
      if (!isDuplicate) {
        localStorage.setItem(historyKey, JSON.stringify([...existingHistory, newEntry]));
      }
    }
  }, [results, user, navigate]);

  if (!results) return null;

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="page-container center-content result-layout">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <ResultCard results={results} onRestart={handleRestart} />
    </div>
  );
};

export default ResultPage;
