import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de bote
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'bote',
    parametros: [
      ['descripción', 'carcasa eurorack de 40 HP'],
      ['oshwa', 'CL000013'],
      ['fabricación', 'impresión 3D sin soportes, diseñada en openscad'],
      ['medidas', '207.6 × 132.8 × 64.4 mm, 60 mm de profundidad útil'],
      ['precio', '7.000 CLP a la venta'],
      ['aloja', ['chufe', 'chufebu', 'módulos 3U']],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['revisiones', ['v0.1 rev-a a rev-e, octubre y noviembre 2026', 'v1.0 rev-a, noviembre 2026']],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de bote
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > carcasa > bote)
  ruta: ['carcasa', 'bote'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    bote: carcasa eurorack de 40 HP, imprimible en 3D sin soportes
    diseñada en openscad, con constantes compartidas en popusintes-cajas-paneles
    postes en el piso para atornillar chufe y chufebu,
    agujeros en las paredes para pasar los cables de poder
    6 revisiones en dos meses: cada impresión es un prototipo
    se vende a 7.000 CLP: más barata que chufebu (10.000 CLP),
    porque la impresora automatiza el trabajo, y chufebu se suelda a mano
    tornillos M3 que se atornillan con los dedos, sin herramientas
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
