import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de atenu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/atenu
const secciones = [
  {
    subtitulo: 'atenu',
    parametros: [
      ['descripción', 'atenuador pasivo doble eurorack'],
      ['canales', '2 independientes: entrada, potenciómetro y salida'],
      ['potenciómetros', 'lineales B100k de 9 mm, como divisor de voltaje'],
      ['jacks', 'mono de 3.5 mm, tipo thonkiconn'],
      ['alimentación', 'ninguna, es pasivo'],
      ['placa', '25 × 90 mm, 2 capas, solo THT'],
      ['panel', '5 HP, en openscad'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10, con simulación spice'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', 'CL000015'],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/atenu'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de atenu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > atenu)
  ruta: ['módulos', 'atenu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    atenu: dos atenuadores pasivos, sin alimentación
    cada potenciómetro es un divisor de voltaje: ganancia entre 0 y 1
    rev-a tenía los potenciómetros al revés, por un error de huella
    lo corregí en rev-b y lo verifiqué con simulación spice
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
