import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// renders 3d de suma v0.1 rev-b, generados desde kicad
// fuente: https://piruetas.xyz/popusintes/placas/suma-v-0-rev-b/
// (copiados a imagenes/suma/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/suma/perspectiva.png', 'perspectiva'],
  ['./imagenes/suma/iso-frente.png', 'iso frente'],
  ['./imagenes/suma/iso-reverso.png', 'iso reverso'],
  ['./imagenes/suma/arriba.png', 'arriba'],
  ['./imagenes/suma/abajo.png', 'abajo'],
]);

// diapo de renders de suma
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > suma > renders)
  ruta: ['módulos', 'suma', 'renders'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    renders 3d de suma v0.1 rev-b, generados desde kicad
    en la vista desde arriba: el header de alimentación arriba,
    los diodos D1 y D2, el TL072 (U1) con sus resistencias,
    y abajo los 3 potenciómetros con sus jacks de entrada, y el jack de salida J5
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
