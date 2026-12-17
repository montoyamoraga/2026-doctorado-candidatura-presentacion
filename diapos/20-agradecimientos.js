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
  'cindy',
  'christian',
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
  'maría josé',
  'maritza',
  'martin',
  'martín',
  'mateo',
  'matías',
  'micxvg',
  'merry',
  'nicolás',
  'olivia',
  'patricia',
  'pía',
  'rocío',
  'rox',
  'sean',
  'ramiro',
  'rodrigo',
  'santiago',
  'sebastián',
  'sergio',
  'simón',
  'sofía',
  'tarix',
  'vic',
  'víctor'
];

// colores de la sintaxis:
// nombres y palabras clave en rosado, valores en blanco
const rosado = colores.rosado;
const blanco = colores.blanco;

// maximo de caracteres por linea de la lista,
// para poner varios nombres por linea
const caracteresPorLinea = 60;

// agrupa los nombres en lineas de hasta caracteresPorLinea,
// por ejemplo: '    "persona 1", "persona 2", "persona 3",'
function agruparNombres(nombres) {
  const resultado = [];
  let linea = '   ';
  for (const nombre of nombres) {
    const pedazo = ' "' + nombre + '",';
    if (linea.length + pedazo.length > caracteresPorLinea && linea.trim() !== '') {
      resultado.push(linea);
      linea = '   ';
    }
    linea += pedazo;
  }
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
  [['gente', rosado], [' = [', blanco]],
  ...agruparNombres(gente).map((linea) => [[linea, blanco]]),
  [[']', blanco]],
  [['', blanco]],
  [['for', rosado], [' persona ', blanco], ['in', rosado], [' gente:', blanco]],
  [['    ', blanco], ['agradecer', rosado], ['(persona)', blanco]],
];

// diapo de agradecimientos
export default {
  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    equipo: este trabajo no lo hice solo
    agradecer a quienes han sido colaboradores cercanos
    en diseño, fabricación, pruebas, documentación y talleres
    matías serrano, genio electrónico
    janis sepúlveda, project manager, asistente
    mateo arce, gráficas y software
    bernardita jesús, hardware
    camila ramírez, soldadura
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margen de 10% a cada lado
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;
    const altoMaximo = 80 * p.height / 100;

    // alto de cada linea, relativo al tamano de texto
    const interlineado = 1.4;

    // tamano que cabe a lo ancho
    const textos = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
    let tamano = calcularTamano(p, textos, anchoMaximo, tamanos.textoTitulo);

    // y que tambien quepa a lo alto
    tamano = Math.min(tamano, altoMaximo / (lineas.length * interlineado));
    p.textSize(tamano);

    // centrar el bloque de codigo verticalmente
    const altoBloque = lineas.length * tamano * interlineado;
    const yInicial = (p.height - altoBloque) / 2 + tamano;

    lineas.forEach((segmentos, i) => {
      dibujarSegmentos(p, segmentos, x, yInicial + i * tamano * interlineado);
    });
  },
};
