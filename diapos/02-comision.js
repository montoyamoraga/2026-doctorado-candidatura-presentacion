import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de comision
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [rol, persona]
const secciones = [
  {
    subtitulo: 'comisión',
    parametros: [
      ['guiatura', 'cynthia shuffer'],
    ],
  },
];

// evaluadores, uno por linea
// (agregar aqui mas personas)
const evaluadores = [
  'felipe cussen',
  'josé santos herceg',
  'carolina espinoza',
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # comisión
// guiatura = "cynthia shuffer"
// evaluadores = [
//     "felipe cussen",
//     "josé santos herceg",
//     "carolina espinoza",
// ]
const lineas = [
  ...lineasDeSecciones(secciones),
  [['evaluadores', colores.rosado], [' = ', colores.rosado], ['[', colores.blanco]],
  ...evaluadores.map((persona) => [['    "' + persona + '",', colores.blanco]]),
  [[']', colores.blanco]],
];

// diapo de comision
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > comisión)
  ruta: ['comisión'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
