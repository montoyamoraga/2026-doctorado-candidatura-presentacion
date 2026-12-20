import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de tatsuya takahashi
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'tatsuya takahashi',
    parametros: [
      ['descripción', 'ingeniero jefe de sintetizadores análogos en korg, 2010–2017, creador de la serie volca'],
      ['relación', 'tomo lo asequible y masivo, me distancio de lo corporativo y de la caja negra'],
    ],
  },
  {
    // fuente: https://cdm.link/2017/02/visionary-tatsuya-takahashi-leaving-korg-huge-legacy/
    // la cita es de la carta de despedida de takahashi (firmada "tats"),
    // publicada en facebook y reproducida en el articulo
    subtitulo: 'cita',
    parametros: [
      ['texto', 'The name volca comes from the German word Volk: “the people” or “crowd”. Like Volkswagen “the people’s car”, the volcas are “the people’s synth”. I have fond memories of meeting Mike Banks and being told how the volcas reached poverty-stricken youths in Detroit. That manufacturers have to take responsibility for the social implications of putting out gear.'],
      ['fuente', 'visionary tatsuya takahashi leaves a huge legacy as he departs korg'],
      ['autor', 'peter kirn'],
      ['sitio', 'cdm (create digital music)'],
      ['fecha', '2017-02-20'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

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
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
