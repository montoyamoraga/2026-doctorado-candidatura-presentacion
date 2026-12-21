import { colores, dibujarTextoEnBloques } from '../estilo.js';

// diapo de metodología, en bloques como la diapo de criterios
// fuente: formulario de proyecto de tesis, investigación propuesta:
// "la investigación combina revisión bibliográfica, análisis de referentes artísticos e industriales,
// prototipado iterativo de dispositivos electrónicos y software, documentación abierta y validación
// mediante docencia, uso artístico y publicación de los resultados bajo licencias abiertas."
// cada paso como verbo en infinitivo en rosado (diseño y fabricación, sintetizar sintetizadores),
// con su descripcion corta en blanco al lado, unida con +
const blanco = colores.blanco;
const rosado = colores.rosado;

// ancho de la primera columna, en caracteres (la fuente es monoespaciada)
const anchoColumna = 12;
const paso = (verbo, descripcion) => [
  [verbo.padEnd(anchoColumna), rosado],
  [descripcion, blanco],
];

const bloques = [
  [
    [['investigación desde la ', blanco], ['práctica artística', rosado]],
  ],
  [
    paso('revisar', 'bibliografía + referentes'),
    paso('prototipar', 'electrónica + computación'),
    paso('documentar', 'en paralelo + en abierto'),
    paso('validar', 'docencia + arte + publicación'),
  ],
];

// diapo de metodología
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto metodología: práctica artística)
  ruta: ['práctica artística'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    investigación desde la práctica artística:
    conocimiento desde el diálogo entre artista y materiales
    fabricante, circuito y sintetizador, como en el poema de don buchla de 1971
    metáfora: los sintetizadores como patinetas,
    y la tesis como la construcción de un skatepark
    diseño, fabricación y documentación son inseparables
    cada prototipo se evalúa con los criterios de lo popular
    prototipar computación: con control de versiones, en repositorios públicos
    validar con arte: uso artístico, en conciertos y obras
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
