import { colores, dibujarBloque } from '../estilo.js';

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

// maximo de caracteres por linea, para poner varios capitulos por linea
const caracteresPorLinea = 70;

// agrupa los capitulos en lineas de hasta caracteresPorLinea,
// por ejemplo: '    "síntesis sonora", "sintesíntesis sonora",'
function agrupar(textos) {
  const resultado = [];
  let linea = '   ';
  for (const texto of textos) {
    const pedazo = ' "' + texto + '",';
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
// # índice tentativo, 30 capítulos
// capítulos = [
//     "síntesis sonora", "sintesíntesis sonora", ...
// ]
const lineas = [
  [['# índice tentativo, ' + capitulos.length + ' capítulos', colores.gris]],
  [['capítulos', colores.rosado], [' = ', colores.rosado], ['[', colores.blanco]],
  ...agrupar(capitulos).map((linea) => [[linea, colores.blanco]]),
  [[']', colores.blanco]],
];

// diapo del indice tentativo
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > índice tentativo)
  ruta: ['índice tentativo'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    30 capítulos, de lo conceptual a lo material:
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
    dibujarBloque(p, lineas);
  },
};
