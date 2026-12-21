import { colores, tamanos, dibujarSegmentos, calcularTamano } from '../estilo.js';

// personas a agradecer
// (agregar aqui un nombre por persona)
const gente = [
  'aaron',
  'alfredo',
  'alonso',
  'andrés',
  'beatriz',
  'benjamín',
  'bernardita',
  'braulio',
  'camila',
  'carolina',
  'christian',
  'cindy',
  'claudia',
  'claudio',
  'constanza',
  'cynthia',
  'daniel',
  'daniela',
  'diego',
  'emilia',
  'felipe',
  'fernando',
  'gaurav',
  'gloria',
  'guillermo',
  'janis',
  'jasmine',
  'javiera',
  'jerry',
  'jèssica',
  'joaquín',
  'jorge',
  'josé',
  'juniper',
  'macarena',
  'manuel',
  'margarita',
  'maría josé',
  'maritza',
  'martin',
  'martín',
  'mateo',
  'matías',
  'merry',
  'micxvg',
  'nicolás',
  'olivia',
  'patricia',
  'pía',
  'ramiro',
  'rocío',
  'rodrigo',
  'rox',
  'roy',
  'santiago',
  'sean',
  'sebastián',
  'sergio',
  'simón',
  'sofía',
  'tarix',
  'valentina',
  'vic',
  'víctor'
];

// colores de la sintaxis:
// nombres y palabras clave en el color de acento, valores en blanco
const acento = colores.acento;
const blanco = colores.blanco;

// maximo de caracteres por linea de la lista,
// para poner varios nombres por linea
const caracteresPorLinea = 60;

// agrupa los nombres en lineas de hasta caracteresPorLinea,
// por ejemplo: '    "persona 1", "persona 2", "persona 3",'
function agruparNombres(nombres) {
  const resultado = [];
  let linea = '   ';
  nombres.forEach((nombre, i) => {
    // el ultimo nombre va sin coma
    const coma = i < nombres.length - 1 ? ',' : '';
    const pedazo = ' "' + nombre + '"' + coma;
    if (linea.length + pedazo.length > caracteresPorLinea && linea.trim() !== '') {
      resultado.push(linea);
      linea = '   ';
    }
    linea += pedazo;
  });
  if (linea.trim() !== '') {
    resultado.push(linea);
  }
  return resultado;
}

// lineas de codigo estilo python que se muestran en la diapo:
//
// gente = [
//     "persona 1", "persona 2", "persona 3",
//     ...
// ]
// for persona in gente:
//     agradecer(persona)
const lineas = [
  [['gente', acento], [' = [', blanco]],
  ...agruparNombres(gente).map((linea) => [[linea, blanco]]),
  [[']', blanco]],
  [['', blanco]],
  [['for', acento], [' persona ', blanco], ['in', acento], [' gente:', blanco]],
  [['    ', blanco], ['agradecer', acento], ['(persona)', blanco]],
];

// diapo de agradecimientos
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto agradecimientos: gente)
  ruta: ['gente'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margen de 10% a cada lado
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;
    // el bloque va entre 15% y 90% del alto, bajo las migas de pan
    const yArriba = 15 * p.height / 100;
    const altoMaximo = 75 * p.height / 100;

    // alto de cada linea, relativo al tamano de texto
    const interlineado = 1.4;

    // tamano que cabe a lo ancho
    const textos = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
    let tamano = calcularTamano(p, textos, anchoMaximo, tamanos.textoTitulo);

    // y que tambien quepa a lo alto
    tamano = Math.min(tamano, altoMaximo / (lineas.length * interlineado));
    p.textSize(tamano);

    // centrar el bloque de codigo verticalmente en su espacio
    const altoBloque = lineas.length * tamano * interlineado;
    const yInicial = yArriba + (altoMaximo - altoBloque) / 2 + tamano;

    lineas.forEach((segmentos, i) => {
      dibujarSegmentos(p, segmentos, x, yInicial + i * tamano * interlineado);
    });
  },
};
