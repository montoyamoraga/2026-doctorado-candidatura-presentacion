import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de costos
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección trabajo avanzado
const secciones = [
  {
    subtitulo: 'chufe v0.1 rev-a, por placa',
    parametros: [
      ['placa', '1.04 USD'],
      ['componentes', '10.3 USD, soldados de forma automatizada'],
      ['envío', '~1 USD'],
      ['impuestos', '~1500 CLP'],
      ['total', '~20 USD en chile'],
    ],
  },
  {
    subtitulo: 'befaco lunchbus',
    parametros: [
      ['precio', '~80 USD'],
      ['además', ['envío', 'impuestos', 'un mes de espera']],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de costos
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > placas > costos)
  ruta: ['placas', 'costos'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufe soldada: unos 20 USD en chile
    una fuente eurorack comercial equivalente: unos 80 USD, más envío e impuestos,
    y un mes de espera desde thonk en inglaterra, sin distribuidor en chile
    los 80 USD calzan con: ~20 USD de materiales,
    el doble para la empresa, el doble para el distribuidor
    y es un prototipo: pidiendo más cantidad, el precio baja aún más
    la fuente externa de 9 a 15 V cuesta unos 5000 CLP en mercadolibre
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
