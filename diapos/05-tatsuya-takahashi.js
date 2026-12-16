import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de tatsuya takahashi
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'tatsuya takahashi',
    parametros: [
      ['descripción', '...'],
      ['relación', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de tatsuya takahashi
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu > tatsuya takahashi)
  ruta: ['popusintesíntesis', 'popu', 'tatsuya takahashi'],

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
