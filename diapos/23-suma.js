import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// video de suma girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/suma-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/suma.mp4');

// foto de la placa fabricada, la primera de la tienda:
// https://piruetasxyz.myshopify.com/products/suma
const foto = crearGaleria([['./imagenes/suma/suma.jpg', 'fabricada']]);

// parametros de la diapo (precio y oshwa en verde: cumplen los criterios de asequible y abierto), apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['función', 'mezcla de 3 canales a 1'],
  ['precio vs mercado', { segmentos: [['30.000', colores.verde], [' vs 90.000 CLP', colores.blanco]] }],
  ['oshwa', { texto: 'CL000016', color: colores.verde }],
];

// diapo de suma
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > suma)
  ruta: ['módulos', 'suma'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    suma: mezcla 3 entradas en 1 salida, con un TL072
    rev-a no funcionó: errores en las huellas, no en el esquemático
    la simulación spice reproduce la falla, y rev-b la corrige
    método: simular antes de fabricar, y documentar los errores en público
    alimentación por header eurorack de 10 pines, ±12 V, con protección
    placa 25 × 100 mm, 2 capas
    kicad 10 con simulación spice, oshwa CL000016
    un mezclador similar en el mercado cuesta unos 90.000 CLP
    docs: piruetas.xyz/suma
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
