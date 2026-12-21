import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// video de chufebu girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/chufebu-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/chufebu.mp4');

// foto de la placa fabricada
const foto = crearGaleria([['./imagenes/chufebu/chufebu.jpg', 'fabricada']]);

// parametros de la diapo (precio y oshwa en verde: cumplen los criterios de asequible y abierto), apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
// oshwa uid: el de la revision actual, rev-b
const parametros = [
  ['función', 'bus de alimentación'],
  ['precio vs mercado', { segmentos: [['10.000', colores.verde], [' vs 30.000 CLP', colores.blanco]] }],
  ['oshwa', { texto: 'CL000012', color: colores.verde }],
];

// diapo de chufebu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > alimentación y caja > chufebu)
  ruta: ['alimentación y caja', 'chufebu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufebu: 5 conectores en bus, cualquiera sirve de entrada
    reparte la energía de chufe a 4 módulos
    además de los rieles, lleva CV y GATE en bus
    sin componentes activos: la placa más simple del sistema
    certificada por OSHWA
    placa 100 × 40 mm, 5 headers eurorack de 16 pines
    kicad 10, solo bibliotecas estándar
    oshwa rev-a CL000010, rev-b CL000012
    mi primer proyecto certificado por oshwa, el décimo de chile
    un bus similar en el mercado cuesta unos 30.000 CLP
    docs: piruetas.xyz/chufebu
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
    // texto a la izquierda, apilado, mismo tamano que bote, atenu y suma
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // a la derecha: video del modelo 3d y foto de la placa fabricada, lado a lado
    dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
