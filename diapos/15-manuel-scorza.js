import { colores, crearGaleria, cargarGaleria, dibujarFoto, dibujarTextoEnBloques } from '../estilo.js';

// diapo de manuel scorza y populibros peruanos (junta las antiguas diapos de scorza y de populibros)
// cita a la izquierda, como las diapos de blasser y takahashi, foto a la derecha
// fuente de la cita: aguirre 2017, políticas de la memoria 17, p. 221 (conclusión)
// la cita sigue: "que, quizás, sin esas ediciones populares no hubieran jamás puesto sus manos
// en un libro de Shakespeare, Flaubert, Sartre o Vargas Llosa." (va completa en las notas)
// "de miles de hogares" en verde, como lo popular (popu)
const gris = colores.gris;
const verde = colores.verde;

const bloques = [
  [
    '"Aproximadamente',
    'un millón de libros',
    'ocuparon un espacio',
    'en los estantes',
    ['de miles de hogares…"', verde],
  ],
  [['# carlos aguirre, 2017, p. 221', gris]],
];

// foto de la colección completa de populibros peruanos
// origen: publicación de pedro arriola en facebook
// https://www.facebook.com/pedro.arriola.50/photos/la-colecci%C3%B3n-completa-de-los-populibros-peruanos-despu%C3%A9s-de-m%C3%A1s-de-20-a%C3%B1os-de-an/1062057350477332/
// recortada para quitar el marco, en imagenes/populibros/
const galeria = crearGaleria([
  ['./imagenes/populibros/coleccion.jpg', 'populibros peruanos'],
]);

// diapo de manuel scorza
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu > manuel scorza)
  ruta: ['popusintesíntesis', 'popu', 'manuel scorza'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    manuel scorza, escritor y editor peruano, 1928–1983
    populibros peruanos, 1963–1965: 64 títulos, cerca de un millón de ejemplares
    antes: festivales del libro, 1956–1960
    como takahashi: lo popular como masivo y a bajo costo, pero en libros
    "vamos a quitarle el frac al libro, vamos a ponerlo en mangas de camisa"

    (leer la cita, sigue:) "que, quizás, sin esas ediciones populares
    no hubieran jamás puesto sus manos en un libro
    de shakespeare, flaubert, sartre o vargas llosa"
    se vendían en kioskos, fábricas, cuarteles y escuelas

    aguirre también critica una visión jerárquica y hasta paternalista de la cultura
    tomo lo masivo y asequible, no la jerarquía

    la foto: la colección completa, reunida por pedro arriola
  `,

  // cargar la foto al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // cita a la izquierda, foto a la derecha
    dibujarTextoEnBloques(p, bloques, { x: 10 * p.width / 100, ancho: 35 * p.width / 100 });
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
