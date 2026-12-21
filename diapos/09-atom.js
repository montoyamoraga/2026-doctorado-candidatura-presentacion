import { colores, dibujarTextoEnBloques } from '../estilo.js';

// diapo de cita de atom, justo despues de la de freire
// fuente: atom, síntesis: reflexiones sobre la creatividad,
// caja negra editora, 2026, p. 95
// la cita va partida en lineas y bloques, como la pregunta,
// para que los espacios en blanco hagan los destacados
// la relacion con las maquinas va en rosado (sintetizar sintetizadores)
const gris = colores.gris;
const rosado = colores.rosado;

const bloques = [
  [
    '"cuando uso instrumentos,',
    'sintetizadores y computadoras,',
    ['estoy creando una relación con las máquinas.', rosado],
  ],
  [
    'las uso, las entiendo,',
    'las hago parte de mi fisiología y psicología',
    'para pensar junto con su arquitectura,',
    'desde el interior."',
  ],
  [['# atom, síntesis, 2026, p. 95', gris]],
];

export default {
  // ruta para las migas de pan arriba de la diapo
  ruta: ['popusintesíntesis', 'atom'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    de la síntesis cultural a la síntesis sonora

    atom, uwe schmidt, músico alemán que vive en santiago desde 1997
    síntesis: reflexiones sobre la creatividad, caja negra, 2026

    (leer la cita)

    atom piensa con las máquinas desde el interior, usándolas
    la popusintesíntesis da un paso más: construirlas
    sintetizar sintetizadores es abrir la caja negra
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
