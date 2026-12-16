// valores de estilo compartidos
// por todas las diapos

// colores usados
// (como numeros en escala de grises,
// p5 los acepta directo en fill, background, etc.)
export const colores = {
  blanco: [255],
  negro: [0],
  rojo: [255, 0, 0],
  verde: [0, 255, 0],
  azul : [0, 0, 255],
  rosado: [255, 105, 180],
};

// tamanos usados
export const tamanos = {
  textoTitulo: 48,
};

// tipografia monoespaciada
// para la estetica de terminal
export const fuentes = {
  terminal: 'monospace',
};

// calcula el tamano de texto para que
// la linea mas larga quepa en anchoMaximo,
// sin pasar de tamanoMaximo
export function calcularTamano(p, lineas, anchoMaximo, tamanoMaximo) {
  p.textFont(fuentes.terminal);
  p.textSize(tamanoMaximo);

  // ancho de un caracter monoespaciado al tamano maximo
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');

  // largo en caracteres de la linea mas larga
  const largoMaximo = Math.max(...lineas.map((l) => l.length));

  const anchoLinea = anchoCaracter * largoMaximo;
  if (anchoLinea <= anchoMaximo) {
    return tamanoMaximo;
  }
  return tamanoMaximo * anchoMaximo / anchoLinea;
}

// dibuja una linea estilo python
// parametro = "valor"
// con el parametro en rosado y el valor en blanco
export function dibujarParametro(p, parametro, valor, x, y) {
  p.textFont(fuentes.terminal);
  p.textAlign(p.LEFT, p.BASELINE);

  const etiqueta = parametro + ' = ';

  p.fill(...colores.rosado);
  p.text(etiqueta, x, y);

  // en p5 2.x textWidth ignora los espacios al final,
  // asi que como la fuente es monoespaciada
  // medimos el ancho de un caracter y lo multiplicamos
  // (restamos 'mm' - 'm' porque textWidth mide solo la tinta visible,
  // y la diferencia da el avance real de un caracter)
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
  const anchoEtiqueta = anchoCaracter * etiqueta.length;

  p.fill(...colores.blanco);
  p.text('"' + valor + '"', x + anchoEtiqueta, y);
}

// dibuja una linea hecha de segmentos de distintos colores
// segmentos es una lista de [texto, color]
// por ejemplo: [['for ', colores.rosado], ['persona', colores.blanco]]
export function dibujarSegmentos(p, segmentos, x, y) {
  p.textFont(fuentes.terminal);
  p.textAlign(p.LEFT, p.BASELINE);

  // mismo truco que en dibujarParametro
  // para el ancho real de un caracter
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');

  let columna = 0;
  for (const [texto, color] of segmentos) {
    p.fill(...color);
    p.text(texto, x + columna * anchoCaracter, y);
    columna += texto.length;
  }
}
