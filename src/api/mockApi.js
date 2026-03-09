import { questions } from '../data/questions';

export const fetchQuestions = (difficulty = 'all') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...questions];
      
      if (difficulty !== 'all') {
        filtered = filtered.filter(q => q.difficulty === difficulty);
      }

      // Return a shuffled copy of the questions
      const shuffled = filtered.sort(() => Math.random() - 0.5);
      resolve({ data: shuffled });
    }, 500); // Simulate network delay
  });
};

export const submitQuiz = (userAnswers, difficulty = 'all') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      let correctAnswers = 0;
      let wrongAnswers = 0;
      
      let filtered = [...questions];
      if (difficulty !== 'all') {
        filtered = filtered.filter(q => q.difficulty === difficulty);
      }

      filtered.forEach((q) => {
        const userAnswer = userAnswers[q.id];
        if (userAnswer === q.answer) {
          score += 1;
          correctAnswers += 1;
        } else if (userAnswer !== undefined && userAnswer !== null) {
          score -= 0.25; // Negative marking
          wrongAnswers += 1;
        }
      });

      resolve({
        data: {
          score,
          correctAnswers,
          wrongAnswers,
          totalQuestions: filtered.length,
          difficulty
        },
      });
    }, 500);
  });
};
