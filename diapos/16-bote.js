import { colores, dibujarApilado, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// foto de producto
// (guardada en imagenes/ para que la presentacion funcione sin internet)
// si el archivo no existe, la diapo muestra solo el texto
const foto = crearGaleria([['./imagenes/bote/bote.jpg', 'bote']]);

// parametros de la diapo, apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
const parametros = [
  ['descripción', 'carcasa impresa en 3D, 40 HP'],
  ['precio de venta', '7.000 CLP'],
  ['docs', 'piruetas.xyz/bote'],
  ['oshwa uid', 'CL000013'],
];

// diapo de bote
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > carcasa > bote)
  ruta: ['carcasa', 'bote'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    bote: carcasa eurorack de 40 HP, imprimible en 3D sin soportes
    diseñada en openscad, con constantes compartidas en popusintes-cajas-paneles
    postes en el piso para atornillar chufe y chufebu,
    agujeros en las paredes para pasar los cables de poder
    6 revisiones en dos meses: cada impresión es un prototipo
    se vende a 7.000 CLP: más barata que chufebu (10.000 CLP),
    porque la impresora automatiza el trabajo, y chufebu se suelda a mano
    tornillos M3 que se atornillan con los dedos, sin herramientas
    oshwa CL000013, licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    medidas 207.6 × 132.8 × 64.4 mm, 60 mm de profundidad útil
    aloja chufe, chufebu y módulos 3U
    revisiones: v0.1 rev-a a rev-e y v1.0 rev-a, octubre y noviembre 2026
  `,

  // empezar a cargar la foto
  cargar(p) {
    cargarGaleria(p, foto);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto a la izquierda, apilado, mismo tamano que atenu y suma
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // foto grande a la derecha, casi todo el alto
    dibujarFoto(p, foto, 48 * p.width / 100, 12 * p.height / 100, 44 * p.width / 100, 82 * p.height / 100);
  },
};
