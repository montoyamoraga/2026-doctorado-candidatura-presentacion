import { colores, dibujarTextoEnBloques } from '../estilo.js';

// diapo de paulo freire, justo despues de la de síntesis
// fuente: formulario de proyecto de tesis, sección investigación propuesta,
// que cita freire, pedagogía del oprimido ([1970] 2023)
// no es una cita textual: es la tabla de las dos teorías de la acción,
// la antidialógica (en gris, apagada) y la dialógica (en verde, lo popular),
// con la síntesis cultural en rosado, como opuesto a la invasión cultural
const gris = colores.gris;
const verde = colores.verde;
const rosado = colores.rosado;

// ancho de la primera columna, en caracteres (la fuente es monoespaciada)
const anchoColumna = 22;
const fila = (izquierda, derecha, colorDerecha = verde) => [
  [izquierda.padEnd(anchoColumna), gris],
  [derecha, colorDerecha],
];

// la fuente va abajo, como en la diapo de atom
const bloques = [
  [
    fila('acción antidialógica', 'acción dialógica', colores.blanco),
  ],
  [
    fila('conquista', 'colaboración'),
    fila('división', 'unión'),
    fila('manipulación', 'organización'),
    fila('invasión cultural', 'síntesis cultural', rosado),
  ],
  [['# freire, pedagogía del oprimido, 1970', gris]],
];

export default {
  // ruta para las migas de pan arriba de la diapo
  ruta: ['popusintesíntesis', 'freire'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    una de las acepciones de lo popular que asume esta tesis:
    la educación popular del filósofo brasileño paulo freire

    coincidencia afortunada: la síntesis aparece en freire
    como lo opuesto a la invasión cultural

    la invasión impone la visión del mundo de quien llega desde fuera
    la síntesis cultural se construye en conjunto, de forma popular
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
