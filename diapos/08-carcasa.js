import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de carcasa
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'bote',
    parametros: [
      ['descripción', 'carcasa eurorack de 40 HP'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # bote
// descripción = "carcasa eurorack de 40 HP"
const lineas = lineasDeSecciones(secciones);

// diapo de carcasa
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > carcasa)
  ruta: ['carcasa'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
