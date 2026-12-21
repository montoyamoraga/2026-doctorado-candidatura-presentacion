import { colores, fuentes, calcularTamano, crearVideo, cargarVideo, dibujarVideo } from '../estilo.js';

// diapo de espera, antes de empezar
// es la diapo 00, para que el contenido empiece en la 01

// video de chufe girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/chufe-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/chufe.mp4');

// texto en dos lineas, a la izquierda del video
const lineas = ['en breve', 'comenzamos'];

export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > en breve comenzamos)
  ruta: ['en breve comenzamos'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // empezar a cargar el video
  cargar(p) {
    cargarVideo(p, video);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // texto grande en el color de acento a la izquierda, centrado en la altura
    const x = 10 * p.width / 100;
    const tamano = calcularTamano(p, lineas, 35 * p.width / 100, tamanoMaximo(p));
    p.textFont(fuentes.terminal);
    p.textSize(tamano);
    p.textAlign(p.LEFT, p.BASELINE);
    p.noStroke();
    p.fill(...colores.acento);
    const interlineado = tamano * 1.2;
    const yInicial = 50 * p.height / 100 - interlineado / 2 + tamano / 3;
    lineas.forEach((linea, i) => {
      p.text(linea, x, yInicial + i * interlineado);
    });

    // video cuadrado a la derecha, lo mas grande que cabe
    // (mismo lugar que los videos de las placas)
    dibujarVideo(p, video, 48 * p.width / 100, 12 * p.height / 100, 44 * p.width / 100, 82 * p.height / 100);
  },
};

// tamano maximo del texto: grande, pero sin pasar de un cuarto del alto
function tamanoMaximo(p) {
  return 25 * p.height / 100;
}
