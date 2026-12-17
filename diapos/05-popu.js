import { colores, lineasDeSecciones, dibujarBloque, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando popu
const partes = [
  ['popu', true],
  ['sintesíntesis', false],
];

// secciones de la diapo de popu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'popu',
    parametros: [
      ['referentes', ['tatsuya takahashi', 'manuel scorza']],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # popu
// referentes = ["tatsuya takahashi", "manuel scorza"]
const lineas = lineasDeSecciones(secciones);

// diapo de popu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu)
  ruta: ['popusintesíntesis', 'popu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // palabra grande arriba
    dibujarResaltado(p, partes, 40 * p.height / 100);

    // referentes debajo
    dibujarBloque(p, lineas, 50 * p.height / 100);
  },
};
