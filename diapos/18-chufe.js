import { colores, dibujarApilado, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// imagen de la placa: por ahora el render 3D,
// para cambiarla por una foto, reemplazar la ruta
// (guardada en imagenes/ para que la presentacion funcione sin internet)
const foto = crearGaleria([['./imagenes/chufe/perspectiva.png', 'chufe']]);

// parametros de la diapo, apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
// oshwa uid: el de la revision actual, rev-b
const parametros = [
  ['descripción', 'fuente de alimentación eurorack'],
  ['salidas', ['+12 V', '-12 V', '+5 V']],
  ['precio de venta', '35.000 CLP'],
  ['docs', 'piruetas.xyz/chufe'],
  ['oshwa uid', 'CL000014'],
];

// diapo de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufe)
  ruta: ['fuentes de poder', 'chufe'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufe: la fuente de alimentación del sistema
    de 9 a 15 V de un adaptador común a +12 V, -12 V y +5 V
    convertidor DC-DC aislado para ±12 V, regulador L7805 para +5 V
    dos revisiones fabricadas y probadas, certificada por OSHWA
    entrada de 9 a 15 V DC por jack, con protección contra polaridad inversa
    placa 50 × 65 mm, 2 capas, 2 headers eurorack de 16 pines
    kicad 10, licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    oshwa rev-a CL000011, rev-b CL000014
  `,

  // empezar a cargar la foto
  cargar(p) {
    cargarGaleria(p, foto);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // texto a la izquierda, apilado, mismo tamano que bote, atenu y suma
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // foto grande a la derecha, casi todo el alto
    dibujarFoto(p, foto, 48 * p.width / 100, 12 * p.height / 100, 44 * p.width / 100, 82 * p.height / 100);
  },
};
