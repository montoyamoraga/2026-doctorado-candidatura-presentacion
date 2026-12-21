import { colores, crearVideo, cargarVideo, dibujarGrillaDeVideos } from '../estilo.js';

// las 2 placas de popufichas girando, hechas con kicad-visor, v0 rev-a:
// https://piruetas.xyz/kicad-visor-demo/cuatrera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// https://piruetas.xyz/kicad-visor-demo/resistera-v-0-rev-a/video/y-right-cuadrado-rosado.mp4
// (resistera rev-a es la de la serie E12, de 60 resistencias)
// (guardados en videos/ para que la presentacion funcione sin internet)
// mismo formato que las diapos de placas de popusintes y popucompus: un verbo por placa
const placas = [
  [crearVideo('./videos/cuatrera.mp4'), 'conectar'],
  [crearVideo('./videos/resistera.mp4'), 'ordenar'],
];

// diapo de las placas de popufichas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popufichas > placas)
  ruta: ['popufichas', 'placas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    cuatrera: las 10 formas de conectar 4 componentes iguales,
    resistencias o condensadores, en serie y en paralelo
    resistera: ordenar, guardar y aprender a leer resistencias,
    con la leyenda del código de colores
    E12 de 60 resistencias, y E24 de 96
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
    dibujarGrillaDeVideos(p, placas);
  },
};
