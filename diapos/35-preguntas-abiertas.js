import { colores, dibujarBloque } from '../estilo.js';

// preguntas abiertas para la comision, una por linea
// (borrador: cambiar por las preguntas propias)
const preguntas = [
  '¿cómo evaluar la reparabilidad más allá del aula?',
  '¿cómo comercializar a precios populares sin volver a la caja negra?',
  '¿qué capítulos van en la tesis y cuáles en los manuales?',
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # preguntas abiertas
// preguntas = [
//     "...",
// ]
const lineas = [
  [['# preguntas abiertas', colores.gris]],
  [['preguntas', colores.rosado], [' = ', colores.rosado], ['[', colores.blanco]],
  ...preguntas.map((pregunta) => [['    "' + pregunta + '",', colores.blanco]]),
  [[']', colores.blanco]],
];

// diapo de preguntas abiertas
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > preguntas abiertas)
  ruta: ['preguntas abiertas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    preguntas en las que me interesa la mirada de la comisión
    (borrador: cambiar por las preguntas propias)
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
