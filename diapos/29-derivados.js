import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de derivados
// proyectos que salen de popusintes
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'popucompus',
    parametros: [
      ['descripción', 'placas de computación y microcontroladores'],
    ],
  },
  {
    subtitulo: 'popufichas',
    parametros: [
      ['descripción', 'placas para aprender electrónica en el aula'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de derivados
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > derivados)
  ruta: ['derivados'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    dos proyectos que salen de popusintes:
    popucompus, placas de computación
    popufichas, placas para aprender electrónica en el aula
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
