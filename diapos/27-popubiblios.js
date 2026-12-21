import { colores, crearGaleria, cargarGaleria, dibujarApilado, dibujarFoto, dibujarTituloDeLinea } from '../estilo.js';

// diapo de popubiblios: bibliotecas de codigo para microcontroladores
// fuente: formulario de proyecto de tesis, sección prototipado computacional
// imagen: el grafico de Boton del sitio de piruetas, como en
// https://piruetas.xyz/proyectos/boton/
// los genera piruetas-web-media/scripts/generar-graficos.js corriendo el codigo c++
// de verdad de cada biblioteca (ultima release) sobre una entrada simulada:
// boton-grafico.svg (Boton v0.1.1, antirrebote), pasado a png en imagenes/popubiblios/boton.png
// (el de perilla, perilla-grafico.svg, quedo fuera: el de boton se entiende mejor)
const galeria = crearGaleria([
  ['./imagenes/popubiblios/boton.png', 'boton'],
]);

// parametros apilados a la izquierda, como en las diapos de las placas
// licencia e idioma en verde: cumplen los criterios de abierto y legible
const parametros = [
  ['bibliotecas', ['boton', 'perilla', 'microfono']],
  ['placas', ['arduino', 'raspberry pi pico']],
  ['licencia', { texto: 'MIT', color: colores.verde }],
  ['documentación', { texto: 'en español', color: colores.verde }],
  // credito de los graficos: un proyecto de popudocus en desarrollo
  ['gráfico', { segmentos: [['popu', colores.verde], ['docus', colores.rosado], [', en desarrollo', colores.blanco]] }],
];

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
    el gráfico es un proyecto de popudocus en desarrollo:
    cómo ilustrar las capacidades de una biblioteca de software
    el gráfico corre el código de verdad de boton sobre un botón simulado con rebotes
    el gráfico: un botón real rebota, la lectura salta; getValor() entrega un cambio limpio
  `,

  // cargar la imagen al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'biblios');
    // texto a la izquierda, el grafico de boton a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
