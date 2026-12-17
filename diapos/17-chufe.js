import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de chufe
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/chufe
const secciones = [
  {
    subtitulo: 'chufe',
    parametros: [
      ['descripción', 'fuente de alimentación eurorack'],
      ['entrada', '9 a 15 V DC por jack, con protección contra polaridad inversa'],
      ['salidas', ['+12 V', '-12 V', '+5 V']],
      ['conversión', 'convertidor DC-DC aislado de 20 W y regulador lineal L7805'],
      ['conectores', '2 headers eurorack de 16 pines'],
      ['placa', '50 × 65 mm, 2 capas'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', ['rev-a CL000011', 'rev-b CL000014']],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/chufe'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufe)
  ruta: ['fuentes de poder', 'chufe'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufe: la fuente de alimentación del sistema
    de 9 a 15 V de un adaptador común a +12 V, -12 V y +5 V
    convertidor DC-DC aislado para ±12 V, regulador L7805 para +5 V
    dos revisiones fabricadas y probadas, certificada por OSHWA
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
