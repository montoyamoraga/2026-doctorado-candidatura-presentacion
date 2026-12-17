import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de chufe
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'chufe',
    parametros: [
      ['descripción', 'transformador de poder eurorack'],
      ['detalles', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufe)
  ruta: ['fuentes de poder', 'chufe'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
