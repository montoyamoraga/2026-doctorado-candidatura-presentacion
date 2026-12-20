import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de popubiblios (y popusintes-rack, la version virtual de popusintes)
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección prototipado computacional
const secciones = [
  {
    subtitulo: 'popusintes-rack',
    parametros: [
      ['formato', 'eurorack virtual para vcv rack'],
      ['licencia', 'MIT'],
    ],
  },
  {
    subtitulo: 'popubiblios',
    parametros: [
      ['bibliotecas', ['boton', 'perilla', 'microfono']],
      ['docs', 'piruetas.xyz/popusintesintesis/#popubiblios'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de popubiblios
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popubiblios)
  ruta: ['popubiblios'],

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
    popusintes en c++, módulos: relojes, secuenciadores, osciladores,
    envolventes, comparadores, mezcladores
    bibliotecas para arduino y raspberry pi pico
    boton con antirrebote, perilla con filtro antirruido para potenciómetros y encoders
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
