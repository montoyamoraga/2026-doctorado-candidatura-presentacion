import { colores, tamanos, calcularTamano, dibujarSegmentos } from '../estilo.js';

// indice tentativo de la tesis, 30 capitulos
// fuente: formulario de proyecto de tesis, seccion indice tentativo
const capitulos = [
  'síntesis sonora', 'sintesíntesis sonora', 'popusintesíntesis sonora',
  'módulos', 'metáforas', 'taxonomías',
  'relojes', 'secuenciadores', 'osciladores', 'filtros', 'envolventes',
  'amplificadores', 'moduladores', 'efectos', 'parlantes', 'controladores',
  'interfaces', 'soldaduras',
  'variables', 'funciones', 'clases', 'bibliotecas',
  'documentación', 'prototipado', 'conectores', 'carcasas',
  'manuales', 'reparaciones', 'mantenimientos', 'partituras',
];

// la lista se parte en 2 columnas, con la mitad de los capitulos en cada una
const mitad = Math.ceil(capitulos.length / 2);

// convierte un capitulo en una linea de la lista: '    "síntesis sonora",'
// (el ultimo capitulo va sin coma)
function lineaCapitulo(capitulo, i, lista) {
  const coma = lista === columnaFinal && i === lista.length - 1 ? '' : ',';
  return [['    "' + capitulo + '"' + coma, colores.blanco]];
}
const columnaFinal = capitulos.slice(mitad);

// lineas de codigo estilo python que se muestran en la diapo,
// un capitulo por linea, en 2 columnas:
//
// capítulos = [
//     "síntesis sonora",          "interfaces",
//     "sintesíntesis sonora",     "soldaduras",
//     ...                         ...
// ]
const encabezado = [
  [['capítulos', colores.acento], [' = ', colores.acento], ['[', colores.blanco]],
];
const columnaIzquierda = capitulos.slice(0, mitad).map(lineaCapitulo);
const columnaDerecha = columnaFinal.map((capitulo, i) => lineaCapitulo(capitulo, i, columnaFinal));
const cierre = [
  [[']', colores.blanco]],
];

// diapo del indice tentativo
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > índice tentativo)
  ruta: ['índice tentativo'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    índice tentativo: 30 capítulos, de lo conceptual a lo material:
    primero síntesis, sintesíntesis y popusintesíntesis
    luego módulos, metáforas y taxonomías
    luego un capítulo por módulo de sintetizador: relojes, osciladores, filtros...
    luego computación: variables, funciones, clases, bibliotecas
    y al final el ciclo de vida: manuales, reparaciones, mantenimientos, partituras
    cada capítulo cruza metáforas, historia, contexto cultural y estrategias de producción
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // el bloque va de 10% a 90% del ancho y de 15% a 90% del alto,
    // como en dibujarBloque
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;
    const yArriba = 15 * p.height / 100;
    const altoMaximo = 75 * p.height / 100;

    // alto de cada linea, relativo al tamano de texto
    const interlineado = 1.4;

    // filas: encabezado, la columna mas larga, y el cierre
    const filas = encabezado.length + mitad + cierre.length;

    // tamano que cabe a lo ancho: cada columna tiene la mitad del ancho
    const textos = (lineas) => lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
    let tamano = Math.min(
      calcularTamano(p, textos(encabezado), anchoMaximo, tamanos.textoCuerpo),
      calcularTamano(p, textos([...columnaIzquierda, ...columnaDerecha]), anchoMaximo / 2, tamanos.textoCuerpo),
    );

    // y que tambien quepa a lo alto
    tamano = Math.min(tamano, altoMaximo / (filas * interlineado));
    p.textSize(tamano);

    // centrar el bloque verticalmente
    const altoFila = tamano * interlineado;
    const yInicial = yArriba + (altoMaximo - filas * altoFila) / 2 + tamano;
    const yFila = (i) => yInicial + i * altoFila;

    // encabezado arriba, columnas debajo, cierre al final a la izquierda
    encabezado.forEach((segmentos, i) => dibujarSegmentos(p, segmentos, x, yFila(i)));
    columnaIzquierda.forEach((segmentos, i) => dibujarSegmentos(p, segmentos, x, yFila(encabezado.length + i)));
    columnaDerecha.forEach((segmentos, i) => dibujarSegmentos(p, segmentos, x + anchoMaximo / 2, yFila(encabezado.length + i)));
    dibujarSegmentos(p, cierre[0], x, yFila(encabezado.length + mitad));
  },
};
