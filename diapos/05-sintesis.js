import { colores, lineasDeSecciones, dibujarBloque, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando síntesis
const partes = [
  ['popusinte', false],
  ['síntesis', true],
];

// secciones de la diapo de síntesis
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas parametros)
const secciones = [
  {
    subtitulo: 'síntesis',
    parametros: [
      ['descripción', '...'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # síntesis
// descripción = "..."
const lineas = lineasDeSecciones(secciones);

// diapo de síntesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > síntesis)
  ruta: ['popusintesíntesis', 'síntesis'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    síntesis viene del griego σύν (con, en conjunto) y θέσις (posición, poner)
    poner juntas distintas partes para componer un todo
    también resuena como resumen, artificial, suma, integración
    desde el siglo XX, síntesis sonora: crear sonidos desde fuentes no acústicas
    dos escuelas: musique concrète en francia, elektronische musik en alemania
    freire: la síntesis cultural es lo opuesto a la invasión cultural
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // palabra grande arriba
    dibujarResaltado(p, partes, 40 * p.height / 100);

    // parametros debajo
    dibujarBloque(p, lineas, 50 * p.height / 100);
  },
};
