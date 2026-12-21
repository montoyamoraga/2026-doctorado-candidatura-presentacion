import { colores, dibujarTextoEnBloques } from '../estilo.js';

// diapo de criterios de lo popular, en bloques como la diapo de definicion
// fuente: formulario de proyecto de tesis, investigación propuesta, criterios operativos de lo popular:
// "un sintetizador es popular cuando cumple con los siguientes criterios: su costo de materiales es bajo,
// sus componentes son asequibles y sin escasez; sus esquemáticos, códigos y documentación se publican
// con licencias permisivas; su documentación está disponible en español; puede ser reparado, clonado
// y modificado por otras personas; y su diseño invita al ruido y a la experimentación,
// no a la imposición de reglas ni de consumo pasivo."
// cada criterio en verde (lo popular), con su descripcion corta en blanco al lado
const blanco = colores.blanco;
const verde = colores.verde;

// ancho de la primera columna, en caracteres (la fuente es monoespaciada)
const anchoColumna = 11;
const criterio = (nombre, descripcion) => [
  [nombre.padEnd(anchoColumna), verde],
  [descripcion, blanco],
];

const bloques = [
  [
    [['un sintetizador es ', blanco], ['popular', verde], [' si es:', blanco]],
  ],
  [
    criterio('asequible', 'baratos + disponibles'),
    criterio('abierto', 'licenciado + reparable'),
    criterio('legible', 'documentado + en español'),
    criterio('ruidista', 'procesual + no-hegemónico'),
  ],
];

// diapo de criterios de lo popular
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > criterios)
  ruta: ['criterios'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    un sintetizador es popular cuando cumple estos criterios
    juntan las tres acepciones: freire, lo masivo y asequible, lo público y abierto
    la apertura legal es necesaria pero insuficiente:
    un circuito abierto pero ilegible, sin documentación o solo en inglés, sigue siendo nicho
    no son una lista binaria de aprobación, sino una bitácora:
    para cada iteración, qué barreras bajaron y cuáles persisten
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
