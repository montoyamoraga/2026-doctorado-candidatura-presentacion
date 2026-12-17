import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de chufebu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'chufebu',
    parametros: [
      ['descripción', 'bus de alimentación eurorack'],
      ['detalles', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de chufebu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufebu)
  ruta: ['fuentes de poder', 'chufebu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
