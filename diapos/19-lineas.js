import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de lineas
// las seis lineas de popusintesíntesis, como en el sitio:
// https://piruetas.xyz/popusintesintesis/
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'popusintesíntesis, seis líneas de fuente abierta',
    parametros: [
      ['popusintes', 'sintetizadores eurorack'],
      ['popucompus', 'placas de computación y microcontroladores'],
      ['popubiblios', 'bibliotecas de código para microcontroladores'],
      ['popufichas', 'placas para aprender electrónica'],
      ['popuparlas', 'amplificadores para parlantes'],
      ['popudocus', 'herramientas para documentar lo anterior'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de lineas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > líneas)
  ruta: ['líneas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popusintesíntesis son seis líneas paralelas de hardware y software de fuente abierta de piruetas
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
    dibujarBloque(p, lineas);
  },
};
