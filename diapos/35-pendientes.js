import { colores, dibujarApilado } from '../estilo.js';

// diapo de pendientes: lo que queda por hacer despues del examen
// popusintes en verde y rosado, como en el resto de la presentacion
const parametros = [
  ['pendientes', [
    'detalles de documentación',
    { segmentos: [['popu', colores.verde], ['sintes', colores.rosado], [' en concierto', colores.blanco]] },
  ]],
  ['concierto', ['ruido de patio', 'museo de arte contemporáneo, santiago, chile', 'sábado 09 enero 2027']],
];

// diapo de pendientes
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto resultados: pendientes)
  ruta: ['pendientes'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    pendientes:
    detalles de documentación de las placas
    y usar popusintes en concierto: ruido de patio,
    en el museo de arte contemporáneo, santiago, el sábado 09 de enero de 2027
    llevar la popusintesíntesis del taller al escenario
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto apilado, del mismo tamano que en las otras diapos, con espacio negativo a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 15 * p.height / 100, 40 * p.width / 100, 75 * p.height / 100);
  },
};
