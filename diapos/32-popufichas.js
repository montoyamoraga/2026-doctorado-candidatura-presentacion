import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popufichas
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'popufichas',
    parametros: [
      ['cuatrera', 'las 10 formas de conectar 4 componentes iguales'],
      ['resistera', 'ordenar y aprender a leer resistencias'],
      ['estado', 'v0.1 rev-a, sin fabricar'],
      ['docs', 'piruetas.xyz/popufichas'],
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
    cuatrera: armar y medir con el multímetro, con la fórmula en la serigrafía
    resistera: cada resistencia en su lugar, con pads de prueba y leyenda del código de colores
    gerbers generados
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
