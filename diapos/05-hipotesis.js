import { colores, dibujarTextoEnBloques } from '../estilo.js';

// hipotesis, recortada y partida en lineas y bloques
// para que los espacios en blanco y los saltos de linea hagan los destacados
// se omite lo que ya dicen las diapos de definicion y de pregunta,
// y quedan solo las dos ideas propias de la hipotesis: la insistencia en la luthería,
// y que hacerla de forma popular permite diseñar y fabricar dispositivos, aparatos, máquinas,
// infraestructuras y metáforas
// (la hipotesis completa va en las notas)
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección hipótesis
// colores, como en las diapos de definicion y de pregunta:
// verde para lo popular, rosado para sintetizar sintetizadores
// (cada bloque es una lista de lineas; entre bloques va un espacio en blanco)
const verde = colores.verde;
const rosado = colores.rosado;
const blanco = colores.blanco;
const bloques = [
  [[['la ', blanco], ['popu', verde], ['sintesíntesis', rosado]]],
  [
    'es una insistencia en',
    ['la luthería', rosado],
    // instrumentos_ec: instrumentos electrónicos y computacionales (se explica al presentar,
    // como productividad_ec en la diapo de pregunta)
    [['de instrumentos', blanco], ['ec', blanco, 'subindice']],
    'para emitir ruidos',
  ],
  // la respuesta a la pregunta de la diapo anterior:
  // hacerla de forma popular permite diseñar y fabricar
  // la lista de lo que se diseña solo esta en la hipotesis, no en la pregunta
  // (diseñar y fabricar en rosado, como en la pregunta; la hipotesis completa va en las notas)
  [
    [['hacerla ', blanco], ['de forma popular', verde]],
    [['permite ', blanco], ['diseñar y fabricar', rosado]],
    'dispositivos, aparatos, máquinas,',
    'infraestructuras y metáforas',
  ],
];

// diapo de hipotesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto hipótesis: enunciado)
  ruta: ['enunciado'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    hipótesis completa:
    la popusintesíntesis, una práctica artística que consiste en sintetizar sintetizadores de forma popular,
    es una insistencia en la luthería de instrumentos electrónicos y computacionales para emitir ruidos.
    su realización de forma popular, entendida como pública, abierta, reparable, legible, asequible,
    artesanal y en alternativa a las industrias,
    permite la emergencia de nuevas estrategias de diseño y fabricación de dispositivos, aparatos,
    máquinas, infraestructuras y metáforas
    que habilitan la popularización de la producción de ruidos y conocimientos técnicos,
    y favorecen la autonomía tecnológica en polos tradicionalmente considerados
    de baja productividad electrónica y computacional.

    instrumentos_ec: instrumentos electrónicos y computacionales
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarTextoEnBloques(p, bloques);
  },
};
