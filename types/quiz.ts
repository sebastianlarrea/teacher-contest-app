export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type QuestionStatus = 'unanswered' | 'correct' | 'incorrect';

export interface QuizState {
  currentQuestionIndex: number;
  answers: Map<number, number>;
  statuses: Map<number, QuestionStatus>;
}
