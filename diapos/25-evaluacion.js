import { colores, dibujarHojaDeCalculo } from '../estilo.js';

// diapo de evaluacion: los criterios de lo popular aplicados a las placas de popusintes,
// como una hoja de calculo (estilo google sheets): cada fila un criterio, cada columna una placa
// criterios en verde (lo popular), placas en rosado (hechas para la sintesíntesis)
// asequible: fraccion del precio de mercado (precio vs mercado de cada diapo de placa)
// chufe 35.000 vs 100.000+, chufebu 10.000 vs 30.000, bote 7.000 vs 80.000,
// atenu 20.000 vs 45.000, suma 30.000 vs 90.000
// abierto: uid de certificacion oshwa de cada placa (revision actual)
// procesual (la mitad de ruidista que se puede medir): cantidad de revisiones fabricadas
// chufe y chufebu: rev-a y rev-b; bote: v0.1 rev-a a rev-e y v1.0 rev-a;
// atenu y suma: v0.1 rev-a fallida y v0.1 rev-b exitosa
// vendidos: un sistema completo de las 5 placas, vendido a 1 cliente
// (en verde: llegaron a alguien, evidencia de lo popular)
const verde = colores.verde;
const rosado = colores.rosado;
const gris = colores.gris;

const filas = [
  ['criterio', ['chufe', rosado], ['chufebu', rosado], ['bote', rosado], ['atenu', rosado], ['suma', rosado]],
  [['precio', gris], '35.000', '10.000', '7.000', '20.000', '30.000'],
  [['mercado', gris], '100.000+', '30.000', '80.000', '45.000', '90.000'],
  [['asequible', verde], '1/3', '1/3', '1/11', '1/2', '1/3'],
  [['abierto', verde], 'CL000014', 'CL000012', 'CL000013', 'CL000015', 'CL000016'],
  [['legible', verde], 'español', 'español', 'español', 'español', 'español'],
  [['procesual', verde], '2 rev', '2 rev', '6 rev', '2 rev', '2 rev'],
  [['vendidos', gris], ['1', verde], ['1', verde], ['1', verde], ['1', verde], ['1', verde]],
];

// diapo de evaluación
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > placas > evaluación)
  ruta: ['placas', 'evaluación'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    los criterios de lo popular aplicados a las 5 placas de popusintes
    asequible: fracción del precio de mercado, de un tercio a un onceavo
    cada fila es un criterio, cada columna una placa
    las 5 están certificadas por oshwa, con licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    documentación en piruetas.xyz
    precios de venta: chufe 35.000 CLP, chufebu 10.000 CLP, atenu 20.000 CLP, suma 30.000 CLP
    el precio cubre impuestos y trabajo humano de armado;
    módulos equivalentes de otros fabricantes cuestan 3 a 4 veces más
    el precio de chufebu incluye el trabajo de soldarla a mano
    atenu cuesta más por el trabajo: lleva panel y más soldadura
    con los archivos abiertos, cualquiera la arma al costo de las piezas
    experimentación: atenu y suma procesan audio y control
    precio y mercado en gris: son los datos; asequible es la fracción
    procesual: revisiones fabricadas; atenu y suma tuvieron una v0.1 rev-a fallida
    y una v0.1 rev-b exitosa: fallar es parte del proceso
    vendidos: un sistema completo con las 5 placas, vendido a un cliente
    no es aprobar o reprobar: es la bitácora de qué barreras bajaron
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarHojaDeCalculo(p, filas);
  },
};
