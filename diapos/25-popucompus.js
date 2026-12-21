import { colores, crearVideo, cargarVideo, dibujarGrillaDeVideos, dibujarTituloDeLinea } from '../estilo.js';

// las 2 placas de popucompus girando, hechas con kicad-visor, v0 rev-a:
// https://piruetas.xyz/kicad-visor-demo/frambu-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// https://piruetas.xyz/kicad-visor-demo/plexo-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (guardados en videos/ para que la presentacion funcione sin internet)
// mismo formato que la diapo de placas de popusintes: titulo de la linea y un verbo por placa
// (junta las antiguas diapos de popucompus y de las placas de popucompus)
const placas = [
  [crearVideo('./videos/frambu.mp4'), 'programar'],
  [crearVideo('./videos/plexo.mp4'), 'multiplexar'],
];

// diapo de las placas de popucompus
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: popucompus)
  ruta: ['popucompus'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popucompus: placas de computación y microcontroladores, con el mismo método
    docs: piruetas.xyz/popucompus

    frambu: placa de desarrollo con RP2040 y USB-C,
    con pines compatibles con la raspberry pi pico
    plexo: 6 potenciómetros para la pico, con un 74HC4051
    ambas en v0 rev-a, octubre 2026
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
    // titulo de la linea arriba a la izquierda, como en las diapos de popusintes
    dibujarTituloDeLinea(p, 'compus');
    // los dos videos lo mas grandes posible, con su verbo debajo
    dibujarGrillaDeVideos(p, placas, { tamanoTexto: 24, yArriba: 24 * p.height / 100, textosAbajo: true });
  },
};
