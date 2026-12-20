import { colores, lineasDeSecciones, dibujarBloque, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// foto de producto, la primera de la tienda:
// https://piruetasxyz.myshopify.com/products/atenu-modulo
// (guardada en imagenes/ para que la presentacion funcione sin internet)
// si el archivo no existe, la diapo muestra solo el texto
const foto = crearGaleria([['./imagenes/atenu/atenu.jpg', 'atenu']]);

// secciones de la diapo de atenu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/atenu
const secciones = [
  {
    subtitulo: 'atenu',
    parametros: [
      ['descripción', 'atenuador pasivo doble'],
      ['alimentación', 'ninguna'],
      ['precio', '20.000 CLP'],
      ['docs', 'piruetas.xyz/atenu'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de atenu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > atenu)
  ruta: ['módulos', 'atenu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    atenu: dos atenuadores pasivos, sin alimentación
    cada potenciómetro es un divisor de voltaje: ganancia entre 0 y 1
    rev-a tenía los potenciómetros al revés, por un error de huella
    lo corregí en rev-b y lo verifiqué con simulación spice
    potenciómetros B100k de 9 mm, jacks mono de 3.5 mm tipo thonkiconn
    placa 25 × 90 mm, solo THT, panel de 5 HP en openscad
    kicad 10 con simulación spice, oshwa CL000015
    precio: más trabajo, lleva panel y más soldadura
  `,

  // empezar a cargar la foto
  cargar(p) {
    cargarGaleria(p, foto);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto a la izquierda, un poco mas chico para que cada linea quepa entera
    dibujarBloque(p, lineas, undefined, 50 * p.width / 100, 0.75);
    // foto a la derecha
    dibujarFoto(p, foto, 63 * p.width / 100, 15 * p.height / 100, 27 * p.width / 100, 75 * p.height / 100);
  },
};
