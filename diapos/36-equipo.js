import { colores, tamanos, fuentes, calcularTamano, dibujarSegmentos } from '../estilo.js';

// secciones de la diapo de equipo
// cada seccion tiene un subtitulo (se muestra como comentario de python)
// y una lista de parametros [persona, rol]
// (agregar aqui mas personas)
const secciones = [
  {
    subtitulo: 'equipo piruetas SpA',
    parametros: [
      ['matías serrano', ['filosofía', 'electrónica', 'co-docencia']],
      ['janis sepúlveda', ['project manager', 'asistente']],
      ['mateo arce', ['gráficas', 'software']],
      ['bernardita jesús', ['hardware', 'código']],
      ['camila ramírez', ['electrónica', 'soldadura']],
    ],
  },
];

// en la diapo, cada persona en dos lineas, con espacio entre personas:
//
// # equipo piruetas SpA
//
// matías serrano =
// ["filosofía", "electrónica", "co-docencia"]
//
// janis sepúlveda =
// ["project manager", "asistente"]
// ...

// valor como en python: texto entre comillas, o lista de textos
function textoDeValor(valor) {
  if (Array.isArray(valor)) {
    return '[' + valor.map((v) => '"' + v + '"').join(', ') + ']';
  }
  return '"' + valor + '"';
}

// alto de cada linea y espacio extra entre personas, relativos al tamano de texto
const interlineado = 1.3;
const espacioEntrePersonas = 0.9;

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
    matías serrano, filosofía, electrónica y co-docencia

    janis sepúlveda, project manager, asistente
    mateo arce, gráficas y software
    bernardita jesús, hardware y código
    camila ramírez, electrónica y soldadura
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    const { subtitulo, parametros } = secciones[0];
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;
    // el bloque va entre 13% y 95% del alto, bajo las migas de pan
    const yArriba = 13 * p.height / 100;
    const altoMaximo = 82 * p.height / 100;

    // alto total del bloque, en unidades del tamano de texto:
    // subtitulo, espacio, y cada persona en dos lineas con espacio entre ellas
    const unidades = interlineado + espacioEntrePersonas
      + parametros.length * 2 * interlineado
      + (parametros.length - 1) * espacioEntrePersonas;

    // tamano que cabe a lo ancho y a lo alto
    p.textFont(fuentes.terminal);
    const textos = ['# ' + subtitulo, ...parametros.flatMap(([persona, valor]) => [persona + ' =', textoDeValor(valor)])];
    let tamano = calcularTamano(p, textos, anchoMaximo, tamanos.textoCuerpo);
    tamano = Math.min(tamano, altoMaximo / unidades);
    p.textSize(tamano);

    // centrar el bloque verticalmente
    let y = yArriba + (altoMaximo - unidades * tamano) / 2 + tamano;
    dibujarSegmentos(p, [['# ' + subtitulo, colores.gris]], x, y);
    y += (interlineado + espacioEntrePersonas) * tamano;
    for (const [persona, valor] of parametros) {
      dibujarSegmentos(p, [[persona, colores.acento], [' =', colores.acento]], x, y);
      y += interlineado * tamano;
      dibujarSegmentos(p, [[textoDeValor(valor), colores.blanco]], x, y);
      y += (interlineado + espacioEntrePersonas) * tamano;
    }
  },
};
