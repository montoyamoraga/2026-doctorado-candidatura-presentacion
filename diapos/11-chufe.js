import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de chufe
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
// fuente: https://github.com/piruetasxyz/chufe
const secciones = [
  {
    subtitulo: 'chufe',
    parametros: [
      ['descripción', 'fuente de alimentación eurorack'],
      ['entrada', '12 V DC por jack, con protección contra polaridad inversa'],
      ['salidas', ['+12 V', '-12 V', '+5 V']],
      ['conversión', 'convertidor DC-DC aislado de 20 W y regulador lineal L7805'],
      ['conectores', '2 headers eurorack de 16 pines'],
      ['placa', '50 × 65 mm, 2 capas'],
    ],
  },
  {
    subtitulo: 'publicación',
    parametros: [
      ['diseño', 'kicad 10'],
      ['licencias', ['CERN-OHL-P-2.0', 'CC-BY-SA-4.0']],
      ['oshwa', ['rev-a CL000011', 'rev-b CL000014']],
      ['revisiones', ['v0.1 rev-a, octubre 2026', 'v0.1 rev-b, noviembre 2026']],
      ['documentación', 'piruetas.xyz/chufe'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > fuentes de poder > chufe)
  ruta: ['fuentes de poder', 'chufe'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    chufe es la fuente de alimentación del sistema
    convierte 12 V de un adaptador común en los rieles de eurorack: +12 V, -12 V y +5 V
    entrada protegida contra polaridad inversa
    ±12 V salen de un convertidor DC-DC aislado de 20 W
    +5 V sale de un regulador lineal L7805, alimentado desde +12 V
    4 LEDs (entrada y cada riel), para ver de un vistazo que todo funciona

    dos revisiones fabricadas y probadas este año:
    rev-a en octubre, rev-b en noviembre
    rev-b: dos headers de 16 pines, pistas más anchas, sin electrolíticos

    hardware abierto: CERN-OHL-P-2.0, documentación CC-BY-SA-4.0
    certificado por OSHWA: rev-a CL000011, rev-b CL000014
    diseño en kicad, con biblioteca propia para el convertidor

    créditos: matías serrano revisó esquemático y PCB

    pendiente para rev-1: condensadores en la entrada y salidas del convertidor
    (todos cerámicos, para que la placa dure más)

    siguiente: chufebu, el bus que chufe alimenta
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
