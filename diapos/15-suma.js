import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de suma
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/suma
const secciones = [
  {
    subtitulo: 'suma',
    parametros: [
      ['descripción', 'mezclador de 3 canales a 1 eurorack'],
      ['entradas', '3 jacks de 3.5 mm, cada una con su potenciómetro'],
      ['salida', '1, la suma de las entradas'],
      ['amplificador', 'operacional dual TL072'],
      ['alimentación', 'header eurorack de 10 pines, ±12 V, con protección'],
      ['placa', '25 × 100 mm, 2 capas'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10, con simulación spice'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', 'CL000016'],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/suma'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de suma
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > suma)
  ruta: ['módulos', 'suma'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    suma: mezcla 3 entradas en 1 salida, con un TL072
    rev-a no funcionó: errores en las huellas, no en el esquemático
    la simulación spice reproduce la falla, y rev-b la corrige
    método: simular antes de fabricar, y documentar los errores en público
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
