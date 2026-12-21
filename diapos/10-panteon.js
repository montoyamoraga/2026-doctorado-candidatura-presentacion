import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// fotos del panteon de sintetizadores, referentes de la sintesis
// cada etiqueta lleva el año en que empezo su produccion
// fuentes (wikimedia commons, copiadas a imagenes/ para que la presentacion funcione sin internet):
// minimoog: https://commons.wikimedia.org/wiki/File:Minimoog.JPG
//   dominio publico, por Krash; imagen principal de https://en.wikipedia.org/wiki/Minimoog
// arp 2600: https://commons.wikimedia.org/wiki/File:ARP_2600,_PNW_SynthFest_2013.jpg
//   CC BY-SA 2.0, por Daniel Spils; imagen principal de https://en.wikipedia.org/wiki/ARP_2600
// buchla music easel: https://commons.wikimedia.org/wiki/File:Buchla_Music_Easel.jpg
//   CC BY-SA 3.0, por Captnapalm; de https://en.wikipedia.org/wiki/Buchla_Electronic_Musical_Instruments
// korg ms-20: https://commons.wikimedia.org/wiki/File:Korg_MS-20.jpg
//   CC BY-SA 3.0, por Zinnmann; imagen principal de https://en.wikipedia.org/wiki/Korg_MS-20
const galeria = crearGaleria([
  ['./imagenes/panteon/minimoog.jpg', 'minimoog, 1970'],
  ['./imagenes/panteon/arp-2600.jpg', 'arp 2600, 1971'],
  ['./imagenes/panteon/buchla-music-easel.jpg', 'buchla music easel, 1973'],
  ['./imagenes/panteon/korg-ms-20.jpg', 'korg ms-20, 1978'],
]);

// diapo del panteon
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > síntesis > panteón)
  ruta: ['popusintesíntesis', 'síntesis', 'panteón'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    panteón de sintetizadores que admiro, todos de los años 70

    dos orígenes, en los 60, en estados unidos:
    moog en la costa este, con teclado de piano
    buchla en la costa oeste, sin teclado tradicional

    el teclado hizo del sintetizador un instrumento para tecladistas
    y lo amarró a las 12 notas de la escala occidental

    minimoog: sin cables, portátil, el sintetizador sube al escenario
    arp 2600: pensado también para enseñar
    buchla easel: placas táctiles en vez de teclas
    korg ms-20: japonés, más asequible, reeditado en 2013 con tatsuya takahashi

    un sintetizador no necesita teclado
  `,

  // cargar las imagenes al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarGaleria(p, galeria);
  },
};
