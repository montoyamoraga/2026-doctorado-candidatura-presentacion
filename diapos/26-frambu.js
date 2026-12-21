import { colores, crearVideo, cargarVideo, dibujarVideo, dibujarApilado, dibujarTituloDeLinea } from '../estilo.js';

// diapo de frambu: nuestra propia placa de desarrollo para microcontrolador,
// hecha con matías serrano, en torno al chip RP2040
// datos de piruetas.xyz/popusintesintesis: 16 MB de flash, USB-C, BOOTSEL, SWD,
// pines compatibles con la raspberry pi pico, v0 rev-a, octubre 2026
// video: la placa girando en el eje z, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/frambu-v-0-rev-a/video/z-ccw-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet;
// distinto al de la diapo de popucompus, que gira en el eje y)
const video = crearVideo('./videos/frambu-z.mp4');

// parametros apilados a la izquierda, como en las diapos de las placas
// el precio del chip en verde: cumple el criterio de asequible
const parametros = [
  ['placa', 'frambu'],
  // función en rosado: es sintesíntesis
  ['función', { texto: 'placa de desarrollo propia', color: colores.rosado }],
  // aplicaciones: sintetizadores en rosado (sintesíntesis), enseñanza en verde (lo popular)
  ['aplicaciones', [{ texto: 'sintetizadores', color: colores.rosado }, { texto: 'enseñanza', color: colores.verde }]],
  ['precio del chip', { texto: '1.000 CLP', color: colores.verde }],
  ['diseño', 'con matías serrano'],
];

// diapo de frambu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: popucompus)
  ruta: ['popucompus', 'frambu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    con matías serrano diseñamos nuestra propia placa de desarrollo
    para microcontrolador: frambu
    en vez de comprar una placa hecha, partimos desde el chip
    el RP2040 cuesta 1.000 CLP
    frambu: RP2040, 16 MB de flash, USB-C, botón BOOTSEL, conector SWD
    pines compatibles con la raspberry pi pico:
    sirve el mismo código y los mismos ejemplos
    v0 rev-a, octubre 2026
    docs: piruetasxyz.github.io/frambu
  `,

  // cargar el video al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarVideo(p, video);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'compus');
    // texto a la izquierda, el video de frambu a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarVideo(p, video, 47 * p.width / 100, 12 * p.height / 100, 43 * p.width / 100, 82 * p.height / 100);
  },
};
