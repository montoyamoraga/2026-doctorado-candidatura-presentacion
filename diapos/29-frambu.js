import { colores, crearGaleria, cargarGaleria, dibujarApilado, dibujarFoto, dibujarTituloDeLinea } from '../estilo.js';

// diapo de frambu: nuestra propia placa de desarrollo para microcontrolador,
// hecha con matías serrano, en torno al chip RP2040
// datos de piruetas.xyz/popusintesintesis: 16 MB de flash, USB-C, BOOTSEL, SWD,
// pines compatibles con la raspberry pi pico, v0 rev-a, octubre 2026
// imagen: render 3D de la placa, imagenes/frambu/perspectiva.png recortada sin margen negro
const galeria = crearGaleria([
  ['./imagenes/frambu/perspectiva-recortada.png', 'frambu'],
]);

// parametros apilados a la izquierda, como en las diapos de las placas
// el precio del chip en verde: cumple el criterio de asequible
const parametros = [
  ['placa', 'frambu'],
  ['función', 'placa de desarrollo propia'],
  ['chip', 'RP2040'],
  ['precio del chip', { texto: '1.000 CLP', color: colores.verde }],
  ['pines', 'compatibles con la pico'],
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

  // cargar la imagen al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'compus');
    // texto a la izquierda, el render de frambu a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
