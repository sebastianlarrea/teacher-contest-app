'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardBody, Divider, Avatar } from '@heroui/react';
import QuizQuestion from '@/components/QuizQuestion';
import QuizNavigation from '@/components/QuizNavigation';
import { questions } from '@/data/questions';
import { QuestionStatus } from '@/types/quiz';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  ClockIcon 
} from '@heroicons/react/24/outline';

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<number, number>>(new Map());
  const [statuses, setStatuses] = useState<Map<number, QuestionStatus>>(new Map());

  const currentQuestion = questions[currentQuestionIndex];
  const currentStatus = statuses.get(currentQuestion.id) || 'unanswered';
  const currentAnswer = answers.get(currentQuestion.id);

  const handleAnswerSelect = useCallback((answerIndex: number) => {
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    setAnswers(prev => new Map(prev).set(currentQuestion.id, answerIndex));
    setStatuses(prev => new Map(prev).set(currentQuestion.id, isCorrect ? 'correct' : 'incorrect'));
  }, [currentQuestion]);

  const handleCorrectAnswer = useCallback(() => {
    // Auto-advance to next question after correct answer
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex]);

  const handleBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex]);

  const handleComplete = useCallback(() => {
    router.push('/quiz/complete');
  }, [router]);

  // Check if all questions are answered correctly
  const allCorrect = questions.every(q => statuses.get(q.id) === 'correct');

  // Calculate stats
  const correctCount = Array.from(statuses.values()).filter(s => s === 'correct').length;
  const incorrectCount = Array.from(statuses.values()).filter(s => s === 'incorrect').length;
  const unansweredCount = questions.length - statuses.size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 dark:from-gray-950 dark:via-slate-950 dark:to-gray-900">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-slate-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -left-40 w-96 h-96 bg-gray-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-in">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-slate-700 to-gray-800 bg-clip-text text-transparent">
              Quiz de Conocimientos
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Responde todas las preguntas correctamente para completar el quiz
          </p>
        </div>

        {/* Quiz Question */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <QuizQuestion
            question={currentQuestion}
            status={currentStatus}
            selectedAnswer={currentAnswer}
            onAnswerSelect={handleAnswerSelect}
            onCorrectAnswer={handleCorrectAnswer}
          />

          {/* Navigation */}
          <QuizNavigation
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            allCorrect={allCorrect}
            onBack={handleBack}
            onNext={handleNext}
            onComplete={handleComplete}
          />
        </div>

        {/* Stats Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" shadow="sm">
            <CardBody className="p-6">
              <div className="flex items-center justify-center gap-8 flex-wrap">
                <div className="flex items-center gap-3">
                  <Avatar
                    icon={<CheckCircleIcon className="w-5 h-5" />}
                    className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"
                    size="sm"
                  />
                  <div>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      {correctCount}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Correctas
                    </div>
                  </div>
                </div>

                <Divider orientation="vertical" className="h-12" />

                <div className="flex items-center gap-3">
                  <Avatar
                    icon={<XCircleIcon className="w-5 h-5" />}
                    className="bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400"
                    size="sm"
                  />
                  <div>
                    <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                      {incorrectCount}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Incorrectas
                    </div>
                  </div>
                </div>

                <Divider orientation="vertical" className="h-12" />

                <div className="flex items-center gap-3">
                  <Avatar
                    icon={<ClockIcon className="w-5 h-5" />}
                    className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-400"
                    size="sm"
                  />
                  <div>
                    <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                      {unansweredCount}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Pendientes
                    </div>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
