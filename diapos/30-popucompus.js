import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popucompus
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: https://github.com/piruetasxyz/popucompus
const secciones = [
  {
    subtitulo: 'popucompus',
    parametros: [
      ['descripción', 'placas de computación y microcontroladores'],
      ['placas', ['frambu', 'plexo']],
      ['documentación', 'piruetas.xyz/popucompus'],
    ],
  },
  {
    subtitulo: 'frambu',
    parametros: [
      ['descripción', 'placa de desarrollo con RP2040 y USB-C'],
      ['pines', 'compatibles con la raspberry pi pico'],
    ],
  },
  {
    subtitulo: 'plexo',
    parametros: [
      ['descripción', 'multiplexor de 6 potenciómetros para raspberry pi pico'],
      ['chip', '74HC4051'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de popucompus
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > derivados > popucompus)
  ruta: ['derivados', 'popucompus'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popucompus: placas de computación y microcontroladores, mismo método que popusintes
    frambu: placa con RP2040, compatible con la pico
    plexo: 6 potenciómetros para la pico, con un 74HC4051
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
