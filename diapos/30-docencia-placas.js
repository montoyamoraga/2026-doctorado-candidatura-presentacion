import { colores, crearGaleria, cargarGaleria, dibujarFoto, dibujarSegmentos, fuentes } from '../estilo.js';

// diapo de placas de estudiantes en los talleres de docencia
// fotos del portafolio de calificacion udp 2026, seccion "del prototipo al instrumento"
// y "del taller a ciudad de mexico", recortadas a 4:3 en imagenes/docencia/
// los pies de foto no nombran a estudiantes (pedir autorizacion antes de nombrarles)
// 2025-placa-propia: luz de noche, interior, DIS8644 2025-1
// 2026-placas-examen: placas del examen, DIS8644 2026-1
// 2026-vitrina: vitrina sonica, examen del grupo 03, DIS8644 2026-1
// 2026-sin-te: sin_te, examen del grupo 02, DIS8644 2026-1, en design week mexico 2026
const fotos = [
  [crearGaleria([['./imagenes/docencia/2025-placa-propia.jpg', '']]), '2025: placa'],
  [crearGaleria([['./imagenes/docencia/2026-placas-examen.jpg', '']]), '2026: placas del examen'],
  [crearGaleria([['./imagenes/docencia/2026-vitrina.jpg', '']]), '2026: sistema modular'],
  [crearGaleria([['./imagenes/docencia/2026-sin-te.jpg', '']]), 'design week méxico 2026'],
];

// diapo de las placas de estudiantes
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja bajo el acto trabajo avanzado: docencia)
  ruta: ['docencia', 'placas'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    en los talleres, estudiantes dibujan sus placas en kicad,
    las mandamos a fabricar, y ellos las sueldan y prueban.
    2026: seis grupos diseñan módulos de un mismo sistema,
    y el examen termina en concierto.
    sin_te, de este taller, está en design week méxico 2026.
    el aula es donde se pone a prueba la popusintesíntesis.

    --- para preguntas
    2025: primera versión, luz y sonido; placas propias en carcasas a medida
    2026: segunda versión, lo sonoro y lo modular
    cada grupo diseña dos módulos, y cada instrumento final usa placas de otros grupos
    sin_te: sintetizador modular del taller 2026-1, en inédito universitario,
    uno de los cuatro proyectos de la escuela en design week méxico 2026
  `,

  // cargar las fotos al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    for (const [galeria] of fotos) {
      cargarGaleria(p, galeria);
    }
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo arriba a la izquierda, como en la diapo de docencia
    p.textFont(fuentes.terminal);
    p.textSize(48);
    dibujarSegmentos(p, [['docencia', colores.acento]], 10 * p.width / 100, 20 * p.height / 100);

    // grilla de 2 x 2 fotos 4:3, con su pie de foto debajo
    const tamanoTexto = 22;
    // separacion horizontal amplia, para que los pies de foto no se toquen
    const separacion = 3 * p.width / 100;
    const separacionHorizontal = 8 * p.width / 100;
    const yArriba = 25 * p.height / 100;
    const yAbajo = 96 * p.height / 100;
    const altoTexto = 2 * tamanoTexto;
    const altoFoto = (yAbajo - yArriba - 2 * altoTexto - separacion / 2) / 2;
    const anchoFoto = altoFoto * 4 / 3;
    const xInicial = p.width / 2 - anchoFoto - separacionHorizontal / 2;
    fotos.forEach(([galeria, pie], i) => {
      const x = xInicial + (i % 2) * (anchoFoto + separacionHorizontal);
      const y = yArriba + Math.floor(i / 2) * (altoFoto + altoTexto + separacion / 2);
      dibujarFoto(p, galeria, x, y, anchoFoto, altoFoto);
      p.textSize(tamanoTexto);
      p.textAlign(p.CENTER, p.CENTER);
      p.noStroke();
      p.fill(...colores.acento);
      p.text(pie, x + anchoFoto / 2, y + altoFoto + altoTexto / 2);
    });
  },
};
