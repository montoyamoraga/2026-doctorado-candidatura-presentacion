import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de peter blasser
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'peter blasser',
    parametros: [
      ['descripción', '...'],
      ['relación', '...'],
    ],
  },
  {
    // fuente: https://pblasser.github.io/pdf/pb_mast.pdf
    subtitulo: 'cita',
    parametros: [
      ['texto', 'I thus submit my activities in synthesis of synthesizers, “synthesynthesis,” as the primary thesis herein.'],
      ['fuente', 'stores at the mall'],
      ['tipo', 'tesis de magíster en música'],
      ['página', '41, nota al pie 24'],
      ['universidad', 'wesleyan university'],
      ['año', '2015'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de peter blasser
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > sintesíntesis > peter blasser)
  ruta: ['popusintesíntesis', 'sintesíntesis', 'peter blasser'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
