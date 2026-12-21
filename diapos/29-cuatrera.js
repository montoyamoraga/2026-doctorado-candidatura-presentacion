import { colores, crearVideo, cargarVideo, dibujarVideo, dibujarApilado, dibujarTituloDeLinea } from '../estilo.js';

// diapo de cuatrera, una de las placas de popufichas
// las 10 formas de conectar 4 componentes iguales, en serie y en paralelo
// fabricadas en diciembre 2026; primeras unidades vendidas en una feria el sabado 19 de diciembre
// mismo formato que las diapos de frambu y plexo
// video: la placa girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/cuatrera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/cuatrera.mp4');

// parametros apilados a la izquierda, como en las diapos de frambu y plexo
const parametros = [
  ['placa', 'cuatrera'],
  // función en rosado: es sintesíntesis
  ['función', { texto: '10 formas de conectar 4', color: colores.rosado }],
  // estado: fabricadas (diciembre 2026) y vendidas (sabado 19 de diciembre, en una feria)
  // vendidas en verde: llegaron a la gente, evidencia de lo popular
  ['estado', ['fabricadas', { texto: 'vendidas', color: colores.verde }]],
];

// diapo de cuatrera
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: popufichas)
  ruta: ['popufichas', 'cuatrera'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popufichas: placas para el aula, para aprender electrónica midiendo y ordenando
    cuatrera: con 4 componentes iguales hay exactamente 10 circuitos serie-paralelo,
    y la placa los tiene todos
    resistencias o condensadores: se comportan al revés
    armar y medir con el multímetro, con la fórmula en la serigrafía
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
    // texto a la izquierda, el video de cuatrera a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarVideo(p, video, 47 * p.width / 100, 12 * p.height / 100, 43 * p.width / 100, 82 * p.height / 100);
  },
};
