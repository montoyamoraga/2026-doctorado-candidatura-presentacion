import { colores, lineasDeSecciones, dibujarBloque, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando sintesíntesis
const partes = [
  ['popu', false],
  ['sintesíntesis', true],
];

// secciones de la diapo de sintesíntesis
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'sintesíntesis',
    parametros: [
      ['referente', 'peter blasser'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # sintesíntesis
// referente = "peter blasser"
const lineas = lineasDeSecciones(secciones);

// diapo de sintesíntesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > sintesíntesis)
  ruta: ['popusintesíntesis', 'sintesíntesis'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    sintesíntesis: la síntesis de sintetizadores
    neologismo de peter blasser, "synthesynthesis", en su tesis de magíster
    el valor de la obra está en el diseño y la fabricación del sintetizador
    la sintesíntesis es a los skateparks como la síntesis es al skate
    crear la infraestructura para que otras personas hagan sus piruetas
  `,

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
