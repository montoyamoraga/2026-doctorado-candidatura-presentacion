import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de pregunta
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección hipótesis
const secciones = [
  {
    subtitulo: 'pregunta',
    parametros: [
      ['pregunta', '¿cómo la popusintesíntesis, sintetizar sintetizadores de forma pública, abierta, reparable, legible, asequible y artesanal, genera nuevas estrategias de diseño y fabricación alternativas a las industrias?'],
    ],
  },
  {
    subtitulo: 'hipótesis',
    parametros: [
      ['hipótesis', 'hacerlo de forma popular permite popularizar la producción de ruidos y conocimientos técnicos, y favorece la autonomía tecnológica en polos de baja productividad electrónica y computacional'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de pregunta
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > pregunta)
  ruta: ['pregunta'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    pregunta completa:
    ¿cómo la popusintesíntesis, entendida como una práctica artística
    que consiste en sintetizar sintetizadores de forma pública, abierta,
    reparable, legible, asequible y artesanal,
    genera nuevas estrategias de diseño y de fabricación alternativas a las industrias,
    orientadas a popularizar la producción de ruidos y conocimientos técnicos,
    y a favorecer la autonomía tecnológica en polos tradicionalmente considerados
    de baja productividad electrónica y computacional?

    hipótesis: la popusintesíntesis es una insistencia en la luthería
    de instrumentos electrónicos y computacionales para emitir ruidos
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
