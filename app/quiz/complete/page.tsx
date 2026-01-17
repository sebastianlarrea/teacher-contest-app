'use client';

import { Button, Card, CardBody, Divider, Avatar, Chip } from '@heroui/react';
import { useRouter } from 'next/navigation';
import { 
  TrophyIcon, 
  ArrowPathIcon, 
  HomeIcon,
  SparklesIcon,
  StarIcon
} from '@heroicons/react/24/outline';

export default function CompletePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 dark:from-gray-950 dark:via-slate-950 dark:to-gray-900 flex items-center justify-center px-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-slate-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-3xl w-full">
        <Card className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" shadow="lg">
          <CardBody className="p-12 text-center">
            {/* Success Icon */}
            <div className="mb-8 flex justify-center animate-slide-in">
              <div className="relative">
                <Avatar
                  icon={<TrophyIcon className="w-16 h-16" />}
                  className="w-32 h-32 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white"
                />
                <div className="absolute -top-2 -right-2">
                  <Avatar
                    icon={<StarIcon className="w-6 h-6" />}
                    className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 text-white animate-bounce"
                    size="sm"
                  />
                </div>
              </div>
            </div>

            {/* Success Message */}
            <div className="mb-8 animate-slide-in" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-5xl sm:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-slate-700 to-gray-800 bg-clip-text text-transparent">
                  ¡Felicitaciones!
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 mb-3 font-medium">
                Has completado el quiz exitosamente
              </p>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                Respondiste todas las preguntas correctamente. ¡Excelente trabajo demostrando tus conocimientos!
              </p>
            </div>

            <Divider className="my-8" />

            {/* Decorative Stats */}
            <div className="mb-10 flex items-center justify-center gap-4 flex-wrap animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <Chip
                startContent={<SparklesIcon className="w-4 h-4" />}
                variant="flat"
                color="success"
                size="lg"
                className="px-4 py-5"
              >
                100% Precisión
              </Chip>
              <Chip
                startContent={<TrophyIcon className="w-4 h-4" />}
                variant="flat"
                color="success"
                size="lg"
                className="px-4 py-5"
              >
                Quiz Completado
              </Chip>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{ animationDelay: '0.3s' }}>
              <Button
                id="retake-quiz-button"
                onClick={() => router.push('/quiz')}
                size="lg"
                variant="bordered"
                color="default"
                startContent={<ArrowPathIcon className="w-5 h-5" />}
                className="min-w-52 font-semibold h-12"
              >
                Volver a intentar
              </Button>
              
              <Button
                id="home-button"
                onClick={() => router.push('/')}
                size="lg"
                color="default"
                variant="shadow"
                startContent={<HomeIcon className="w-5 h-5" />}
                className="min-w-52 font-semibold h-12 bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-900 dark:hover:bg-slate-600"
              >
                Ir al inicio
              </Button>
            </div>

            {/* Decorative Elements */}
            <div className="mt-12 flex justify-center gap-6 text-3xl opacity-40">
              <span className="animate-bounce" style={{ animationDelay: '0ms' }}>⭐</span>
              <span className="animate-bounce" style={{ animationDelay: '150ms' }}>🎯</span>
              <span className="animate-bounce" style={{ animationDelay: '300ms' }}>🏆</span>
              <span className="animate-bounce" style={{ animationDelay: '450ms' }}>✨</span>
              <span className="animate-bounce" style={{ animationDelay: '600ms' }}>🎉</span>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
