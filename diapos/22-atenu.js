import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// video de atenu girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/atenu-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/atenu.mp4');

// foto de la placa fabricada, la primera de la tienda:
// https://piruetasxyz.myshopify.com/products/atenu-modulo
const foto = crearGaleria([['./imagenes/atenu/atenu.jpg', 'fabricada']]);

// parametros de la diapo (precio y oshwa en verde: cumplen los criterios de asequible y abierto), apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['función', 'atenuación pasiva doble'],
  ['precio vs mercado', { segmentos: [['20.000', colores.verde], [' vs 45.000 CLP', colores.blanco]] }],
  ['oshwa', { texto: 'CL000015', color: colores.verde }],
];

// diapo de atenu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > atenu)
  ruta: ['módulos', 'atenu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    dos módulos para procesar señales, alimentados por chufe y chufebu

    atenu: dos atenuadores pasivos, sin alimentación
    cada potenciómetro es un divisor de voltaje: ganancia entre 0 y 1
    rev-a tenía los potenciómetros al revés, por un error de huella
    lo corregí en rev-b y lo verifiqué con simulación spice
    potenciómetros B100k de 9 mm, jacks mono de 3.5 mm tipo thonkiconn
    placa 25 × 90 mm, solo THT, panel de 5 HP en openscad
    kicad 10 con simulación spice, oshwa CL000015
    precio: más trabajo, lleva panel y más soldadura
    un atenuador similar en el mercado cuesta unos 45.000 CLP
    docs: piruetas.xyz/atenu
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
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'sintes');
    // texto a la izquierda, apilado y lo mas grande que cabe
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // a la derecha: video del modelo 3d y foto de la placa fabricada, lado a lado
    dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
