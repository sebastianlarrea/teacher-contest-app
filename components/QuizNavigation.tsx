'use client';

import { Button, Progress, Card, CardBody, Divider, Chip } from '@heroui/react';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  CheckBadgeIcon 
} from '@heroicons/react/24/outline';

interface QuizNavigationProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  allCorrect: boolean;
  onBack: () => void;
  onNext: () => void;
  onComplete: () => void;
}

export default function QuizNavigation({
  currentQuestionIndex,
  totalQuestions,
  allCorrect,
  onBack,
  onNext,
  onComplete,
}: QuizNavigationProps) {
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const progressValue = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="w-full max-w-4xl">
      {/* Progress Section */}
      <Card className="mb-6 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" shadow="sm">
        <CardBody className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progreso del Quiz
            </span>
            <Chip
              color="default"
              variant="flat"
              size="sm"
              className="font-semibold"
            >
              {currentQuestionIndex + 1} / {totalQuestions}
            </Chip>
          </div>
          <Progress
            value={progressValue}
            color="default"
            size="md"
            className="max-w-full"
            classNames={{
              indicator: "bg-slate-700 dark:bg-slate-600"
            }}
          />
        </CardBody>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4">
        <Button
          id="back-button"
          onClick={onBack}
          disabled={isFirstQuestion}
          variant="bordered"
          color="default"
          size="lg"
          startContent={<ChevronLeftIcon className="w-5 h-5" />}
          className="min-w-32 font-medium"
        >
          Volver
        </Button>

        <div className="flex gap-3">
          {!isLastQuestion && (
            <Button
              id="next-button"
              onClick={onNext}
              variant="solid"
              color="default"
              size="lg"
              endContent={<ChevronRightIcon className="w-5 h-5" />}
              className="min-w-32 font-medium bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-900 dark:hover:bg-slate-600"
            >
              Siguiente
            </Button>
          )}

          <Button
            id="complete-button"
            onClick={onComplete}
            disabled={!allCorrect}
            variant={allCorrect ? "shadow" : "bordered"}
            color={allCorrect ? "success" : "default"}
            size="lg"
            startContent={<CheckBadgeIcon className="w-5 h-5" />}
            className="min-w-40 font-semibold"
          >
            Completar
          </Button>
        </div>
      </div>
    </div>
  );
}
