import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de peter blasser
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'peter blasser',
    parametros: [
      ['relación', 'tomo su neologismo: el valor de la obra está en diseñar y fabricar el sintetizador'],
    ],
  },
  {
    subtitulo: 'cita',
    parametros: [
      ['texto', 'I thus submit my activities in synthesis of synthesizers, “synthesynthesis,” as the primary thesis herein.'],
      ['fuente', 'blasser 2005, p. 41'],
      ['bibliografía', 'piruetas.xyz/popusintesintesis/#bibliografia'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de peter blasser
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > sintesíntesis > peter blasser)
  ruta: ['popusintesíntesis', 'sintesíntesis', 'peter blasser'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    artista, luthier y empresario estadounidense, radicado en berlín
    familias de sintetizadores: ciat-lonbarde, shbobo, ieaskul f. mobenthey, tocante
    respuesta crítica a la industria que empaqueta circuitos como cajas negras
    celebra las soldaduras, los aserrines, las imperfecciones
    publica circuitos, los vuelve instalaciones,
    luego productos artesanales, luego productos industriales
    evita capacitores electrolíticos, que expiran entre 20 y 40 años
    hoy con darrin wiener en patch point, berlín, con taller de madera en portugal
    fuente completa: stores at the mall, tesis de magíster en música,
    wesleyan university, 2005, p. 41, nota al pie 24
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
