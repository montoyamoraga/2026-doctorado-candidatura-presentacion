import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de populibros
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'populibros',
    parametros: [
      ['años', '1963–1965'],
      ['precedente', 'festivales del libro, 1956–1960'],
      ['descripción', 'más de 60 títulos, casi un millón de ejemplares a bajo costo en perú'],
      ['relación', 'tomo la búsqueda de costos bajos mediante producción masiva'],
    ],
  },
  {
    // fuente: https://ojs.politicasdelamemoria.cedinci.org/index.php/PM/article/view/67
    subtitulo: 'cita populibros',
    parametros: [
      ['autor', 'carlos aguirre'],
      ['título', 'vamos a quitarle el frac al libro, vamos a ponerlo en mangas de camisa'],
      ['subtítulo', 'el proyecto editorial populibros peruanos (1963-1965)'],
      ['revista', 'políticas de la memoria, núm. 17'],
      ['año', '2017'],
      ['doi', '10.47195/17.67'],
    ],
  },
  {
    // fuente: https://www.cervantesvirtual.com/obra-visor/manuel-scorza-y-la-internacionalizacin-del-mercado-literario-latinoamericano-del-patronato-del-libro-peruano-a-la-organizacin-continental-de-los-festivales-del-libro-19561960-0/html/02178f32-82b2-11df-acc7-002185ce6064_3.html
    // ficha: https://www.cervantesvirtual.com/nd/ark:/59851/bmcqr5b7
    subtitulo: 'cita festivales del libro',
    parametros: [
      ['autora', 'dunia gras'],
      ['título', 'manuel scorza y la internacionalización del mercado literario latinoamericano'],
      ['subtítulo', 'del patronato del libro peruano a la organización continental de los festivales del libro (1956-1960)'],
      ['edición', 'biblioteca virtual miguel de cervantes'],
      ['año', '...'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de populibros
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu > manuel scorza > populibros)
  ruta: ['popusintesíntesis', 'popu', 'manuel scorza', 'populibros'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    populibros peruanos, operativa entre 1963 y 1965
    más de 60 títulos, casi un millón de ejemplares a bajo costo en perú
    "vamos a quitarle el frac al libro, vamos a ponerlo en mangas de camisa"
    tomo de aquí la búsqueda de costos bajos mediante producción masiva
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
