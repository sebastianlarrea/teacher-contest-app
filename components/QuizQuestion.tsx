'use client';

import { Question, QuestionStatus } from '@/types/quiz';
import { Card, CardBody, CardHeader, Button, Chip, Divider, Badge } from '@heroui/react';
import { useEffect, useState } from 'react';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  InformationCircleIcon,
  LightBulbIcon 
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';

interface QuizQuestionProps {
  question: Question;
  status: QuestionStatus;
  selectedAnswer: number | undefined;
  onAnswerSelect: (answerIndex: number) => void;
  onCorrectAnswer: () => void;
}

export default function QuizQuestion({
  question,
  status,
  selectedAnswer,
  onAnswerSelect,
  onCorrectAnswer,
}: QuizQuestionProps) {
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (status === 'correct') {
      // Auto-advance after 1 second on correct answer
      const timer = setTimeout(() => {
        onCorrectAnswer();
      }, 1000);
      return () => clearTimeout(timer);
    } else if (status === 'incorrect') {
      setShowExplanation(true);
    } else {
      setShowExplanation(false);
    }
  }, [status, onCorrectAnswer]);

  const getBorderColor = () => {
    if (status === 'correct') return 'border-emerald-300 dark:border-emerald-700';
    if (status === 'incorrect') return 'border-rose-300 dark:border-rose-700';
    return 'border-gray-200 dark:border-gray-700';
  };

  const getButtonVariant = (index: number) => {
    if (selectedAnswer === index) {
      if (status === 'correct') return 'solid';
      if (status === 'incorrect') return 'solid';
      return 'flat';
    }
    return 'bordered';
  };

  const getButtonColor = (index: number) => {
    if (selectedAnswer === index) {
      if (status === 'correct') return 'success';
      if (status === 'incorrect') return 'danger';
    }
    return 'default';
  };

  const isCorrectOption = (index: number) => {
    return status === 'incorrect' && index === question.correctAnswer;
  };

  return (
    <Card 
      className={`w-full max-w-4xl border-2 transition-all duration-300 animate-slide-in ${getBorderColor()} bg-white dark:bg-gray-900`}
      shadow="sm"
    >
      <CardHeader className="flex flex-col gap-3 pb-4 pt-6 px-6">
        <div className="flex items-start gap-4 w-full">
          <Badge
            content={status === 'correct' ? '✓' : status === 'incorrect' ? '✗' : ''}
            color={status === 'correct' ? 'success' : status === 'incorrect' ? 'danger' : 'default'}
            isInvisible={status === 'unanswered'}
            placement="top-right"
          >
            <Chip
              color="default"
              variant="flat"
              size="lg"
              className="font-semibold text-base px-4 py-5"
            >
              {question.id}
            </Chip>
          </Badge>
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 leading-relaxed">
              {question.text}
            </h2>
          </div>
        </div>
      </CardHeader>
      
      <Divider />
      
      <CardBody className="gap-3 px-6 pb-6 pt-4">
        <div className="grid gap-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const showCorrect = isCorrectOption(index);
            
            return (
              <div key={index} className="relative">
                <Button
                  id={`question-${question.id}-option-${index}`}
                  onClick={() => onAnswerSelect(index)}
                  color={getButtonColor(index)}
                  variant={getButtonVariant(index)}
                  size="lg"
                  className={`w-full justify-start text-left h-auto py-4 px-5 transition-all duration-200 hover:scale-[1.01] ${
                    showCorrect ? 'ring-2 ring-emerald-400 ring-offset-2 dark:ring-offset-gray-900' : ''
                  }`}
                  disabled={status !== 'unanswered'}
                  startContent={
                    <Chip
                      size="sm"
                      variant="flat"
                      color={isSelected && status === 'correct' ? 'success' : isSelected && status === 'incorrect' ? 'danger' : 'default'}
                      className="font-semibold"
                    >
                      {String.fromCharCode(65 + index)}
                    </Chip>
                  }
                  endContent={
                    showCorrect ? (
                      <CheckCircleIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    ) : isSelected && status === 'correct' ? (
                      <CheckCircleSolid className="w-6 h-6 flex-shrink-0" />
                    ) : null
                  }
                >
                  <span className="flex-1 text-base">{option}</span>
                </Button>
              </div>
            );
          })}
        </div>

        {showExplanation && status === 'incorrect' && (
          <Card className="mt-4 border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20">
            <CardBody className="p-4">
              <div className="flex gap-3">
                <InformationCircleIcon className="w-6 h-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-rose-700 dark:text-rose-400 mb-2 text-base">
                    Respuesta correcta: {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}
                  </p>
                  <Divider className="my-2" />
                  <p className="text-sm text-rose-600 dark:text-rose-300 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        {status === 'correct' && (
          <Card className="mt-4 border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20">
            <CardBody className="p-4">
              <div className="flex gap-3">
                <LightBulbIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-400 mb-2 text-base">
                    ¡Excelente! Respuesta correcta
                  </p>
                  <Divider className="my-2" />
                  <p className="text-sm text-emerald-600 dark:text-emerald-300 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        )}
      </CardBody>
    </Card>
  );
}
