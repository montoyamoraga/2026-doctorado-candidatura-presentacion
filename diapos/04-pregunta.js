import { colores, dibujarTextoEnBloques } from '../estilo.js';

// pregunta de investigacion, partida en lineas y bloques
// para que los espacios en blanco y los saltos de linea hagan los destacados
// la definicion de popusintesíntesis va en la diapo anterior, asi esta se enfoca en la pregunta
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección hipótesis
// (cada bloque es una lista de lineas; entre bloques va un espacio en blanco)
// colores, como en la diapo de definicion:
// popu en verde terminal (lo popular), sintesíntesis en rosado (sintetizar sintetizadores)
// solo cuatro destacados, para que se noten:
// la palabra popusintesíntesis, lo que hace (diseño y fabricación)
// y para qué (popularizar y autonomía tecnológica)
const verde = colores.verde;
const rosado = colores.rosado;
const bloques = [
  // los signos de pregunta van solos, en su propio bloque,
  // abriendo y cerrando la pregunta como corchetes
  ['¿'],
  [
    [['cómo la ', colores.blanco], ['popu', verde], ['sintesíntesis', rosado]],
  ],
  [
    'genera nuevas estrategias',
    ['de diseño y de fabricación', rosado],
    'alternativas a las industrias,',
  ],
  [
    'orientadas a',
    ['popularizar la producción de', verde],
    'ruidos y conocimientos técnicos,',
  ],
  [
    'y a favorecer',
    ['la autonomía tecnológica', verde],
    // en las notas va completo: en polos tradicionalmente considerados de baja productividad_ec
    // productividad_ec: productividad electrónica y computacional (se explica al presentar)
    [['en polos de baja productividad', colores.blanco], ['ec', colores.blanco, 'subindice']],
  ],
  ['?'],
];

// diapo de pregunta
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: hipótesis > pregunta)
  ruta: ['pregunta'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    ¿

    cómo la popusintesíntesis

    genera nuevas estrategias
    de diseño y de fabricación
    alternativas a las industrias,

    orientadas a
    popularizar la producción de
    ruidos y conocimientos técnicos,

    y a favorecer
    la autonomía tecnológica
    en polos tradicionalmente considerados
    de baja productividad_ec

    ?

    productividad_ec: productividad electrónica y computacional
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
