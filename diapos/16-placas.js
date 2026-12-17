import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d en perspectiva de las 4 placas de popusintes, v0.1 rev-b,
// generados desde kicad
// fuente: https://piruetas.xyz/popusintes/placas/
// (copiados a imagenes/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/chufe/perspectiva.png', 'chufe'],
  ['./imagenes/chufebu/perspectiva.png', 'chufebu'],
  ['./imagenes/atenu/perspectiva.png', 'atenu'],
  ['./imagenes/suma/perspectiva.png', 'suma'],
]);

// diapo de las placas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > placas)
  ruta: ['placas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    las 4 placas juntas: un sistema completo
    chufe alimenta, chufebu reparte, atenu y suma procesan
    todas en rev-b, fabricadas y probadas en noviembre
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
