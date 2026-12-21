import { colores, crearGaleria, cargarGaleria, dibujarFoto, dibujarTextoEnBloques } from '../estilo.js';

// diapo de cita de peter blasser, como la diapo de atom:
// la cita partida en lineas y bloques, la fuente abajo en gris
// el neologismo va en rosado (sintetizar sintetizadores)
// fuente: blasser, stores at the mall, tesis de magíster en música,
// wesleyan university, 2005, p. 41, nota al pie 24
// (la cita va en ingles, como en el original, y la traduccion en las notas)
const gris = colores.gris;
const rosado = colores.rosado;

const bloques = [
  [
    '"I thus submit my activities',
    'in synthesis of synthesizers,',
    ['“synthesynthesis,”', rosado],
    'as the primary thesis herein."',
  ],
  [
    ['# blasser, stores at the mall,', gris],
    ['# 2005, p. 41', gris],
  ],
];

// circuito de papel old mr. grassi, de ciat-lonbarde (peter blasser):
// arriba la vista de componentes, abajo las pistas
// convertido de png a jpg con fondo blanco en imagenes/blasser/
const galeria = crearGaleria([
  ['./imagenes/blasser/old-mr-grassi.jpg', 'old mr. grassi'],
]);

export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > sintesíntesis > peter blasser)
  ruta: ['popusintesíntesis', 'sintesíntesis', 'peter blasser'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    (leer la cita, y traducir:)
    "así, presento mis actividades en síntesis de sintetizadores,
    sintesíntesis, como la tesis principal de este trabajo"

    peter blasser: artista, luthier y empresario estadounidense, en berlín
    ciat-lonbarde, shbobo, tocante
    celebra las soldaduras, los aserrines, las imperfecciones
    publica sus circuitos: una respuesta a la industria de cajas negras

    la imagen: old mr. grassi, un circuito de papel de ciat-lonbarde
    publicado para imprimir, armar y soldar en casa
  `,

  // cargar la foto al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // cita a la izquierda, foto a la derecha, como en las diapos de las placas
    dibujarTextoEnBloques(p, bloques, { x: 10 * p.width / 100, ancho: 35 * p.width / 100 });
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
