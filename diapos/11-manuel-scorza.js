import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de manuel scorza
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// (agregar aqui mas secciones y parametros)
const secciones = [
  {
    subtitulo: 'manuel scorza',
    parametros: [
      ['país', 'perú'],
      ['oficio', 'escritor'],
      ['años', '1928–1983'],
      ['descripción', 'escritor y editor, fundador de populibros peruanos'],
      ['relación', 'lo popular como masivo y a bajo costo, en los libros, en paralelo a takahashi'],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de manuel scorza
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > popusintesíntesis > popu > manuel scorza)
  ruta: ['popusintesíntesis', 'popu', 'manuel scorza'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    escritor peruano
    fundó la empresa populibros peruanos
    conexión paralela a takahashi: lo popular como masivo y a bajo costo,
    pero en los libros
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
