import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popuedu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'popuedu',
    parametros: [
      ['descripción', 'colección de placas y productos en desarrollo'],
      ['detalles', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de popuedu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > derivados > popuedu)
  ruta: ['derivados', 'popuedu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popuedu: colección de placas y productos en desarrollo
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
