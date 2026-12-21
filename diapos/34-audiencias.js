import { colores, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarApilado, dibujarFoto, dibujarSegmentos, dibujarVideoSinRecortar, fuentes } from '../estilo.js';

// diapo de sintetizar audiencias: la feria a pulso, de la corporacion cultural usach
// foto (izquierda): produccion en serie de ataconso, placas soldadas en la practica electiva
// del lid, septiembre 2026 (del portafolio de calificacion udp 2026, lid-placas;
// original en 2026-calificacion/evidencia/fotos/2026-09-lid-practica-placas.jpg), 9:16
// video (derecha): historia de instagram de @orquidearadiante, 19 de diciembre de 2026,
// la mesa de piruetas con popusintes; pasada a 540 de ancho y sin sonido en videos/
const foto = crearGaleria([['./imagenes/ataconso/en-serie.jpg', 'fabricación de ataconso']]);
const video = crearVideo('./videos/a-pulso-mesa.mp4');

// titulo: sintetizar en rosado (sintesíntesis), audiencias en verde (lo popular)
const titulo = [['sintetizar', colores.rosado], [' audiencias', colores.verde]];

// parametros apilados a la izquierda
// las lineas popu en verde y rosado, como en el resto de la presentacion
const popu = (sufijo) => ({ segmentos: [['popu', colores.verde], [sufijo, colores.rosado]] });
const parametros = [
  ['feria', ['a pulso', 'corporación cultural usach', 'sábado 19 diciembre 2026']],
  ['en la mesa', [popu('sintes'), popu('fichas'), popu('parlas')]],
  // ventas en verde: llegaron a la gente, evidencia de lo popular
  ['ventas', [
    { texto: '4x ataconso', color: colores.verde },
    { texto: '1x resistera', color: colores.verde },
    { texto: '1x cuatrera', color: colores.verde },
  ]],
];

// diapo de sintetizar audiencias
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto resultados: feria)
  ruta: ['feria', 'a pulso'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    sintetizar audiencias: la popusintesíntesis también necesita público
    el sábado 19 de diciembre fuimos con piruetas a la feria a pulso,
    de la corporación cultural usach
    en la mesa: popusintes, popufichas y popuparlas, para tocar y comprar
    la foto: fabricación de ataconso, placas soldadas en la práctica electiva del lid
    el video: historia de instagram de @orquidearadiante, nuestra mesa en la feria
    el video dice "premio revelación a pulso 2026": es un comentario de la organización,
    que nos llamó la revelación de la feria, no un premio formal
    ventas: 4 ataconso, 1 resistera y 1 cuatrera
  `,

  // cargar la foto y el video al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, foto);
    cargarVideo(p, video);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo arriba a la izquierda
    p.textFont(fuentes.terminal);
    p.textSize(48);
    dibujarSegmentos(p, titulo, 10 * p.width / 100, 20 * p.height / 100);
    // texto a la izquierda, alineado arriba con la foto y el video, hasta el 43% del ancho
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 33 * p.width / 100, 65 * p.height / 100, true);
    // a la derecha, dos cuadros verticales (9:16): la foto y el video, con su pie debajo
    const separacion = 2 * p.width / 100;
    const yArriba = 26 * p.height / 100;
    const altoTexto = 5 * p.height / 100;
    // lo mas grandes que caben: a lo alto, y a lo ancho entre el texto (45%) y el borde (90%),
    // para que no tapen el texto en pantallas menos anchas que 16:9
    const anchoDisponible = 45 * p.width / 100;
    const ancho = Math.min((70 * p.height / 100 - altoTexto) * 9 / 16, (anchoDisponible - separacion) / 2);
    const alto = ancho * 16 / 9;
    const xFoto = 90 * p.width / 100 - 2 * ancho - separacion;
    const xVideo = xFoto + ancho + separacion;
    dibujarFoto(p, foto, xFoto, yArriba, ancho, alto);
    dibujarVideoSinRecortar(p, video, xVideo, yArriba, ancho, alto);
    p.textSize(16);
    p.textAlign(p.CENTER, p.CENTER);
    p.noStroke();
    p.fill(...colores.gris);
    p.text('fabricación de ataconso', xFoto + ancho / 2, yArriba + alto + altoTexto / 2);
    p.text('@orquidearadiante', xVideo + ancho / 2, yArriba + alto + altoTexto / 2);
  },
};
