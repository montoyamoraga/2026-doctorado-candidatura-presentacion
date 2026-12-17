import { colores, dibujarResaltado } from '../estilo.js';

// diapo de espera, antes de empezar
// es la diapo 00, para que el contenido empiece en la 01
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > en breve comenzamos)
  ruta: ['en breve comenzamos'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // texto grande en rosado, a media altura
    dibujarResaltado(p, [['en breve comenzamos', true]], 50 * p.height / 100);
  },
};
