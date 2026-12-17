import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de bote
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'bote',
    parametros: [
      ['descripción', 'carcasa eurorack de 40 HP'],
      ['oshwa', 'CL000013'],
      ['detalles', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de bote
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > carcasa > bote)
  ruta: ['carcasa', 'bote'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
