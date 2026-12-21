import { colores, dibujarTextoEnBloques } from '../estilo.js';

// definicion de popusintesíntesis, antes de la pregunta,
// para que la diapo de pregunta no tenga que definirla
// partida en lineas y bloques: los espacios en blanco hacen los destacados
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades,
// sección hipótesis y pregunta de investigación
// (cada bloque es una lista de lineas; entre bloques va un espacio en blanco)
// colores: popu en verde terminal, sintesíntesis y sintetizar sintetizadores en rosado,
// y las formas de lo popular tambien en verde, para unirlas con popu
const verde = colores.verde;
const rosado = colores.rosado;
const bloques = [
  [[['popu', verde], ['sintesíntesis', rosado]]],
  [
    'práctica artística de',
    ['sintetizar sintetizadores', rosado],
  ],
  [
    ['de forma', verde],
    ['pública,', verde],
    ['abierta,', verde],
    ['reparable,', verde],
    ['legible,', verde],
    ['asequible', verde],
    ['y artesanal', verde],
  ],
];

// diapo de definicion
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: hipótesis > definición)
  ruta: ['definición'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popusintesíntesis:
    una práctica artística que consiste en sintetizar sintetizadores de forma popular

    popular, entendida como
    pública, abierta, reparable, legible, asequible, artesanal
    y en alternativa a las industrias
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
