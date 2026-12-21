import { colores, crearGaleria, cargarGaleria, dibujarFoto, dibujarLineasApiladas, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando sintesíntesis
const partes = [
  ['popu', false],
  ['sintesíntesis', true],
];

// parametros de la diapo, escritos como codigo, como en la diapo de síntesis:
// nombre en rosado, valor entre comillas en blanco, sin subtitulo #
const rosado = colores.rosado;
const blanco = colores.blanco;
const lineas = [
  [['descripción =', rosado]],
  [['"síntesis de sintetizadores"', blanco]],
  [['', blanco]],
  [['neologismo =', rosado]],
  [['"synthesynthesis"', blanco]],
  [['', blanco]],
  [['referente =', rosado]],
  [['"peter blasser, 2005"', blanco]],
];

// foto de mi setup de sintetizadores en 2023,
// con el cocoquantus y el tetrax de peter blasser (ciat-lonbarde)
// foto propia, convertida de webp a jpg en imagenes/blasser/
const galeria = crearGaleria([
  ['./imagenes/blasser/setup-2023.jpg', 'setup 2023'],
]);

// diapo de sintesíntesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > sintesíntesis)
  ruta: ['popusintesíntesis', 'sintesíntesis'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    sintesíntesis viene de peter blasser
    "synthesynthesis", en su tesis de magíster, wesleyan university, 2005

    para blasser, la obra no es la música que sale del sintetizador:
    la obra es diseñar y fabricar el sintetizador

    tomo su neologismo y le agrego lo popular: popu + sintesíntesis

    la foto: mi setup en 2023, con su cocoquantus y su tetrax
    madera, conectores banana, sin teclado
  `,

  // cargar la foto al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // palabra grande arriba, a la misma altura que en la diapo de síntesis
    // (en la columna izquierda, para dejar la derecha a la foto)
    dibujarResaltado(p, partes, 30 * p.height / 100, 35 * p.width / 100);

    // parametros debajo, en la columna izquierda
    dibujarLineasApiladas(p, lineas, 10 * p.width / 100, 40 * p.height / 100, 35 * p.width / 100, 56 * p.height / 100, true);

    // foto a la derecha, como en las diapos de las placas
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
