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
      ['ejemplares', 'casi un millón, a bajo costo'],
    ],
  },
  {
    subtitulo: 'citas',
    parametros: [
      ['fuentes', ['aguirre 2017', 'gras 2001']],
      ['bibliografía', 'piruetas.xyz/popusintesintesis/#bibliografia'],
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
    precedente: festivales del libro, 1956–1960
    aguirre 2017, políticas de la memoria 17, doi 10.47195/17.67
    gras miravet 2001, revista iberoamericana 197, pp. 741-754
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
