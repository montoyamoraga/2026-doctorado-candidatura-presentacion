import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de hipotesis
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección hipótesis
const secciones = [
  {
    subtitulo: 'hipótesis',
    parametros: [
      ['hipótesis', 'hacerlo de forma popular permite popularizar la producción de ruidos y conocimientos técnicos, y favorece la autonomía tecnológica en polos de baja productividad electrónica y computacional'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de hipotesis
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: hipótesis > hipótesis)
  ruta: ['hipótesis'],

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
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
