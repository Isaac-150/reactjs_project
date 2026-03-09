import React from 'react';

const QuestionCard = ({
  questionData,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
}) => {
  return (
    <div className="card question-card">
      <div className="card-header">
        <span className="progress-indicator">
          Question {questionIndex + 1} of {totalQuestions}
        </span>
      </div>
      <h2 className="question-title">{questionData.question}</h2>
      
      <div className="options-container">
        {questionData.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          return (
            <button
              key={index}
              className={`option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onAnswerSelect(questionData.id, option)}
            >
              <span className="option-marker">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
