import { colores, dibujarBloque } from '../estilo.js';

// resultados esperados, uno por linea
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección presentación del proyecto
// (agregar aqui mas resultados)
const resultados = [
  'marco conceptual',
  'módulos electrónicos',
  'bibliotecas computacionales',
  'manuales',
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// resultados = [
//     "marco conceptual",
//     ...
// ]
const lineas = [
  [['resultados', colores.rosado], [' = ', colores.rosado], ['[', colores.blanco]],
  ...resultados.map((resultado) => [['    "' + resultado + '",', colores.blanco]]),
  [[']', colores.blanco]],
];

// diapo de resultados esperados
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > resultados esperados)
  ruta: ['resultados esperados'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    un nuevo marco conceptual para comprender y fomentar
    la síntesis popular de sintetizadores
    módulos, bibliotecas y manuales
    que faciliten la creación de nuevos sintetizadores
    para qué: disminuir barreras de acceso al conocimiento técnico,
    fortalecer prácticas locales de fabricación,
    y ampliar la investigación artística en torno al sonido y el ruido
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
