import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de evaluación
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: '[chufe, chufebu, atenu, suma]',
    parametros: [
      ['costo', ['~20 USD', '...', '...', '...']],
      ['apertura', ['oshwa', 'oshwa', 'oshwa', 'oshwa']],
      ['idioma', ['español', 'español', 'español', 'español']],
      ['reparabilidad', ['smd y tht', 'solo tht, sin componentes activos', 'solo tht, pasivo', 'smd y tht']],
      ['experimentación', ['infraestructura', 'infraestructura, con CV y GATE en bus', 'atenúa audio y control', 'mezcla audio y control']],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de evaluación
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > placas > evaluación)
  ruta: ['placas', 'evaluación'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    los criterios de lo popular aplicados a las 4 placas
    cada fila es un criterio, cada columna una placa
    las 4 están certificadas por oshwa, con licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    documentación en piruetas.xyz
    no es aprobar o reprobar: es la bitácora de qué barreras bajaron
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
