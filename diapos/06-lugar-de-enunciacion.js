import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de lugar de enunciación
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección lugar de enunciación
const secciones = [
  {
    subtitulo: 'lugar de enunciación',
    parametros: [
      ['lugar', 'chile'],
      ['año', '2026'],
      ['taller', 'el computador'],
      ['fabricante', 'internet'],
    ],
  },
  {
    // el subindice _ec dice electronico y computacional
    subtitulo: 'ec: electrónico y computacional',
    parametros: [
      ['consumo_ec', 'alto'],
      ['producción_ec', 'bajo'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de lugar de enunciación
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > lugar de enunciación)
  ruta: ['lugar de enunciación'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chile 2026: alto consumo y baja producción electrónica y computacional
    muy pocas personas han logrado producir sintetizadores,
    y muchas de ellas emigraron para desarrollar su práctica
    el computador como taller, internet como fabricante:
    talleres unipersonales con fabricación distribuida en china y estados unidos
    capa autoral: los sintetizadores profesionales que uso me inspiran,
    pero su costo me impide compartirlos con más artistas y estudiantes
    este lugar de enunciación es como una PCB:
    muchas capas, sustratos, aislantes, cortocircuitos, islas, vías y tierras
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
