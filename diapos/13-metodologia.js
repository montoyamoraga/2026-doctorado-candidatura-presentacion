import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de metodología
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
// fuente: formulario de proyecto de tesis, candidatura-doctorado-artes-y-humanidades, sección metodología
const secciones = [
  {
    subtitulo: 'metodología',
    parametros: [
      ['enfoque', 'investigación desde la práctica artística'],
      ['referentes', 'revisión bibliográfica, artística, comercial y técnica'],
      ['electrónica', 'prototipado iterativo de módulos'],
      ['computación', 'prototipado iterativo con control de versiones, en repositorios públicos'],
      ['documentación', 'en paralelo al desarrollo'],
      ['validación', ['docencia', 'uso artístico', 'publicación abierta']],
    ],
  },
];

const lineas = lineasDeSecciones(secciones);

// diapo de metodología
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > metodología)
  ruta: ['metodología'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    investigación desde la práctica artística:
    conocimiento desde el diálogo entre artista y materiales
    fabricante, circuito y sintetizador, como en el poema de don buchla de 1971
    metáfora: los sintetizadores como patinetas,
    y la tesis como la construcción de un skatepark
    diseño, fabricación y documentación son inseparables
    cada prototipo se evalúa con los criterios de lo popular
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
