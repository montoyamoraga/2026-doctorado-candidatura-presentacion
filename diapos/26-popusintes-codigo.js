import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popusintes en código
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección prototipado computacional
const secciones = [
  {
    subtitulo: 'popusintes',
    parametros: [
      ['formato', 'eurorack virtual para vcv rack'],
      ['lenguaje', 'c++'],
      ['licencia', 'MIT'],
      ['módulos', ['relojes', 'secuenciadores', 'osciladores', 'envolventes', 'comparadores', 'mezcladores']],
    ],
  },
  {
    subtitulo: 'bibliotecas',
    parametros: [
      ['plataformas', ['arduino', 'raspberry pi pico']],
      ['boton', 'botones con antirrebote'],
      ['perilla', 'potenciómetros y encoders, con filtro antirruido'],
      ['microfono', 'micrófonos electret, el silencio es una decisión'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de popusintes en código
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintes en código)
  ruta: ['popusintes en código'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popusintes modela en código los módulos electrónicos de la tesis
    criterios de diseño: en español, con lenguaje no militar,
    dos canales de salida, evitar simetrías y sincronizaciones, y hay luces
    bibliotecas para microcontroladores, con ejemplos y documentación en español,
    para estudiantes y artistas sin formación técnica especializada
    microfono: calibrar el umbral de silencio, porque el silencio es una decisión
    microfono está en el registro de bibliotecas de arduino ide
    todo publicado en la organización piruetasxyz en github
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
