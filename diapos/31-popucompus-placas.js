import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d en perspectiva de las placas de popucompus, v0 rev-a,
// generados desde kicad
// fuentes: https://piruetas.xyz/popucompus/placas/frambu-v-0-rev-a/
//          https://piruetas.xyz/popucompus/placas/plexo-v-0-rev-a/
// (copiados a imagenes/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/frambu/perspectiva.png', 'frambu'],
  ['./imagenes/plexo/perspectiva.png', 'plexo'],
]);

// diapo de las placas de popucompus
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > derivados > popucompus > placas)
  ruta: ['derivados', 'popucompus', 'placas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    frambu: placa de desarrollo con RP2040 y USB-C,
    con pines compatibles con la raspberry pi pico
    plexo: 6 potenciómetros para la pico, con un 74HC4051
    ambas en v0 rev-a, octubre 2026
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
