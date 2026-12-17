import { colores, tamanos, dibujarParametro, calcularTamano } from '../estilo.js';

// parametros de la diapo de titulo
const parametros = [
  ['título', 'popusintesíntesis'],
  ['autor', 'aarón montoya moraga'],
  ['examen', 'candidatura'],
  ['programa', 'doctorado en artes y humanidades'],
];

// diapo de titulo
export default {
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
      dibujarParametro(p, parametro, valor, x, (50 + 10 * i) * p.height / 100);
    });
  },
};
