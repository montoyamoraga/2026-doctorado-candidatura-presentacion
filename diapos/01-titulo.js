import { colores, tamanos, dibujarParametro, calcularTamano } from '../estilo.js';

// parametros de la diapo de titulo
// ordenados de lo general a lo particular
const parametros = [
  ['fecha', '21 de diciembre de 2026'],
  ['institución', 'idea usach'],
  ['programa', 'doctorado en artes y humanidades'],
  ['examen', 'candidatura'],
  ['título', 'popusintesíntesis'],
  ['persona', 'aarón montoya moraga'],
];

// comentario arriba de los parametros
const comentario = '# coordenadas';

// diapo de titulo
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > título)
  ruta: ['título'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    popusintesíntesis: la síntesis popular de sintetizadores
    investigación artística: conceptualización, práctica y materialización
    pregunta: cómo sintetizar sintetizadores de forma pública, abierta,
    reparable, legible, asequible y artesanal
    para popularizar la producción de ruidos y conocimientos técnicos
    lugar de enunciación: chile 2026, alto consumo y baja producción
    electrónica y computacional
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margen de 10% a cada lado
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;

    // cada linea se ve como: parametro = "valor"
    const lineas = parametros.map(([parametro, valor]) => parametro + ' = "' + valor + '"');
    p.textSize(calcularTamano(p, [comentario, ...lineas], anchoMaximo, tamanos.textoTitulo));

    // comentario de python en gris, una linea arriba de los parametros (31%)
    p.textAlign(p.LEFT, p.BASELINE);
    p.fill(...colores.gris);
    p.text(comentario, x, 31 * p.height / 100);

    parametros.forEach(([parametro, valor], i) => {
      // desde 40% del alto, cada 9%, para que la ultima linea quede en 85%
      dibujarParametro(p, parametro, valor, x, (40 + 9 * i) * p.height / 100);
    });
  },
};
