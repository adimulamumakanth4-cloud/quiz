export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: string;
}

export interface QuizResult {
  quizId: string;
  score: number;
  total: number;
  userName: string;
  timestamp: string;
}
