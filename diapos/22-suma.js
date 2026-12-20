import { colores, dibujarApilado, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// foto de producto, la primera de la tienda:
// https://piruetasxyz.myshopify.com/products/suma
// (guardada en imagenes/ para que la presentacion funcione sin internet)
// si el archivo no existe, la diapo muestra solo el texto
const foto = crearGaleria([['./imagenes/suma/suma.jpg', 'suma']]);

// parametros de la diapo, apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['descripción', 'mezclador de 3 canales a 1'],
  ['precio de venta', '30.000 CLP'],
  ['docs', 'piruetas.xyz/suma'],
  ['oshwa uid', 'CL000016'],
];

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
    // texto a la izquierda, apilado y lo mas grande que cabe
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // foto grande a la derecha, casi todo el alto
    dibujarFoto(p, foto, 48 * p.width / 100, 12 * p.height / 100, 44 * p.width / 100, 82 * p.height / 100);
  },
};
