import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popufichas
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'popufichas',
    parametros: [
      ['descripción', 'colección de placas y productos en desarrollo'],
      ['placas', ['cuatrera', 'resistera']],
    ],
  },
  {
    subtitulo: 'cuatrera',
    parametros: [
      ['descripción', 'las 10 formas de conectar 4 componentes iguales en serie y en paralelo'],
      ['uso', 'armar y medir con el multímetro, con la fórmula en la serigrafía'],
    ],
  },
  {
    subtitulo: 'resistera',
    parametros: [
      ['descripción', 'ordenar, guardar y aprender a leer resistencias THT'],
      ['uso', 'cada resistencia en su lugar, con pads de prueba y leyenda del código de colores'],
    ],
  },
  {
    subtitulo: 'estado',
    parametros: [
      ['revisión', 'v0.1 rev-a, gerbers generados'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de popufichas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > derivados > popufichas)
  ruta: ['derivados', 'popufichas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popufichas: colección de placas y productos en desarrollo
    placas para el aula, para aprender electrónica midiendo y ordenando
    cuatrera: con 4 componentes iguales hay exactamente 10 circuitos serie-paralelo,
    y la placa los tiene todos; resistencias y condensadores se comportan al revés
    resistera: guardar resistencias es también aprender a leerlas
    ambas en v0.1 rev-a, con gerbers generados, aún sin fabricar
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
