import { colores, dibujarBloque } from '../estilo.js';

// guiatura
const guiatura = 'cynthia shuffer';

// evaluadores, uno por linea
// (agregar aqui mas personas)
const evaluadores = [
  'felipe cussen',
  'josé santos herceg',
  'carolina espinoza',
];

// lineas de codigo estilo python que se muestran en la diapo,
// con una linea en blanco entre comision, guiatura y evaluadores:
//
// # comisión
//
// guiatura = "cynthia shuffer"
//
// evaluadores = [
//     "felipe cussen",
//     "josé santos herceg",
//     "carolina espinoza",
// ]
const enBlanco = [['', colores.blanco]];
const lineas = [
  [['# comisión', colores.gris]],
  enBlanco,
  [['guiatura', colores.acento], [' = ', colores.acento], ['"' + guiatura + '"', colores.blanco]],
  enBlanco,
  [['evaluadores', colores.acento], [' = ', colores.acento], ['[', colores.blanco]],
  ...evaluadores.map((persona) => [['    "' + persona + '",', colores.blanco]]),
  [[']', colores.blanco]],
];

// diapo de comision
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > comisión)
  ruta: ['comisión'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    gracias al público y a la comisión que nos acompaña en esta candidatura de un proyecto transdisciplinar, y quiero destacar la transdisciplinariedad de la comisión.

    cynthia shuffer:
    profesora guía de esta tesis, artista, curadora, investigadora en idea usach

    felipe cussen:
    poeta, artista sonoro, dj, director fundador del doctorado en artes y humanidades de idea usach que hoy nos convoca

    josé santos herceg:
    filósofo, autor del libro la tiranía del paper, artista marcial de idea usach

    carolina espinoza:
    física, compositora, guitarrista, directora del laboratorio de luthería postdigital en universidad de chile
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarBloque(p, lineas);
  },
};
