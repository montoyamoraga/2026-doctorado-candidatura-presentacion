import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d de atenu v0.1 rev-b, generados desde kicad
// fuente: https://piruetas.xyz/popusintes/placas/atenu-v-0-rev-b/
// (copiados a imagenes/atenu/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/atenu/perspectiva.png', 'perspectiva'],
  ['./imagenes/atenu/iso-frente.png', 'iso frente'],
  ['./imagenes/atenu/iso-reverso.png', 'iso reverso'],
  ['./imagenes/atenu/arriba.png', 'arriba'],
  ['./imagenes/atenu/abajo.png', 'abajo'],
]);

// diapo de renders de atenu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > atenu > renders)
  ruta: ['módulos', 'atenu', 'renders'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    renders 3d de atenu v0.1 rev-b, generados desde kicad
    en la vista desde arriba: los 4 jacks (J1 y J3 entradas, J2 y J4 salidas)
    y los 2 potenciómetros, con las pistas que los unen
    no hay header de alimentación: es pasivo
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
