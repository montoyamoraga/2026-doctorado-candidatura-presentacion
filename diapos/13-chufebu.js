import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de chufebu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/chufebu
const secciones = [
  {
    subtitulo: 'chufebu',
    parametros: [
      ['descripción', 'bus de alimentación eurorack'],
      ['entrada', 'chufe, u otra fuente eurorack'],
      ['líneas', ['+12 V', '-12 V', '+5 V', 'CV', 'GATE']],
      ['conectores', '5 headers eurorack de 16 pines en bus'],
      ['placa', '100 × 40 mm, 2 capas'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10, solo bibliotecas estándar'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', ['rev-a CL000010', 'rev-b CL000012']],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/chufebu'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de chufebu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufebu)
  ruta: ['fuentes de poder', 'chufebu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufebu reparte la energía de chufe a los módulos
    5 headers eurorack de 16 pines, todos conectados en bus
    además de +12 V, -12 V y +5 V, también lleva CV y GATE en bus
    sin componentes activos: solo headers y pistas, la placa más simple del sistema

    dos revisiones, las dos fabricadas y probadas:
    rev-a en octubre, con 5 conectores molex KK-396
    rev-b en noviembre, sin los molex, placa de 100 × 40 mm con 4 agujeros M3

    hardware abierto: CERN-OHL-P-2.0, documentación CC-BY-SA-4.0
    certificado por OSHWA: rev-a CL000010, rev-b CL000012
    solo usa bibliotecas estándar de kicad: se abre sin instalar nada

    créditos: matías serrano revisó esquemático y PCB
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
