import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de atenu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/atenu
const secciones = [
  {
    subtitulo: 'atenu',
    parametros: [
      ['descripción', 'atenuador pasivo doble eurorack'],
      ['canales', '2 independientes: entrada, potenciómetro y salida'],
      ['potenciómetros', 'lineales B100k de 9 mm, como divisor de voltaje'],
      ['jacks', 'mono de 3.5 mm, tipo thonkiconn'],
      ['alimentación', 'ninguna, es pasivo'],
      ['placa', '25 × 90 mm, 2 capas, solo THT'],
      ['panel', '5 HP, en openscad'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10, con simulación spice'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', 'CL000015'],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/atenu'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de atenu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > atenu)
  ruta: ['módulos', 'atenu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    atenu es el módulo más simple: dos atenuadores pasivos
    cada canal: entrada, potenciómetro y salida
    el potenciómetro es un divisor de voltaje: entrada en un extremo, GND en el otro, salida en el cursor
    solo atenúa, ganancia entre 0 y 1: no amplifica ni invierte
    no necesita alimentación
    sin cable en la entrada, la salida queda en 0 V (switch a GND en el jack)

    rev-a (octubre): funcionó, pero los potenciómetros quedaron al revés
    el esquemático estaba bien, el error era la huella: pads 1 y 3 intercambiados
    es el mismo error que tuvo suma rev-a
    rev-b (noviembre): huella propia corregida, y simulación spice en kicad

    simulación: con los potenciómetros en 0.75 y 0.25,
    salen 3.16 V y 1.05 V de pico para 5 V de entrada

    panel de 5 HP hecho en openscad, con módulos compartidos de popusintes
    hardware abierto: CERN-OHL-P-2.0, panel y documentación CC-BY-SA-4.0
    certificado por OSHWA (CL000015)
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
