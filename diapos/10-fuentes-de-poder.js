import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de fuentes de poder
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'chufe',
    parametros: [
      ['descripción', 'fuente de alimentación eurorack'],
    ],
  },
  {
    subtitulo: 'chufebu',
    parametros: [
      ['descripción', 'bus de alimentación eurorack'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # chufe
// descripción = "fuente de alimentación eurorack"
//
// # chufebu
// descripción = "bus de alimentación eurorack"
const lineas = lineasDeSecciones(secciones);

// diapo de fuentes de poder
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder)
  ruta: ['fuentes de poder'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
