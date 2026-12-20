import { colores, fuentes, calcularTamano } from '../estilo.js';

// diapo de espera, antes de empezar
// es la diapo 00, para que el contenido empiece en la 01

// video de chufe girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/chufe-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const rutaVideo = './videos/chufe.mp4';
let video = null;

// texto en dos lineas, a la izquierda del video
const lineas = ['en breve', 'comenzamos'];

export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > en breve comenzamos)
  ruta: ['en breve comenzamos'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // crear el video una sola vez, en silencio y en loop
  // (los navegadores solo reproducen solos los videos sin sonido)
  cargar(p) {
    if (video) {
      return;
    }
    video = p.createVideo(rutaVideo);
    video.hide();
    video.elt.muted = true;
    video.elt.playsInline = true;
    video.loop();
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // texto grande en rosado a la izquierda, centrado en la altura
    const x = 10 * p.width / 100;
    const tamano = calcularTamano(p, lineas, 35 * p.width / 100, tamanoMaximo(p));
    p.textFont(fuentes.terminal);
    p.textSize(tamano);
    p.textAlign(p.LEFT, p.BASELINE);
    p.noStroke();
    p.fill(...colores.rosado);
    const interlineado = tamano * 1.2;
    const yInicial = 50 * p.height / 100 - interlineado / 2 + tamano / 3;
    lineas.forEach((linea, i) => {
      p.text(linea, x, yInicial + i * interlineado);
    });

    // video cuadrado a la derecha, lo mas grande que cabe
    // (mismo lugar que las fotos de las placas)
    if (video && video.elt.readyState >= 2) {
      const ancho = 44 * p.width / 100;
      const alto = 82 * p.height / 100;
      const lado = Math.min(ancho, alto);
      const xVideo = 48 * p.width / 100 + (ancho - lado) / 2;
      const yVideo = 12 * p.height / 100 + (alto - lado) / 2;
      // dibujar el elemento de video directo en el lienzo
      // (en p5 2.x, p.image con un video no siempre muestra el cuadro actual)
      p.drawingContext.drawImage(video.elt, xVideo, yVideo, lado, lado);
    }
  },
};

// tamano maximo del texto: grande, pero sin pasar de un cuarto del alto
function tamanoMaximo(p) {
  return 25 * p.height / 100;
}
