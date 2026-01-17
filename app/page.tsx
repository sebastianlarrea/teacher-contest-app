'use client';

import { Button, Card, CardBody, Divider, Avatar, Chip } from '@heroui/react';
import Link from 'next/link';
import { 
  AcademicCapIcon, 
  CheckCircleIcon, 
  SparklesIcon,
  LightBulbIcon,
  ChartBarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 dark:from-gray-950 dark:via-slate-950 dark:to-gray-900">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-400/10 rounded-full blur-3xl" />
        <div className="absolute top-60 -left-40 w-96 h-96 bg-gray-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-in">
          <Avatar
            icon={<AcademicCapIcon className="w-11 h-11" />}
            className="w-20 h-20 mb-6 mx-auto bg-gradient-to-br from-slate-700 to-gray-800 text-white"
            size="lg"
          />
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-700 via-gray-700 to-slate-800 bg-clip-text text-transparent">
              Teacher Contest
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 mb-4 max-w-3xl mx-auto font-light">
            Evalúa tus conocimientos con nuestro sistema de quiz interactivo
          </p>
          
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            Retroalimentación instantánea, explicaciones detalladas y seguimiento de progreso en tiempo real
          </p>

          <Link href="/quiz">
            <Button
              id="start-quiz-button"
              size="lg"
              color="default"
              variant="shadow"
              endContent={<ArrowRightIcon className="w-5 h-5" />}
              className="text-base px-8 h-12 font-semibold bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-900 dark:hover:bg-slate-600"
            >
              Comenzar Quiz
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          <Card 
            className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            shadow="sm"
          >
            <CardBody className="p-6">
              <div className="flex items-start gap-4">
                <Avatar
                  icon={<CheckCircleIcon className="w-6 h-6" />}
                  className="flex-shrink-0 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"
                  size="md"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    Validación Instantánea
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Recibe retroalimentación inmediata sobre cada respuesta con indicadores visuales claros
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card 
            className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            shadow="sm"
          >
            <CardBody className="p-6">
              <div className="flex items-start gap-4">
                <Avatar
                  icon={<LightBulbIcon className="w-6 h-6" />}
                  className="flex-shrink-0 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400"
                  size="md"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    Aprendizaje Activo
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Cada pregunta incluye explicaciones detalladas para reforzar tu conocimiento
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card 
            className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            shadow="sm"
          >
            <CardBody className="p-6">
              <div className="flex items-start gap-4">
                <Avatar
                  icon={<ChartBarIcon className="w-6 h-6" />}
                  className="flex-shrink-0 bg-slate-50 dark:bg-slate-950/30 text-slate-700 dark:text-slate-400"
                  size="md"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    Seguimiento de Progreso
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Visualiza tu avance en tiempo real con estadísticas detalladas
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <CardBody className="p-8">
              <div className="flex items-center justify-center gap-3 mb-6">
                <SparklesIcon className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  ¿Por qué usar nuestro quiz?
                </h2>
              </div>
              
              <Divider className="mb-6" />
              
              <div className="grid sm:grid-cols-3 gap-8">
                <div className="text-center">
                  <Chip
                    variant="flat"
                    color="default"
                    size="lg"
                    className="mb-3 text-3xl font-bold px-6 py-6"
                  >
                    6+
                  </Chip>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    Preguntas Curadas
                  </div>
                </div>
                
                <div className="text-center">
                  <Chip
                    variant="flat"
                    color="default"
                    size="lg"
                    className="mb-3 text-3xl font-bold px-6 py-6"
                  >
                    100%
                  </Chip>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    Retroalimentación
                  </div>
                </div>
                
                <div className="text-center">
                  <Chip
                    variant="flat"
                    color="default"
                    size="lg"
                    className="mb-3 text-3xl font-bold px-6 py-6"
                  >
                    ∞
                  </Chip>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    Intentos Disponibles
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
