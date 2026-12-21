import { colores, crearGaleria, cargarGaleria, dibujarFoto, dibujarTextoEnBloques } from '../estilo.js';

// diapo de cita de tatsuya takahashi, como la diapo de peter blasser:
// la cita a la izquierda, partida en lineas, la fuente abajo en gris,
// y una foto a la derecha
// "the people's synth" va en verde, como lo popular (popu)
// fuente: kirn 2017, cdm (create digital music), 20 de febrero de 2017
// (la cita va en ingles, como en el original; la cita completa va en las notas)
const gris = colores.gris;
const verde = colores.verde;

const bloques = [
  [
    '"Like Volkswagen',
    'the people\u2019s car,',
    'the volcas are',
    ['the people\u2019s synth."', verde],
  ],
  [
    ['# tatsuya takahashi, 2017', gris],
  ],
];

// foto que acompaña la cita
// (falta agregarla en imagenes/takahashi/; mientras no exista, la diapo muestra solo la cita)
const galeria = crearGaleria([
  ['./imagenes/takahashi/takahashi.jpg', 'tatsuya takahashi'],
]);

// diapo de tatsuya takahashi
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu > tatsuya takahashi)
  ruta: ['popusintesíntesis', 'popu', 'tatsuya takahashi'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    diseñador de sintetizadores
    ingeniero jefe de sintetizadores análogos en korg, 2010 a 2017
    serie volca: de Volk, "la gente", como volkswagen, el auto del pueblo
    celebró que los volca fueran el primer sintetizador de infancias aprendiendo música
    lo popular no termina en la compra:
    esquemáticos del monotron publicados, serigrafías que invitan a soldar
    tomo lo asequible y masivo, me distancio de lo corporativo:
    un instrumento asequible que sigue siendo caja negra no es suficientemente popular
    cita completa: "The name volca comes from the German word Volk: the people or crowd.
    Like Volkswagen the people’s car, the volcas are the people’s synth.
    I have fond memories of meeting Mike Banks and being told how the volcas
    reached poverty-stricken youths in Detroit. That manufacturers have to take
    responsibility for the social implications of putting out gear."
    fuente: peter kirn, cdm (create digital music), 2017-02-20
  `,

  // cargar la foto al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // cita a la izquierda, foto a la derecha, como en la diapo de peter blasser
    dibujarTextoEnBloques(p, bloques, { x: 10 * p.width / 100, ancho: 35 * p.width / 100 });
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
