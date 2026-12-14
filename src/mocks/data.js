export const entrenamientos = [
  { id: 1, titulo: 'Trote suave', duracion: 30, categoria: 'cardio', nivel: 'Principiante' },
  { id: 2, titulo: 'Fuerza tren superior', duracion: 45, categoria: 'fuerza', nivel: 'Intermedio' },
  { id: 3, titulo: 'HIIT 20 minutos', duracion: 20, categoria: 'cardio', nivel: 'Avanzado' },
  { id: 4, titulo: 'Piernas y glúteos', duracion: 50, categoria: 'fuerza', nivel: 'Intermedio' },
  { id: 5, titulo: 'Yoga para la mañana', duracion: 25, categoria: 'flexibilidad', nivel: 'Principiante' },
  { id: 6, titulo: 'Core y abdomen', duracion: 15, categoria: 'fuerza', nivel: 'Principiante' },
  { id: 7, titulo: 'Bicicleta estática', duracion: 40, categoria: 'cardio', nivel: 'Intermedio' },
  { id: 8, titulo: 'Estiramiento completo', duracion: 20, categoria: 'flexibilidad', nivel: 'Principiante' },
]

export const detalles = {
  1: {
    descripcion: 'Trote a ritmo cómodo para mejorar la resistencia sin exigir demasiado.',
    calorias: 280,
    ejercicios: [
      { nombre: 'Caminata de calentamiento', series: 1, repeticiones: '5 min' },
      { nombre: 'Trote continuo', series: 1, repeticiones: '20 min' },
      { nombre: 'Caminata de vuelta a la calma', series: 1, repeticiones: '5 min' },
    ],
  },
  2: {
    descripcion: 'Rutina para pecho, espalda y brazos con mancuernas.',
    calorias: 320,
    ejercicios: [
      { nombre: 'Press de banca', series: 4, repeticiones: '10' },
      { nombre: 'Remo con mancuerna', series: 4, repeticiones: '12' },
      { nombre: 'Press militar', series: 3, repeticiones: '10' },
      { nombre: 'Curl de bíceps', series: 3, repeticiones: '12' },
    ],
  },
  3: {
    descripcion: 'Intervalos de alta intensidad: 40 segundos de trabajo y 20 de descanso.',
    calorias: 300,
    ejercicios: [
      { nombre: 'Burpees', series: 4, repeticiones: '40 s' },
      { nombre: 'Saltos de tijera', series: 4, repeticiones: '40 s' },
      { nombre: 'Escaladores', series: 4, repeticiones: '40 s' },
      { nombre: 'Sentadilla con salto', series: 4, repeticiones: '40 s' },
    ],
  },
  4: {
    descripcion: 'Trabajo de piernas completo con foco en sentadillas y peso muerto.',
    calorias: 410,
    ejercicios: [
      { nombre: 'Sentadilla', series: 4, repeticiones: '10' },
      { nombre: 'Peso muerto rumano', series: 4, repeticiones: '10' },
      { nombre: 'Zancadas', series: 3, repeticiones: '12 por pierna' },
      { nombre: 'Puente de glúteos', series: 3, repeticiones: '15' },
    ],
  },
  5: {
    descripcion: 'Secuencia corta de posturas para activar el cuerpo al despertar.',
    calorias: 110,
    ejercicios: [
      { nombre: 'Saludo al sol', series: 3, repeticiones: '1 secuencia' },
      { nombre: 'Perro boca abajo', series: 2, repeticiones: '45 s' },
      { nombre: 'Postura del guerrero', series: 2, repeticiones: '30 s por lado' },
    ],
  },
  6: {
    descripcion: 'Ejercicios de abdomen y zona media sin equipamiento.',
    calorias: 120,
    ejercicios: [
      { nombre: 'Plancha', series: 3, repeticiones: '45 s' },
      { nombre: 'Crunch', series: 3, repeticiones: '20' },
      { nombre: 'Elevación de piernas', series: 3, repeticiones: '15' },
    ],
  },
  7: {
    descripcion: 'Pedaleo con cambios de resistencia cada 5 minutos.',
    calorias: 380,
    ejercicios: [
      { nombre: 'Pedaleo suave', series: 1, repeticiones: '10 min' },
      { nombre: 'Pedaleo con resistencia alta', series: 4, repeticiones: '5 min' },
      { nombre: 'Pedaleo suave', series: 1, repeticiones: '10 min' },
    ],
  },
  8: {
    descripcion: 'Estiramientos para todo el cuerpo, ideal después de entrenar.',
    calorias: 70,
    ejercicios: [
      { nombre: 'Estiramiento de isquiotibiales', series: 2, repeticiones: '30 s' },
      { nombre: 'Estiramiento de cuádriceps', series: 2, repeticiones: '30 s por pierna' },
      { nombre: 'Estiramiento de hombros', series: 2, repeticiones: '30 s' },
    ],
  },
}
