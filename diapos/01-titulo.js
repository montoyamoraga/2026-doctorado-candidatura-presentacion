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

// diapo de titulo
export default {
  // nombre corto de la diapo, para las paginas de notas
  // (esta diapo no tiene ruta, porque no lleva migas de pan)
  nombre: 'título',

  // notas para presentar (se ven en notas.html, en el celular)
  notas: ``,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margen de 10% a cada lado
    const x = 10 * p.width / 100;
    const anchoMaximo = 80 * p.width / 100;

    // cada linea se ve como: parametro = "valor"
    const lineas = parametros.map(([parametro, valor]) => parametro + ' = "' + valor + '"');
    p.textSize(calcularTamano(p, lineas, anchoMaximo, tamanos.textoTitulo));

    parametros.forEach(([parametro, valor], i) => {
      // desde 40% del alto, cada 9%, para que la ultima linea quede en 85%
      dibujarParametro(p, parametro, valor, x, (40 + 9 * i) * p.height / 100);
    });
  },
};
