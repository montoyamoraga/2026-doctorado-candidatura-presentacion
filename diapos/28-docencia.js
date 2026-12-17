import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de docencia
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección cursos de electrónica y computación
const secciones = [
  {
    subtitulo: 'docencia',
    parametros: [
      ['lugar', 'escuela de diseño, universidad diego portales'],
    ],
  },
  {
    subtitulo: 'talleres inventados con matías serrano',
    parametros: [
      ['primer semestre', 'DIS8644 taller de diseño de máquinas electrónicas'],
      ['segundo semestre', 'DIS8645 taller de diseño de máquinas computacionales'],
      ['ayudante 2026', 'emilia guerra'],
      ['libro', 'máquinas sonoras'],
    ],
  },
  {
    subtitulo: 'curso obligatorio de 2do año',
    parametros: [
      ['curso', 'DIS09214 pensamiento computacional'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de docencia
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > docencia)
  ruta: ['docencia'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    con matías serrano inventamos dos talleres nuevos, creados en 2024
    dictados en 2025 y 2026
    este 2026 emilia guerra fue nuestra ayudante en ambos talleres
    máquinas electrónicas en el primer semestre, máquinas computacionales en el segundo
    los talleres de 3er y 4to año con más lista de espera e inscritos de la escuela
    desde 2026 escribimos juntos el libro "máquinas sonoras",
    antesala de nuestras tesis doctorales individuales
    desde 2026 también pensamiento computacional, obligatorio de 2do año, con p5.js
    el aula es donde se pone a prueba la reparabilidad
    relo ya se usa en aula como parte de un sistema modular del curso
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
