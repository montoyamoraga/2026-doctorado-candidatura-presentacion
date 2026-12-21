import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto } from '../estilo.js';

// video de ataconso girando, hecho con kicad-visor, rev-b:
// https://piruetas.xyz/kicad-visor-demo/ataconso-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/ataconso.mp4');

// foto de la feria: todavia no existe, poner el archivo en esa ruta
// mientras no exista, la diapo muestra solo el video, grande
const foto = crearGaleria([['./imagenes/ataconso/ataconso.jpg', 'feria']]);

// parametros de la diapo, apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['descripción', 'generador de tonos con dos 555'],
  ['primera feria', ['sábado 19 de diciembre', '4 vendidos', 'una banda tocó con ellos']],
  ['docs', 'piruetas.xyz/ataconso'],
];

// diapo de ataconso
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: feria > ataconso)
  ruta: ['feria', 'ataconso'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    una novedad de esta semana, antes de cerrar:
    este sábado fui a mi primera feria como empresa, piruetas
    vendimos 4 ataconso, y una banda tocó con ellos
    ataconso: generador de tonos escalonados, al estilo de la atari punk console
    dos NE555: uno astable que dispara a uno monoestable
    rev-b fabricada entre agosto y septiembre de 2026, y funcionó
    rev-c en desarrollo, en formato eurorack
    es la popusintesíntesis en la calle: en una feria, en manos de una banda
  `,

  // empezar a cargar el video y la foto
  cargar(p) {
    cargarVideo(p, video);
    cargarGaleria(p, foto);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto a la izquierda, apilado, mismo tamano que las otras placas
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // a la derecha: video del modelo 3d, y la foto de la feria cuando exista
    dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
