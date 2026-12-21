import { colores, dibujarHojaDeCalculo, dibujarSegmentos, fuentes } from '../estilo.js';

// diapo de docencia: los talleres creados con matías serrano, dictados en 2025 y 2026
// como una hoja de calculo (estilo google sheets), igual que la diapo de evaluacion
// fuente: portafolio de calificacion udp 2026 (2026-calificacion/portafolio/portafolio.html)
// estudiantes: inscritos por semestre
// encuesta: nota promedio de la encuesta docente udp (1 a 7), vs el promedio de la carrera
// estudiantes y encuesta en verde: llegaron a la gente, evidencia de lo popular
const verde = colores.verde;
const gris = colores.gris;

const filas = [
  ['semestre', 'taller', 'estudiantes', 'encuesta'],
  ['2025-1', 'máquinas electrónicas', ['26', verde], [['6,9', verde], [' vs 6,2', gris]]],
  ['2025-2', 'máquinas computacionales', ['28', verde], [['6,8', verde], [' vs 6,1', gris]]],
  ['2026-1', 'máquinas electrónicas', ['31', verde], [['6,9', verde], [' vs 6,0', gris]]],
  ['2026-2', 'máquinas computacionales', ['31', verde], [['6,8', verde], [' vs 6,1', gris]]],
  [['total', gris], '', ['116', verde], ''],
];

// premio a la derecha del titulo, como el estado en otras diapos
const premio = [['premio = ', colores.acento], ['"mejor evaluación docente 2025"', verde]];

// diapo de docencia
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: docencia)
  ruta: ['docencia'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    con matías serrano propusimos dos talleres nuevos en 2024,
    aprobados por la escuela de diseño udp y dictados desde 2025
    DIS8644 máquinas electrónicas en el primer semestre,
    DIS8645 máquinas computacionales en el segundo
    116 inscripciones en cuatro semestres
    encuesta docente: todas sobre el promedio de la carrera
    premio: mejor evaluación docente, cursos teórico prácticos, período 2025
    ayudantes: andrés martin, janis sepúlveda, mateo arce y emilia guerra
    desde 2026 escribimos juntos el libro "máquinas sonoras"
    además en 2026: pensamiento computacional (obligatorio de 2do año, con p5.js),
    interacciones inalámbricas y laboratorio faaad: 7 cursos y 230 inscripciones en total
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo arriba a la izquierda, en el color de acento (no es una linea popu)
    p.textFont(fuentes.terminal);
    p.textSize(48);
    dibujarSegmentos(p, [['docencia', colores.acento]], 10 * p.width / 100, 20 * p.height / 100);
    // premio alineado a la derecha, en la linea base del titulo
    p.textSize(24);
    const ancho = p.textWidth(premio.map(([texto]) => texto).join(''));
    dibujarSegmentos(p, premio, 90 * p.width / 100 - ancho, 20 * p.height / 100);
    dibujarHojaDeCalculo(p, filas, 28 * p.height / 100);
  },
};
