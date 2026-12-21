import { colores, crearVideo, cargarVideo, dibujarGrillaDeVideos, dibujarTituloDeLinea } from '../estilo.js';

// las 4 placas de popusintes juntas, como un sistema:
// los mismos videos girando de sus diapos, hechos con kicad-visor, rev-b
// (crearVideo comparte el elemento de video con esas diapos)
const placas = [
  [crearVideo('./videos/chufe.mp4'), 'alimentar'],
  [crearVideo('./videos/chufebu.mp4'), 'propagar'],
  [crearVideo('./videos/atenu.mp4'), 'atenuar'],
  [crearVideo('./videos/suma.mp4'), 'mezclar'],
];

// diapo de las placas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > placas)
  ruta: ['placas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    las 4 placas juntas: un sistema completo
    chufe alimenta, chufebu propaga, atenu y suma procesan
    todas en rev-b, fabricadas y probadas en noviembre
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
    dibujarTituloDeLinea(p, 'sintes');
    // verbos mas chicos y la grilla a la derecha del titulo, para que los videos se luzcan
    dibujarGrillaDeVideos(p, placas, { tamanoTexto: 24, xMinimo: 36 * p.width / 100 });
  },
};
