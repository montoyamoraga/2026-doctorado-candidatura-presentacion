import { colores, tamanos, fuentes, calcularTamano, dibujarSegmentos } from '../estilo.js';

// resultados esperados, uno por linea, con un comentario de python
// que dice donde ya se ven en la presentacion
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades,
// seccion investigacion propuesta, parrafo de resultados esperados
// (agregar aqui mas resultados: [resultado, comentario])
const resultados = [
  ['marco conceptual', 'glosario, popusintesíntesis'],
  ['módulos electrónicos', 'popusintes y otras 3 líneas'],
  ['bibliotecas computacionales', 'popubiblios'],
  ['manuales', 'popudocus, docs en español'],
  ['estrategias metodológicas', 'criterios, docencia'],
];

// lineas de codigo estilo python que se muestran en la diapo,
// con los comentarios alineados en una columna:
//
// resultados = [
//     "marco conceptual",             # glosario, popusintesíntesis
//     "módulos electrónicos",         # popusintes y otras 3 líneas
//     ...
// ]
const textos = resultados.map(([resultado], i) =>
  '    "' + resultado + '"' + (i < resultados.length - 1 ? ',' : ''));
const columnaComentarios = Math.max(...textos.map((texto) => texto.length)) + 2;
const lineas = [
  [['resultados', colores.acento], [' = ', colores.acento], ['[', colores.blanco]],
  ...resultados.map(([, comentario], i) => [
    [textos[i].padEnd(columnaComentarios), colores.blanco],
    ['# ' + comentario, colores.gris],
  ]),
  [[']', colores.blanco]],
];

// alto de cada linea, relativo al tamano de texto
// (amplio, para dejar mas espacio negativo)
const interlineado = 2.8;

// diapo de resultados esperados
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > resultados esperados)
  ruta: ['resultados esperados'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    un nuevo marco conceptual para comprender y fomentar
    la síntesis popular de sintetizadores
    el marco conceptual toma forma de glosario, como dice el objetivo general
    módulos, bibliotecas, manuales y estrategias metodológicas
    que faciliten la creación de nuevos sintetizadores
    cada resultado ya tiene avances, los comentarios dicen dónde se vieron
    para qué: disminuir barreras de acceso al conocimiento técnico,
    fortalecer prácticas locales de fabricación,
    y ampliar la investigación artística en torno al sonido y el ruido
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margen de 10% a la izquierda, y el bloque mas angosto que la diapo
    // para dejar mas espacio negativo alrededor
    const x = 10 * p.width / 100;
    const anchoMaximo = 66 * p.width / 100;
    const yArriba = 15 * p.height / 100;
    const altoMaximo = 75 * p.height / 100;

    // tamano que cabe a lo ancho, sin partir las lineas, y a lo alto
    p.textFont(fuentes.terminal);
    const completas = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
    let tamano = calcularTamano(p, completas, anchoMaximo, tamanos.textoCuerpo);
    tamano = Math.min(tamano, altoMaximo / (lineas.length * interlineado));
    p.textSize(tamano);

    // centrar el bloque verticalmente
    const altoBloque = lineas.length * tamano * interlineado;
    const yInicial = yArriba + (altoMaximo - altoBloque) / 2 + tamano;
    lineas.forEach((segmentos, i) => {
      dibujarSegmentos(p, segmentos, x, yInicial + i * tamano * interlineado);
    });
  },
};
