import { colores, lineasDeSecciones, dibujarBloque } from '../estilo.js';

// secciones de la diapo de carcasa
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [parametro, valor]
const secciones = [
  {
    subtitulo: 'bote',
    parametros: [
      ['descripción', 'carcasa eurorack de 40 HP'],
    ],
  },
];

// lineas de codigo estilo python que se muestran en la diapo:
//
// # bote
// descripción = "carcasa eurorack de 40 HP"
const lineas = lineasDeSecciones(secciones);

// diapo de carcasa
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > carcasa)
  ruta: ['carcasa'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    carcasas paramétricas: en vez de casos puntuales,
    herramientas publicadas para calcular y componer carcasas
    la carcasa hace usables las perillas, los botones y los nodos de interconexión
    en la docencia de diseño en chile predomina el clic visual,
    no lo textual ni lo paramétrico
    contrapunto: matías serrano prefiere circuitos expuestos,
    con documentación, poemas y gráficas serigrafiadas en la placa
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
