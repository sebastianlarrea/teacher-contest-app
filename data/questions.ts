import { Question } from '@/types/quiz';

export const questions: Question[] = [
  {
    id: 1,
    text: '¿Cuál es la capital de Francia?',
    options: ['Londres', 'Berlín', 'París', 'Madrid'],
    correctAnswer: 2,
    explanation: 'París es la capital de Francia y una de las ciudades más importantes de Europa.'
  },
  {
    id: 2,
    text: '¿Cuántos continentes hay en el mundo?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'Hay 7 continentes: África, América del Norte, América del Sur, Antártida, Asia, Europa y Oceanía.'
  },
  {
    id: 3,
    text: '¿Qué planeta es conocido como el planeta rojo?',
    options: ['Venus', 'Marte', 'Júpiter', 'Saturno'],
    correctAnswer: 1,
    explanation: 'Marte es conocido como el planeta rojo debido al óxido de hierro en su superficie.'
  },
  {
    id: 4,
    text: '¿Cuál es el océano más grande del mundo?',
    options: ['Atlántico', 'Índico', 'Ártico', 'Pacífico'],
    correctAnswer: 3,
    explanation: 'El océano Pacífico es el más grande, cubriendo aproximadamente el 30% de la superficie terrestre.'
  },
  {
    id: 5,
    text: '¿En qué año llegó el hombre a la Luna?',
    options: ['1965', '1967', '1969', '1971'],
    correctAnswer: 2,
    explanation: 'El 20 de julio de 1969, Neil Armstrong y Buzz Aldrin fueron los primeros humanos en caminar sobre la Luna.'
  },
  {
    id: 6,
    text: '¿Cuál es el elemento químico más abundante en el universo?',
    options: ['Oxígeno', 'Hidrógeno', 'Carbono', 'Helio'],
    correctAnswer: 1,
    explanation: 'El hidrógeno es el elemento más abundante, constituyendo aproximadamente el 75% de la materia del universo.'
  }
];
