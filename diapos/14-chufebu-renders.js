import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d de chufebu v0.1 rev-b, generados desde kicad
// fuente: https://piruetas.xyz/popusintes/placas/chufebu-v-0-rev-b/
// (copiados a imagenes/chufebu/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/chufebu/perspectiva.png', 'perspectiva'],
  ['./imagenes/chufebu/iso-frente.png', 'iso frente'],
  ['./imagenes/chufebu/iso-reverso.png', 'iso reverso'],
  ['./imagenes/chufebu/arriba.png', 'arriba'],
  ['./imagenes/chufebu/abajo.png', 'abajo'],
]);

// diapo de renders de chufebu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufebu > renders)
  ruta: ['fuentes de poder', 'chufebu', 'renders'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    renders 3d de chufebu v0.1 rev-b, generados desde kicad
    en la vista desde arriba se ven los 5 headers en fila
    y las pistas del bus que los unen, con las líneas marcadas en la serigrafía:
    gate, cv, 5, 12, gnd y -12
    en la serigrafía: popusintes, chufebu v-0-rev-b, y el sello OSHWA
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
