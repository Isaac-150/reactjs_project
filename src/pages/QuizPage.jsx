import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Timer from '../components/Timer';
import QuestionCard from '../components/QuestionCard';
import { fetchQuestions, submitQuiz } from '../api/mockApi';
import { AuthContext } from '../context/AuthContext';

const QuizPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const difficulty = searchParams.get('difficulty') || 'all';

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 5); // 5 mins default

  // Load saved state or fetch new questions
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const savedState = localStorage.getItem(`quiz_state_${user.username}`);
    if (savedState) {
      const parsed = JSON.parse(savedState);
      setQuestions(parsed.questions);
      setUserAnswers(parsed.userAnswers);
      setCurrentQuestionIndex(parsed.currentQuestionIndex);
      setTimeLeft(parsed.timeLeft);
      setLoading(false);
    } else {
      const loadQuestions = async () => {
        const response = await fetchQuestions(difficulty);
        setQuestions(response.data);
        
        // Dynamically set time based on difficulty
        let initialTime = 60 * 2; // 2 min default
        if (difficulty === 'all') initialTime = 60 * 5;
        if (difficulty === 'hard') initialTime = 60 * 3;
        setTimeLeft(initialTime);
        
        setLoading(false);
      };
      loadQuestions();
    }
  }, [difficulty, user, navigate]);

  // Continuously save state
  useEffect(() => {
    if (questions.length > 0 && user) {
      const stateToSave = {
        questions,
        userAnswers,
        currentQuestionIndex,
        timeLeft
      };
      localStorage.setItem(`quiz_state_${user.username}`, JSON.stringify(stateToSave));
    }
  }, [questions, userAnswers, currentQuestionIndex, timeLeft, user]);

  const handleAnswerSelect = (questionId, answer) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    const response = await submitQuiz(userAnswers, difficulty);
    
    // Clear in-progress state
    localStorage.removeItem(`quiz_state_${user.username}`);
    
    // Navigate to results
    navigate('/result', { state: { results: response.data } });
  };

  if (loading) {
    return (
      <div className="page-container center-content">
        <div className="spinner"></div>
        <p className="loading-text">Loading...</p>
      </div>
    );
  }

  if (!questions.length) {
    return <div className="page-container center-content">No Questions Found For '{difficulty}' Level</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="page-container quiz-layout">
      <header className="quiz-header glass-panel px-4 py-2 flex justify-between rounded-lg">
        <div className="difficulty-badge badge glass-panel" style={{ textTransform: 'capitalize' }}>
          {difficulty} Level
        </div>
        <Timer 
          initialTime={timeLeft} 
          onTimeUp={handleSubmit} 
          onTimeTick={(newTime) => setTimeLeft(newTime)} 
        />
      </header>

      <main className="quiz-main">
        <QuestionCard
          questionData={currentQuestion}
          questionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          selectedAnswer={userAnswers[currentQuestion.id]}
          onAnswerSelect={handleAnswerSelect}
        />

        <div className="action-buttons mt-4">
          <button
            className="secondary-btn"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </button>
          
          {isLastQuestion ? (
            <button className="primary-btn submit-btn" onClick={handleSubmit}>
              Submit Quiz
            </button>
          ) : (
            <button className="primary-btn next-btn" onClick={handleNext}>
              Next
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

export default QuizPage;
