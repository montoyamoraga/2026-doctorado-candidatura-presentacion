import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// video de bote cambiando de revision, de rev-a a rev-e (25 s, 5 s cada una)
// animacion 3d de bernardita, del final de su portafolio:
// https://bernardita-jesus.github.io/portafolio/proyectos/cajas-y-paneles-popusintesis.html
// exportada a video cuadro a cuadro desde su modelo bote-linea-temporal.glb,
// con la misma camara y el fondo rosado de los videos de kicad-visor
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/bote.mp4');

// foto de la caja fabricada
// (guardada en imagenes/ para que la presentacion funcione sin internet)
const foto = crearGaleria([['./imagenes/bote/bote.jpg', 'fabricada']]);

// parametros de la diapo (precio y oshwa en verde: cumplen los criterios de asequible y abierto), apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['función', 'carcasa impresa en 3D'],
  ['precio vs mercado', { segmentos: [['7.000', colores.verde], [' vs 80.000 CLP', colores.blanco]] }],
  ['oshwa', { texto: 'CL000013', color: colores.verde }],
];

// diapo de bote
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > alimentación y caja > bote)
  ruta: ['alimentación y caja', 'bote'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    bote: la carcasa, imprimible en 3D sin soportes.
    aloja a chufe, chufebu y los módulos.
    6 revisiones en dos meses: cada impresión es un prototipo.
    7.000 CLP, contra unos 80.000 en el mercado:
    la impresora automatiza el trabajo.
    la animación de las revisiones es de bernardita, en su práctica en piruetas.

    --- para preguntas
    carcasa eurorack de 40 HP, aloja módulos 3U
    diseñada en openscad, con constantes compartidas en popusintes-cajas-paneles
    postes en el piso para atornillar chufe y chufebu,
    agujeros en las paredes para pasar los cables de poder
    tornillos M3 que se atornillan con los dedos, sin herramientas
    más barata que chufebu (10.000 CLP), porque chufebu se suelda a mano
    medidas 207.6 × 132.8 × 64.4 mm, 60 mm de profundidad útil
    revisiones: v0.1 rev-a a rev-e y v1.0 rev-a, octubre y noviembre 2026
    oshwa CL000013, licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    docs: piruetas.xyz/bote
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
    // texto a la izquierda, apilado, mismo tamano que atenu y suma
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // a la derecha: video del modelo 3d y foto de la caja fabricada, lado a lado
    dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
