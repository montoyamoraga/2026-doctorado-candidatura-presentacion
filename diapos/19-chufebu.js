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
      ['líneas', ['+12 V', '-12 V', '+5 V', 'CV', 'GATE'], 'vertical'],
      ['precio', '10.000 CLP'],
      ['docs', 'piruetas.xyz/chufebu'],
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
    chufebu: 5 conectores en bus, cualquiera sirve de entrada
    reparte la energía de chufe a 4 módulos
    además de los rieles, lleva CV y GATE en bus
    sin componentes activos: la placa más simple del sistema
    certificada por OSHWA
    placa 100 × 40 mm, 5 headers eurorack de 16 pines
    kicad 10, solo bibliotecas estándar
    oshwa rev-a CL000010, rev-b CL000012
    mi primer proyecto certificado por oshwa, el décimo de chile
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
