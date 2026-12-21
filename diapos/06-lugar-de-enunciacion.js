import { colores, dibujarTextoEnBloques } from '../estilo.js';

// lugar de enunciación como las capas de una PCB,
// con la metafora del formulario: "este lugar de enunciación, tal como una PCB,
// tiene muchas capas de conexiones, sustratos, aislantes, cortocircuitos, islas, vías y tierras"
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades,
// sección investigación propuesta, lugar de enunciación
// cada capa es un bloque, con su nombre en gris como comentario, como las capas en kicad
// ec en subindice: electrónico y computacional, como en las diapos de pregunta y de hipótesis
// producción_ec baja en verde: es lo que lo popular quiere cambiar
// (cada bloque es una lista de lineas; entre bloques va un espacio en blanco)
const blanco = colores.blanco;
const verde = colores.verde;
const gris = colores.gris;
const rosado = colores.rosado;
const bloques = [
  [
    ['# capa local', gris],
    'chile, 2026',
    [['consumo', blanco], ['ec', blanco, 'subindice'], [' alto', blanco]],
    [['producción', verde], ['ec', verde, 'subindice'], [' baja', verde]],
  ],
  [
    ['# capa global', gris],
    // como asignaciones de codigo: nombre en rosado, valor en blanco
    [['computador', rosado], [' = ', rosado], ['taller', blanco]],
    [['internet', rosado], [' = ', rosado], ['fabricante', blanco]],
  ],
  [
    ['# capa autoral', gris],
    'sintetizadores',
    'para combinar y compartir',
  ],
];

// diapo de lugar de enunciación
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: investigación > lugar de enunciación)
  ruta: ['lugar de enunciación'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    este lugar de enunciación, como una PCB, tiene capas.

    local: chile 2026, alto consumo y baja producción electrónica;
    quienes han hecho sintetizadores, muchas veces emigraron.

    global: el computador como taller, internet como fabricante.

    autoral: los sintetizadores que uso me inspiran,
    pero su costo me impide compartirlos con artistas y estudiantes.

    el sueño: así como hay guitarras arrumbadas en las esquinas de las casas,
    en chile, 2 de cada 3 casas tienen instrumentos,
    que haya un sintetizador en cada hogar latinoamericano.

    --- para preguntas
    capas de una PCB: conexiones, sustratos, aislantes,
    cortocircuitos, islas, vías y tierras
    capa local: muy pocas personas han logrado producir sintetizadores en chile,
    y muchas de ellas emigraron para desarrollar su práctica
    capa global: talleres unipersonales con fabricación distribuida en china y estados unidos
    capa autoral: quiero sintetizadores para combinar y compartir
    2 de cada 3 casas: sobre todo guitarras y flautas
    fuente: observatorio de políticas culturales, cómo viven la música los niños chilenos
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
