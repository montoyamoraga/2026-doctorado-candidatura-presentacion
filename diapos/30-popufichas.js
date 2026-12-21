import { colores, crearVideo, cargarVideo, dibujarGrillaDeVideos, dibujarTituloDeLinea, dibujarSegmentos } from '../estilo.js';

// las 2 placas de popufichas girando, hechas con kicad-visor, v0 rev-a:
// https://piruetas.xyz/kicad-visor-demo/cuatrera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// https://piruetas.xyz/kicad-visor-demo/resistera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (resistera rev-a es la de la serie E12, de 60 resistencias)
// (guardados en videos/ para que la presentacion funcione sin internet)
// mismo formato que la diapo de popucompus: titulo de la linea, videos grandes y un verbo debajo
// (junta las antiguas diapos de popufichas y de las placas de popufichas)
const placas = [
  [crearVideo('./videos/cuatrera.mp4'), 'conectar'],
  [crearVideo('./videos/resistera.mp4'), 'ordenar'],
];

// estado de las placas, a la derecha del titulo
// vendidas en verde: llegaron a la gente, evidencia de lo popular
const estado = [
  [['fabricadas = ', colores.acento], ['"diciembre 2026"', colores.blanco]],
  [['vendidas = ', colores.acento], ['"sábado 19"', colores.verde]],
];

// diapo de popufichas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: popufichas)
  ruta: ['popufichas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popufichas: placas para el aula, para aprender electrónica midiendo y ordenando
    las fabricamos en diciembre 2026
    y las primeras unidades se vendieron en una feria este sábado 19 de diciembre
    cuatrera: las 10 formas de conectar 4 componentes iguales,
    resistencias o condensadores, en serie y en paralelo
    armar y medir con el multímetro, con la fórmula en la serigrafía
    resistera: ordenar, guardar y aprender a leer resistencias,
    con pads de prueba y la leyenda del código de colores
    E12 de 60 resistencias, y E24 de 96
    docs: piruetas.xyz/popufichas
  `,

  // cargar los videos al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    for (const [video] of placas) {
      cargarVideo(p, video);
    }
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'fichas');
    // estado alineado a la derecha: la primera linea en la linea base del titulo
    p.textSize(24);
    estado.forEach((segmentos, i) => {
      const ancho = p.textWidth(segmentos.map(([texto]) => texto).join(''));
      dibujarSegmentos(p, segmentos, 90 * p.width / 100 - ancho, (20 + 5 * i) * p.height / 100);
    });
    // los dos videos lo mas grandes posible, con su verbo debajo, bajo el estado
    dibujarGrillaDeVideos(p, placas, { tamanoTexto: 24, yArriba: 28 * p.height / 100, textosAbajo: true });
  },
};
