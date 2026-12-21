import { colores, crearVideo, cargarVideo, dibujarVideo, dibujarApilado, dibujarTituloDeLinea } from '../estilo.js';

// diapo de resistera, una de las placas de popufichas
// ordenar, guardar y aprender a leer resistencias (rev-a: serie E12, 60 resistencias)
// fabricadas en diciembre 2026; primeras unidades vendidas en una feria el sabado 19 de diciembre
// mismo formato que las diapos de frambu y plexo
// video: la placa girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/resistera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/resistera.mp4');

// parametros apilados a la izquierda, como en las diapos de frambu y plexo
const parametros = [
  ['placa', 'resistera'],
  // función en rosado: es sintesíntesis
  ['función', [{ texto: 'pantonera de resistores', color: colores.rosado }, { texto: 'insectario de resistores', color: colores.rosado }]],
  // estado: fabricadas (diciembre 2026) y vendidas (sabado 19 de diciembre, en una feria)
  // vendidas en verde: llegaron a la gente, evidencia de lo popular
  ['estado', ['fabricadas', { texto: 'vendidas', color: colores.verde }]],
];

// diapo de resistera
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: popufichas)
  ruta: ['popufichas', 'resistera'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    resistera: guardar resistencias es también aprender a leerlas
    cada resistencia en su lugar, con pads de prueba
    y la leyenda del código de colores
    E12 de 60 resistencias, y E24 de 96
    las fabricamos en diciembre 2026
    y las primeras unidades se vendieron en una feria este sábado 19 de diciembre
    docs: piruetas.xyz/popufichas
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
    dibujarTituloDeLinea(p, 'fichas');
    // texto a la izquierda, el video de resistera a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarVideo(p, video, 47 * p.width / 100, 12 * p.height / 100, 43 * p.width / 100, 82 * p.height / 100);
  },
};
