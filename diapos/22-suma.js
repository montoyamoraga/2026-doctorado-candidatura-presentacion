import { colores, lineasDeSecciones, dibujarBloque, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// foto de producto, la primera de la tienda:
// https://piruetasxyz.myshopify.com/products/suma
// (guardada en imagenes/ para que la presentacion funcione sin internet)
// si el archivo no existe, la diapo muestra solo el texto
const foto = crearGaleria([['./imagenes/suma/suma.jpg', 'suma']]);

// secciones de la diapo de suma
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/suma
const secciones = [
  {
    subtitulo: 'suma',
    parametros: [
      ['descripción', 'mezclador 3 a 1'],
      ['amplificador', 'TL072'],
      ['precio', '30.000 CLP'],
      ['docs', 'piruetas.xyz/suma'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de suma
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > módulos > suma)
  ruta: ['módulos', 'suma'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    suma: mezcla 3 entradas en 1 salida, con un TL072
    rev-a no funcionó: errores en las huellas, no en el esquemático
    la simulación spice reproduce la falla, y rev-b la corrige
    método: simular antes de fabricar, y documentar los errores en público
    alimentación por header eurorack de 10 pines, ±12 V, con protección
    placa 25 × 100 mm, 2 capas
    kicad 10 con simulación spice, oshwa CL000016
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
