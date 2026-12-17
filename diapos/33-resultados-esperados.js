import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de resultados esperados
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección presentación del proyecto
const secciones = [
  {
    subtitulo: 'resultados esperados',
    parametros: [
      ['marco', 'marco conceptual de la popusintesíntesis'],
      ['módulos', 'módulos electrónicos abiertos'],
      ['bibliotecas', 'bibliotecas computacionales'],
      ['manuales', 'manuales de uso y reparación'],
      ['estrategias', 'estrategias de documentación y enseñanza'],
      ['objetivo', 'disminuir barreras de acceso al conocimiento técnico'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de resultados esperados
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > resultados esperados)
  ruta: ['resultados esperados'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    un nuevo marco conceptual para comprender y fomentar
    la síntesis popular de sintetizadores
    módulos, bibliotecas, manuales y estrategias metodológicas
    que faciliten la creación de nuevos sintetizadores
    disminuir barreras de acceso al conocimiento técnico,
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
