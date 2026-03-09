export const questions = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Database"],
    answer: "Library",
    difficulty: "easy",
  },
  {
    id: 2,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useReducer", "useContext"],
    answer: "useEffect",
    difficulty: "easy",
  },
  {
    id: 3,
    question: "How do you pass data from a parent to a child component?",
    options: ["State", "Redux", "Props", "Context"],
    answer: "Props",
    difficulty: "easy",
  },
  {
    id: 4,
    question: "What is the virtual DOM?",
    options: ["A direct copy of the real DOM", "An in-memory representation of the real DOM", "A browser feature", "A React component"],
    answer: "An in-memory representation of the real DOM",
    difficulty: "medium",
  },
  {
    id: 5,
    question: "Which method is used to update state in class components?",
    options: ["this.state=", "this.setState()", "updateState()", "changeState()"],
    answer: "this.setState()",
    difficulty: "medium",
  },
  {
    id: 6,
    question: "What does useMemo do?",
    options: ["Caches a function definition", "Caches a calculated value", "Manages complex state", "Handles DOM refs"],
    answer: "Caches a calculated value",
    difficulty: "hard",
  },
  {
    id: 7,
    question: "What is React Fiber?",
    options: ["A new bundle tool", "A CSS-in-JS library", "React's core reconciliation algorithm", "A state management tool"],
    answer: "React's core reconciliation algorithm",
    difficulty: "hard",
  },
  {
    id: 8,
    question: "Which hook provides a way to trigger imperative animations?",
    options: ["useLayoutEffect", "useEffect", "useAnimation", "useTransition"],
    answer: "useLayoutEffect",
    difficulty: "medium",
  }
];
