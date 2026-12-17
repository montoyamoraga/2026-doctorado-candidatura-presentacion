import { colores, tamanos, fuentes, calcularTamano } from '../estilo.js';

// plan de trabajo de la segunda mitad del doctorado, como carta gantt
// cada tarea es [nombre, mes de inicio, mes de fin],
// contando los meses desde 1 (enero 2027) hasta 24 (diciembre 2028)
// fuente: formulario de proyecto de tesis, seccion plan de trabajo
// (agregar o cambiar tareas aqui)
const tareas = [
  ['docencia pregrado', 3, 23],
  ['prototipado módulos', 2, 7],
  ['prototipado computacional', 1, 12],
  ['tesis borrador 1', 2, 7],
  ['manuales de uso', 8, 11],
  ['tesis borrador 2', 9, 13],
  ['preparación defensa', 9, 19],
  ['defensa de tesis', 20, 22],
];

// años que cubre la carta, 12 meses cada uno
const anos = ['2027', '2028'];
const totalMeses = anos.length * 12;

// diapo del plan de trabajo
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > plan de trabajo)
  ruta: ['plan de trabajo'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    segunda mitad: desde esta candidatura, fines de 2026,
    hasta el fin del doctorado, fines de 2028
    2027: prototipado de módulos y computacional, primer borrador de tesis
    después: manuales de uso, segundo borrador, preparación de la defensa
    defensa de tesis entre agosto y octubre de 2028
    la docencia de pregrado sigue durante todo el periodo
  `,

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);

    // margenes: la carta va de 10% a 90% del ancho, y de 20% a 90% del alto
    const x = 10 * p.width / 100;
    const ancho = 80 * p.width / 100;
    const yArriba = 20 * p.height / 100;
    const alto = 70 * p.height / 100;

    // columna de nombres a la izquierda, del ancho del nombre mas largo
    const nombres = tareas.map(([nombre]) => nombre);
    const tamano = calcularTamano(p, nombres, 30 * ancho / 100, tamanos.textoCuerpo);
    p.textFont(fuentes.terminal);
    p.textSize(tamano);
    const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
    const anchoNombres = (Math.max(...nombres.map((n) => n.length)) + 2) * anchoCaracter;

    // la grilla de meses ocupa el resto del ancho
    const xGrilla = x + anchoNombres;
    const anchoMes = (ancho - anchoNombres) / totalMeses;
    // 2 filas de encabezado (años y trimestres) y una fila por tarea
    const filasEncabezado = 2;
    const altoFila = alto / (tareas.length + filasEncabezado);
    const yTareas = yArriba + filasEncabezado * altoFila;

    // lineas verticales: tenues entre trimestres, mas marcadas entre años
    p.strokeWeight(1);
    for (let mes = 0; mes <= totalMeses; mes += 3) {
      const xLinea = xGrilla + mes * anchoMes;
      const esAno = mes % 12 === 0;
      p.stroke(...(esAno ? colores.gris : colores.grisOscuro));
      p.line(xLinea, esAno ? yArriba : yArriba + altoFila, xLinea, yArriba + alto);
    }
    p.noStroke();

    // años arriba, como comentarios de python
    p.textAlign(p.LEFT, p.BASELINE);
    p.fill(...colores.gris);
    anos.forEach((ano, i) => {
      p.text('# ' + ano, xGrilla + i * 12 * anchoMes + anchoCaracter / 2, yArriba + altoFila * 0.6);
    });

    // trimestres debajo, centrados en sus 3 meses: T1, T2, T3, T4
    p.textAlign(p.CENTER, p.BASELINE);
    for (let trimestre = 0; trimestre < totalMeses / 3; trimestre++) {
      const xCentro = xGrilla + (trimestre * 3 + 1.5) * anchoMes;
      p.text('T' + (trimestre % 4 + 1), xCentro, yArriba + altoFila * 1.6);
    }
    p.textAlign(p.LEFT, p.BASELINE);

    // una fila por tarea: nombre en rosado, barra en blanco
    tareas.forEach(([nombre, inicio, fin], i) => {
      const yFila = yTareas + i * altoFila;
      p.fill(...colores.rosado);
      p.text(nombre, x, yFila + altoFila * 0.6);
      p.fill(...colores.blanco);
      p.rect(xGrilla + (inicio - 1) * anchoMes, yFila + altoFila * 0.25, (fin - inicio + 1) * anchoMes, altoFila * 0.5);
    });
  },
};
