import { colores, crearGaleria, cargarGaleria, dibujarGaleria } from '../estilo.js';

// fotos de las placas soldadas de relo y parla
// fuente: formulario de proyecto de tesis, seccion trabajo avanzado
// (copiadas a imagenes/ para que la presentacion funcione sin internet)
const galeria = crearGaleria([
  ['./imagenes/relo/foto.jpg', 'relo: reloj'],
  ['./imagenes/parla/foto.jpg', 'parla: popuparlas'],
]);

// diapo de relo y parla
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > relo y parla)
  ruta: ['relo y parla'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    relo: controla la velocidad de una señal de reloj,
    para secuenciadores sonoros y visuales
    primera versión en junio de 2026, ya se usa en aula en diseño udp

    parla: amplificador, de su propia línea, popuparlas
    la hago por el alto costo de los parlantes portátiles,
    y porque hoy la tendencia son parlantes con bluetooth, pero sin entrada de línea
    primera iteración en enero de 2026, mono, con LM386
    segunda iteración en junio de 2026, estéreo, con PAM8403D
    gráficas de mateo arce, placas y estándares eléctricos con matías serrano
  `,

  // cargar las imagenes al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    dibujarGaleria(p, galeria);
  },
};
