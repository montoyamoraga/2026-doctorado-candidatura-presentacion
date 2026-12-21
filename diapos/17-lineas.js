import { colores, dibujarTextoEnBloques } from '../estilo.js';

// diapo de lineas: las seis lineas de popusintesíntesis, como en el sitio:
// https://piruetas.xyz/popusintesintesis/
// muestra que las seis lineas salen de la misma practica:
// el prefijo popu en verde se repite en columna (lo popular es la raiz comun),
// y cambia solo lo que se fabrica (el sufijo, en rosado: todo se hace para la sintesíntesis)
const blanco = colores.blanco;
const verde = colores.verde;
const rosado = colores.rosado;

// ancho de la columna del nombre, en caracteres (la fuente es monoespaciada)
const anchoColumna = 13;
// todos los sufijos en rosado, porque todas las lineas se hacen para la sintesíntesis
const linea = (sufijo, descripcion) => [
  ['popu', verde],
  [sufijo.padEnd(anchoColumna - 4), rosado],
  [descripcion, blanco],
];

const bloques = [
  [
    [['la ', blanco], ['popu', verde], ['sintesíntesis', rosado], [', en la práctica:', blanco]],
  ],
  [
    linea('sintes', 'sintetizadores eurorack'),
    linea('compus', 'placas de computación'),
    linea('biblios', 'bibliotecas de código'),
    linea('fichas', 'placas para aprender'),
    linea('parlas', 'amplificadores'),
    linea('docus', 'documentación'),
  ],
];

// diapo de lineas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > líneas)
  ruta: ['líneas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    estas seis líneas son lo que resulta de practicar la popusintesíntesis
    mismo prefijo, popu: la misma forma popular de diseñar y fabricar
    cambia solo lo que se fabrica
    seis líneas paralelas de hardware y software de fuente abierta de piruetas
    popusintes, sintetizadores eurorack
    popucompus, placas de computación y microcontroladores
    popubiblios, bibliotecas de código para microcontroladores
    popufichas, placas para aprender electrónica en el aula
    popuparlas, amplificadores para parlantes
    popudocus, herramientas para documentar lo anterior
    docs: piruetas.xyz/popusintesintesis
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
