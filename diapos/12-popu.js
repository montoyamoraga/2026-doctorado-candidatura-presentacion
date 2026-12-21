import { colores, lineasDeSecciones, dibujarBloque, dibujarResaltado } from '../estilo.js';

// partes de la palabra popusintesíntesis,
// resaltando popu, en verde como lo popular
const partes = [
  ['popu', true],
  ['sintesíntesis', false],
];

// secciones de la diapo de popu
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'popu',
    parametros: [
      ['referentes', ['tatsuya takahashi', 'manuel scorza']],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # popu
// referentes = ["tatsuya takahashi", "manuel scorza"]
const lineas = lineasDeSecciones(secciones);

// diapo de popu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: popu)
  ruta: ['popu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popu: lo popular como signo sobrecargado
    tres acepciones:
    educación popular de paulo freire
    lo masivo y asequible: takahashi y scorza
    lo público y abierto: oshwa, cern
    abrir es necesario pero insuficiente: también legible, documentado, en español
    un sintetizador es popular si:
    materiales baratos y sin escasez, licencias permisivas,
    documentación en español, reparable, clonable, modificable,
    e invita al ruido y a la experimentación
    sueño: sintetizadores como las guitarras arrumbadas en las esquinas de las casas
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // palabra grande arriba
    dibujarResaltado(p, partes, 40 * p.height / 100, 80 * p.width / 100, colores.verde);

    // referentes debajo
    dibujarBloque(p, lineas, 50 * p.height / 100);
  },
};
