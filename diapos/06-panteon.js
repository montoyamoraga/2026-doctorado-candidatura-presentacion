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
    panteón de sintetizadores que admiro
    minimoog: producido 1970–81, y de nuevo 2016–2017 y desde 2022
    arp 2600: producido 1971–81, y de nuevo en 2020
    buchla music easel: 1973
    korg ms-20: producido 1978–1983, mini desde 2013, kit 2015, fs 2021
    fotos de wikimedia commons:
    minimoog dominio público, arp 2600 CC BY-SA 2.0, easel y ms-20 CC BY-SA 3.0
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
