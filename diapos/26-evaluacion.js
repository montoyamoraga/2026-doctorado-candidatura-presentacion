import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de evaluación
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: '[chufe, chufebu, atenu, suma]',
    parametros: [
      ['precio', ['35.000 CLP', '10.000 CLP', '20.000 CLP', '30.000 CLP']],
      ['apertura', ['oshwa', 'oshwa', 'oshwa', 'oshwa']],
      ['idioma', ['español', 'español', 'español', 'español']],
      ['reparabilidad', ['smd y tht', 'tht', 'tht', 'smd y tht']],
      ['experimentación', ['infraestructura', 'CV y GATE en bus', 'atenúa', 'mezcla']],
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
    precios de venta: chufe 35.000 CLP, chufebu 10.000 CLP, atenu 20.000 CLP, suma 30.000 CLP
    el precio cubre impuestos y trabajo humano de armado;
    módulos equivalentes de otros fabricantes cuestan 3 a 4 veces más
    el precio de chufebu incluye el trabajo de soldarla a mano
    atenu cuesta más por el trabajo: lleva panel y más soldadura
    con los archivos abiertos, cualquiera la arma al costo de las piezas
    reparabilidad: chufebu sin componentes activos, atenu pasivo, todo THT
    experimentación: atenu y suma procesan audio y control
    no es aprobar o reprobar: es la bitácora de qué barreras bajaron
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
