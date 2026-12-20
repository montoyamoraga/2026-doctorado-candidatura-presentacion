import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de modulos
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'atenu',
    parametros: [
      ['descripción', 'atenuador pasivo doble eurorack'],
    ],
  },
  {
    subtitulo: 'suma',
    parametros: [
      ['descripción', 'mezclador de 3 canales a 1 eurorack'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # atenu
// descripción = "atenuador pasivo doble eurorack"
//
// # suma
// descripción = "mezclador de 3 canales a 1 eurorack"
const lineas = lineasDeSecciones(secciones);

// diapo de modulos
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos)
  ruta: ['módulos'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    dos módulos para procesar señales, alimentados por chufe y chufebu
    atenu: dos atenuadores pasivos, sin alimentación
    suma: mezclador de 3 entradas a 1 salida, con un TL072
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
