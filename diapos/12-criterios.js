import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de criterios de lo popular
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, marco teórico y criterios de evaluación
const secciones = [
  {
    subtitulo: 'criterios de lo popular',
    parametros: [
      ['costo', 'materiales baratos, asequibles y sin escasez'],
      ['apertura', 'esquemáticos, códigos y documentación con licencias permisivas'],
      ['idioma', 'documentación en español'],
      ['reparabilidad', 'otras personas pueden repararlo, clonarlo y modificarlo'],
      ['experimentación', 'invita al ruido y a la experimentación'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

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
    dibujarBloque(p, lineas);
  },
};
