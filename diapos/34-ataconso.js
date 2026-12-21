import { colores, dibujarApilado, crearVideo, cargarVideo, dibujarVideo, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// video de ataconso girando, hecho con kicad-visor, rev-b:
// https://piruetas.xyz/kicad-visor-demo/ataconso-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/ataconso.mp4');

// el escenario: cuadro del segundo 19 de la historia de instagram de @misappvv,
// 19 de diciembre de 2026, recortado en cuadrado (480 x 480, desde x 200, y 540 del video de 720 x 1280)
// detras del bajista, el amplificador; a la izquierda del parlante chico,
// los cables conectados al sintetizador: se marcan con un circulo rosado
const escenario = crearGaleria([['./imagenes/ataconso/escenario.jpg', 'escenario']]);
// centro y radio del circulo, relativos al lado de la foto
const marca = { x: 255 / 480, y: 240 / 480, radio: 40 / 480 };

// parametros de la diapo, apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['trayectoria', ['desde la mesa', 'al escenario']],
  ['cliente', 'a favor del loco'],
  ['razón', 'marcelo bielsa'],
];

// diapo de ataconso
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: feria > ataconso)
  ruta: ['feria', 'ataconso'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    ataconso: de la mesa de la feria al escenario
    la banda a favor del loco compró ataconso en nuestra mesa
    y tocó con ellos en su concierto, en la misma feria a pulso
    la razón: marcelo bielsa
    ataconso: generador de tonos escalonados, al estilo de la atari punk console
    dos NE555: uno astable que dispara a uno monoestable
    rev-b fabricada entre agosto y septiembre de 2026, y funcionó
    rev-c en desarrollo, en formato eurorack
    la foto: historia de instagram de @misappvv, el concierto en la feria;
    en rosado, los cables conectados al sintetizador, junto al parlante chico
    docs: piruetas.xyz/ataconso
  `,

  // empezar a cargar el video y la foto
  cargar(p) {
    cargarVideo(p, video);
    cargarGaleria(p, escenario);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto a la izquierda, apilado
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 30 * p.width / 100, 82 * p.height / 100);
    // a la derecha: el render de ataconso y el escenario, dos cuadrados del mismo lado,
    // lo mas grandes que caben entre el texto y el borde, con su pie debajo
    const separacion = 2 * p.width / 100;
    const altoTexto = 5 * p.height / 100;
    const anchoDisponible = 48 * p.width / 100;
    const lado = Math.min(55 * p.height / 100, (anchoDisponible - separacion) / 2);
    const yArriba = 12 * p.height / 100 + (82 * p.height / 100 - lado - altoTexto) / 2;
    const xEscenario = 90 * p.width / 100 - lado;
    const xRender = xEscenario - separacion - lado;
    dibujarVideo(p, video, xRender, yArriba, lado, lado);
    dibujarFoto(p, escenario, xEscenario, yArriba, lado, lado);
    // circulo rosado que late sobre los cables del sintetizador
    const latido = 1 + 0.12 * Math.sin(t * 4);
    p.noFill();
    p.stroke(...colores.rosado);
    p.strokeWeight(4);
    p.circle(xEscenario + marca.x * lado, yArriba + marca.y * lado, 2 * marca.radio * lado * latido);
    p.noStroke();
    p.textSize(16);
    p.textAlign(p.CENTER, p.CENTER);
    p.fill(...colores.gris);
    p.text('modelo 3d', xRender + lado / 2, yArriba + lado + altoTexto / 2);
    p.text('@misappvv', xEscenario + lado / 2, yArriba + lado + altoTexto / 2);
  },
};
