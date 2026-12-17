import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de equipo
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [persona, rol]
// (agregar aqui mas personas)
const secciones = [
  {
    subtitulo: 'equipo, colaboradores constantes de los últimos 2 años',
    parametros: [
      ['matías serrano', 'genio electrónico'],
      ['janis sepúlveda', ['project manager', 'asistente']],
      ['mateo arce', ['gráficas', 'software']],
      ['bernardita jesús', 'hardware'],
      ['camila ramírez', 'soldadura'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # equipo, colaboradores constantes de los últimos 2 años
// matías serrano = "genio electrónico"
// janis sepúlveda = ["project manager", "asistente"]
// ...
const lineas = lineasDeSecciones(secciones);

// diapo de equipo
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > equipo)
  ruta: ['equipo'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    equipo: este trabajo no lo hice solo
    agradecer a quienes han sido colaboradores cercanos
    durante los últimos 2 años
    en diseño, fabricación, pruebas, documentación y talleres
    matías serrano, genio electrónico

    janis sepúlveda, project manager, asistente
    mateo arce, gráficas y software
    bernardita jesús, hardware
    camila ramírez, soldadura
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
