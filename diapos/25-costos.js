import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de costos
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección trabajo avanzado
const secciones = [
  {
    subtitulo: 'chufe v0.1 rev-a, costo por placa',
    parametros: [
      ['placa', '1.04 USD'],
      ['componentes', '10.3 USD, soldados de forma automatizada'],
      ['envío', '~1 USD'],
      ['impuestos', '~3.2 USD, arancel 6% e IVA 19%'],
      ['costo', '~16 USD en chile'],
    ],
  },
  {
    subtitulo: 'chufe, precio de venta',
    parametros: [
      ['precio', '35.000 CLP'],
      ['incluye', ['impuestos', 'trabajo de armado']],
      ['kit_inicio', 'bote + chufe + chufebu, 50.000 CLP'],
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
    distinguir costo y precio de venta
    costo de chufe: unos 16 USD por placa en chile, con arancel e IVA
    precio de venta: 35.000 CLP, incluye impuestos y trabajo de armado
    una fuente eurorack comercial equivalente, befaco lunchbus: unos 80 USD,
    más envío e impuestos, y un mes de espera desde thonk en inglaterra,
    sin distribuidor en chile: puesta en chile, 3 a 4 veces mi precio
    dos caminos populares:
    armarla: los archivos son abiertos, cuesta solo las piezas
    comprarla: el precio cubre impuestos y trabajo, y sigue siendo 3 a 4 veces menor
    kit de inicio: bote + chufe + chufebu a 50.000 CLP,
    por separado serían 52.000 CLP (7.000 + 35.000 + 10.000)
    carcasa, fuente y bus completos, por menos de lo que cuesta la lunchbus sola
    el diseño abierto mantiene honesto el precio: nadie está obligado a pagarlo
    y es un prototipo: pidiendo más cantidad, el costo baja aún más
    la fuente externa de 9 a 15 V cuesta unos 5000 CLP en mercadolibre
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
