import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d de chufe v0.1 rev-b, generados desde kicad
// fuente: https://piruetas.xyz/popusintes/placas/chufe-v-0-rev-b/
// (copiados a imagenes/chufe/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/chufe/perspectiva.png', 'perspectiva'],
  ['./imagenes/chufe/iso-frente.png', 'iso frente'],
  ['./imagenes/chufe/iso-reverso.png', 'iso reverso'],
  ['./imagenes/chufe/arriba.png', 'arriba'],
  ['./imagenes/chufe/abajo.png', 'abajo'],
]);

// diapo de renders de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufe > renders)
  ruta: ['fuentes de poder', 'chufe', 'renders'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    renders 3d de chufe v0.1 rev-b, generados desde kicad
    en la vista desde arriba se ven el jack de entrada, el convertidor DC-DC (el bloque negro grande),
    el regulador L7805, los 4 LEDs y los dos headers eurorack de 16 pines
    en la serigrafía: popusintes, chufe v0 rev b, y la certificación OSHWA CL000011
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
