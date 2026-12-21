import { colores, dibujarLineasApiladas, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando síntesis
const partes = [
  ['popusinte', false],
  ['síntesis', true],
];

// parametros de la diapo, escritos como codigo:
// nombre en rosado, valores entre comillas en blanco,
// descripción y derivas como listas [], etimología como suma de dos raices
// en dos columnas, debajo de la palabra grande
const rosado = colores.rosado;
const blanco = colores.blanco;
const izquierda = [
  [['descripción = [', rosado]],
  [['  "poner juntas distintas partes",', blanco]],
  [['  "para componer un todo"', blanco]],
  [[']', rosado]],
  [['', blanco]],
  [['etimología =', rosado]],
  [['"σύν: con, en conjunto"', blanco]],
  [['+', rosado]],
  [['"θέσις: posición, poner"', blanco]],
];
const derecha = [
  [['derivas = [', rosado]],
  [['  "resumen",', blanco]],
  [['  "artificial",', blanco]],
  [['  "suma",', blanco]],
  [['  "integración",', blanco]],
  [['  "proceso químico"', blanco]],
  [[']', rosado]],
];
// largo de la linea mas larga de las dos columnas, para que tengan el mismo tamano de texto
const largo = Math.max(...[...izquierda, ...derecha].map((segmentos) => segmentos.map(([texto]) => texto).join('').length));

// diapo de síntesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > síntesis)
  ruta: ['popusintesíntesis', 'síntesis'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    síntesis viene del griego σύν (con, en conjunto) y θέσις (posición, poner)
    poner juntas distintas partes para componer un todo
    también resuena como resumen, artificial, suma, integración
    desde el siglo XX, síntesis sonora: crear sonidos desde fuentes no acústicas
    dos escuelas: musique concrète en francia, elektronische musik en alemania
    freire: la síntesis cultural es lo opuesto a la invasión cultural
    panteón de sintetizadores que admiro: minimoog, arp 2600, buchla easel, korg ms-20
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // palabra grande arriba
    dibujarResaltado(p, partes, 30 * p.height / 100);

    // parametros debajo, en dos columnas del mismo tamano de texto, alineadas arriba
    dibujarLineasApiladas(p, izquierda, 10 * p.width / 100, 40 * p.height / 100, 42 * p.width / 100, 56 * p.height / 100, true, largo);
    dibujarLineasApiladas(p, derecha, 58 * p.width / 100, 40 * p.height / 100, 42 * p.width / 100, 56 * p.height / 100, true, largo);
  },
};
