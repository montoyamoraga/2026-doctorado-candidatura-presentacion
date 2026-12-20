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
  // gris para comentarios, como en un editor de codigo
  gris: [128],
  // gris oscuro para lo que queda apagado junto a un resaltado
  grisOscuro: [50],
};

// tamanos usados
export const tamanos = {
  textoTitulo: 48,
  // texto del contenido, mas chico que el titulo
  textoCuerpo: 32,
  // migas de pan arriba de las diapos
  textoMigas: 20,
  // palabra grande resaltada, como popusintesíntesis
  textoResaltado: 96,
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

// raiz de las migas de pan,
// el primer nivel de la ruta en todas las diapos
export const raizMigas = 'candidatura';

// dibuja las migas de pan arriba de la diapo,
// por ejemplo:  candidatura > fuentes de poder          02/05
// ruta es la lista de temas de la diapo, ej: ['fuentes de poder']
// numero es la diapo actual (desde 0) y total es el numero de la ultima diapo
export function dibujarMigas(p, ruta, numero, total) {
  const y = 7 * p.height / 100;
  const xIzquierda = 10 * p.width / 100;
  const xDerecha = 90 * p.width / 100;

  // numero de diapo con dos digitos: 02/05
  const contador = String(numero).padStart(2, '0') + '/' + String(total).padStart(2, '0');

  // segmentos: niveles anteriores en gris, el tema actual en rosado
  const niveles = [raizMigas, ...ruta];
  const segmentos = [];
  niveles.forEach((nivel, i) => {
    if (i > 0) {
      segmentos.push([' > ', colores.gris]);
    }
    const esActual = i === niveles.length - 1;
    segmentos.push([nivel, esActual ? colores.rosado : colores.gris]);
  });

  // tamano que deja espacio para el contador a la derecha
  const textoMigas = segmentos.map(([texto]) => texto).join('');
  const anchoMigas = 80 * p.width / 100;
  p.textSize(calcularTamano(p, [textoMigas + '   ' + contador], anchoMigas, tamanos.textoMigas));

  dibujarSegmentos(p, segmentos, xIzquierda, y);

  p.textAlign(p.RIGHT, p.BASELINE);
  p.fill(...colores.gris);
  p.text(contador, xDerecha, y);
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

// convierte secciones en lineas de codigo estilo python
// cada seccion es { subtitulo, parametros: [[parametro, valor], ...] }
// y se ve como:
//
// # subtitulo
// parametro = "valor"
//
// si valor es una lista, se muestra como lista de python:
// parametro = ["valor 1", "valor 2"]
//
// con un tercer elemento 'vertical', [parametro, lista, 'vertical'],
// la lista se muestra con un elemento por linea:
// parametro = [
//     "valor 1",
//     "valor 2",
// ]
export function lineasDeSecciones(secciones) {
  const lineas = [];
  secciones.forEach((seccion, i) => {
    // linea en blanco entre secciones
    if (i > 0) {
      lineas.push([['', colores.blanco]]);
    }
    lineas.push([['# ' + seccion.subtitulo, colores.gris]]);
    for (const [parametro, valor, forma] of seccion.parametros) {
      if (forma === 'vertical' && Array.isArray(valor)) {
        lineas.push([[parametro, colores.rosado], [' = ', colores.rosado], ['[', colores.blanco]]);
        for (const v of valor) {
          lineas.push([['    "' + v + '",', colores.blanco]]);
        }
        lineas.push([[']', colores.blanco]]);
        continue;
      }
      lineas.push([
        [parametro, colores.rosado],
        [' = ', colores.rosado],
        [textoDeValor(valor), colores.blanco],
      ]);
    }
  });
  return lineas;
}

// convierte un valor en texto de python:
// texto -> "texto"
// lista -> ["a", "b"]
function textoDeValor(valor) {
  if (Array.isArray(valor)) {
    return '[' + valor.map((v) => '"' + v + '"').join(', ') + ']';
  }
  return '"' + valor + '"';
}

// dibuja una palabra grande hecha de partes,
// con las partes resaltadas en rosado y subrayadas,
// y las demas apagadas en gris oscuro, para que el contraste se note
// partes es una lista de [texto, resaltado]
// por ejemplo: [['popu', false], ['sintesíntesis', true]]
// y es la altura de la linea base
export function dibujarResaltado(p, partes, y) {
  const x = 10 * p.width / 100;
  const texto = partes.map(([t]) => t).join('');
  const tamano = calcularTamano(p, [texto], 80 * p.width / 100, tamanos.textoResaltado);
  p.textSize(tamano);

  const segmentos = partes.map(([t, resaltado]) => [t, resaltado ? colores.rosado : colores.grisOscuro]);
  dibujarSegmentos(p, segmentos, x, y);

  // subrayado rosado bajo cada parte resaltada
  // (mismo truco que en dibujarParametro para el ancho real de un caracter)
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
  const grosor = Math.max(2, tamano / 12);
  const ySubrayado = y + tamano / 4;
  p.noStroke();
  p.fill(...colores.rosado);
  let columna = 0;
  for (const [t, resaltado] of partes) {
    if (resaltado) {
      p.rect(x + columna * anchoCaracter, ySubrayado, t.length * anchoCaracter, grosor);
    }
    columna += t.length;
  }
}

// dibuja un bloque de lineas (listas de segmentos)
// bajo las migas de pan, centrado verticalmente,
// con un tamano que cabe a lo ancho y a lo alto
// yArriba es opcional: desde donde empieza el bloque
// (por defecto 15% del alto, justo bajo las migas de pan)
// anchoMaximo es opcional: por defecto 80% del ancho,
// menos para dejar espacio a una foto a la derecha (ver dibujarFoto)
// escala es opcional: achica el tamano de partida del texto (1 = normal)
export function dibujarBloque(p, lineas, yArriba = 15 * p.height / 100, anchoMaximo = 80 * p.width / 100, escala = 1) {
  // el contenido va hasta el 90% del alto
  const yAbajo = 90 * p.height / 100;

  // margen de 10% a la izquierda
  const x = 10 * p.width / 100;
  const altoMaximo = yAbajo - yArriba;

  // alto de cada linea, relativo al tamano de texto
  const interlineado = 1.4;

  // partir las lineas largas en varias, partiendo desde el tamano normal
  // si no caben a lo alto, achicar un poco y volver a partir
  p.textFont(fuentes.terminal);
  let tamano = tamanos.textoCuerpo * escala;
  let partidas;
  while (true) {
    p.textSize(tamano);
    const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
    const maximoCaracteres = Math.floor(anchoMaximo / anchoCaracter);
    partidas = lineas.flatMap((segmentos) => partirLinea(segmentos, maximoCaracteres));
    const caben = partidas.length * tamano * interlineado <= altoMaximo;
    // tamano minimo, para no quedar en un ciclo infinito
    if (caben || tamano < 8) {
      break;
    }
    tamano *= 0.9;
  }
  lineas = partidas;

  // por si queda alguna palabra mas larga que el ancho
  const textos = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
  tamano = calcularTamano(p, textos, anchoMaximo, tamano);

  // y que tambien quepa a lo alto
  tamano = Math.min(tamano, altoMaximo / (lineas.length * interlineado));
  p.textSize(tamano);

  // centrar el bloque verticalmente
  const altoBloque = lineas.length * tamano * interlineado;
  const yInicial = yArriba + (altoMaximo - altoBloque) / 2 + tamano;

  lineas.forEach((segmentos, i) => {
    dibujarSegmentos(p, segmentos, x, yInicial + i * tamano * interlineado);
  });
}

// parte una linea de segmentos [texto, color] en varias lineas
// de a lo mas maximoCaracteres, cortando en los espacios
// las lineas que siguen quedan con sangria, alineadas despues de la primera comilla
// (para que el valor de parametro = "valor" se lea como un bloque)
function partirLinea(segmentos, maximoCaracteres) {
  const texto = segmentos.map(([t]) => t).join('');
  if (texto.length <= maximoCaracteres) {
    return [segmentos];
  }

  // sangria: hasta despues de la primera comilla, si no esta muy a la derecha
  const comilla = texto.indexOf('"');
  const sangria = comilla >= 0 && comilla < maximoCaracteres / 2 ? comilla + 1 : 0;
  const colorSangria = segmentos[segmentos.length - 1][1];

  // separar en palabras con su color, manteniendo los espacios pegados a cada palabra
  const palabras = [];
  for (const [t, color] of segmentos) {
    for (const palabra of t.match(/\S+\s*|\s+/g) || []) {
      palabras.push([palabra, color]);
    }
  }

  const resultado = [];
  let actual = [];
  let largo = 0;
  for (const [palabra, color] of palabras) {
    const largoSinEspacio = palabra.trimEnd().length;
    if (largo > sangriaDe(resultado, sangria) && largo + largoSinEspacio > maximoCaracteres) {
      resultado.push(actual);
      actual = [[' '.repeat(sangria), colorSangria]];
      largo = sangria;
    }
    actual.push([palabra, color]);
    largo += palabra.length;
  }
  resultado.push(actual);

  // juntar palabras seguidas del mismo color en un solo segmento
  return resultado.map((linea) => {
    const juntos = [];
    for (const [t, color] of linea) {
      const ultimo = juntos[juntos.length - 1];
      if (ultimo && ultimo[1] === color) {
        ultimo[0] += t;
      } else {
        juntos.push([t, color]);
      }
    }
    return juntos;
  });
}

// cuantos caracteres de sangria tiene la linea que se esta armando
// (la primera linea no tiene sangria, las demas si)
function sangriaDe(resultado, sangria) {
  return resultado.length === 0 ? 0 : sangria;
}

// fraccion de cada celda de la galeria que queda libre como margen,
// para separar las imagenes entre si (0.1 = 10%)
const margenGaleria = 0.1;

// crea una galeria de imagenes para una diapo
// imagenes es una lista de [ruta del archivo, etiqueta]
// las imagenes se cargan con cargarGaleria y se dibujan con dibujarGaleria
export function crearGaleria(imagenes) {
  return {
    imagenes: imagenes.map(([ruta, etiqueta]) => ({ ruta, etiqueta, imagen: null })),
    cargando: false,
  };
}

// empieza a cargar las imagenes de la galeria (una sola vez)
export function cargarGaleria(p, galeria) {
  if (galeria.cargando) {
    return;
  }
  galeria.cargando = true;
  for (const elemento of galeria.imagenes) {
    // en p5 2.x loadImage devuelve una promesa
    p.loadImage(elemento.ruta).then((imagen) => {
      elemento.imagen = imagen;
    }).catch(() => {
      // si el archivo no existe, la diapo se dibuja sin la imagen
    });
  }
}

// dibuja parametros apilados, con mucho espacio negativo:
// el nombre en una linea, el valor en la siguiente,
// y una linea en blanco entre cada par
//
// descripción =
// "atenuador pasivo de 2 canales"
//
// precio de venta =
// "20.000 CLP"
//
// parametros es una lista de [parametro, valor]
// si valor es una lista, cada elemento va en su propia linea:
//
// salidas =
// "+12 V"
// "-12 V"
//
// el tamano del texto no depende del contenido: es el que hace caber
// caracteresPorLinea caracteres en el ancho de la caja,
// asi todas las diapos apiladas tienen la misma letra
// (solo se achica si no cabe a lo alto)
// el bloque queda centrado verticalmente en la caja (x, y, ancho, alto)
const caracteresPorLinea = 32;
export function dibujarApilado(p, parametros, x, y, ancho, alto) {
  const lineas = [];
  parametros.forEach(([parametro, valor], i) => {
    if (i > 0) {
      lineas.push([['', colores.blanco]]);
    }
    lineas.push([[parametro, colores.rosado], [' =', colores.rosado]]);
    for (const v of Array.isArray(valor) ? valor : [valor]) {
      lineas.push([['"' + v + '"', colores.blanco]]);
    }
  });

  const interlineado = 1.4;
  // si alguna linea es mas larga, se achica para que no se salga de la caja
  const textos = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
  const largo = Math.max(caracteresPorLinea, ...textos.map((texto) => texto.length));
  let tamano = calcularTamano(p, ['m'.repeat(largo)], ancho, tamanos.textoTitulo);
  tamano = Math.min(tamano, alto / (lineas.length * interlineado));
  p.textSize(tamano);

  const altoBloque = lineas.length * tamano * interlineado;
  const yInicial = y + (alto - altoBloque) / 2 + tamano;
  lineas.forEach((segmentos, i) => {
    dibujarSegmentos(p, segmentos, x, yInicial + i * tamano * interlineado);
  });
}

// dibuja la primera imagen de la galeria dentro de una caja,
// lo mas grande que cabe sin deformarla, centrada en la caja
// (para una foto al lado de un bloque de texto)
// mientras no carga, o si no existe, no dibuja nada
export function dibujarFoto(p, galeria, x, y, ancho, alto) {
  cargarGaleria(p, galeria);
  const imagen = galeria.imagenes[0].imagen;
  if (!imagen) {
    return;
  }
  const escala = Math.min(ancho / imagen.width, alto / imagen.height);
  const anchoFoto = imagen.width * escala;
  const altoFoto = imagen.height * escala;
  p.image(imagen, x + (ancho - anchoFoto) / 2, y + (alto - altoFoto) / 2, anchoFoto, altoFoto);
}

// dibuja las imagenes de la galeria en una grilla,
// cada una con su etiqueta abajo como comentario de python
// todas las imagenes quedan del mismo alto, el mas grande que cabe,
// y se elige el numero de columnas que deja las imagenes mas grandes
export function dibujarGaleria(p, galeria, yArriba = 15 * p.height / 100) {
  cargarGaleria(p, galeria);

  const yAbajo = 95 * p.height / 100;
  const x = 10 * p.width / 100;
  const anchoMaximo = 80 * p.width / 100;
  const altoMaximo = yAbajo - yArriba;

  const total = galeria.imagenes.length;
  const tamanoEtiqueta = tamanos.textoMigas;
  const altoEtiqueta = tamanoEtiqueta * 2;

  // proporcion ancho / alto de cada imagen
  // (1 mientras no termina de cargar, y se reacomoda al cargar)
  const proporciones = galeria.imagenes.map((elemento) =>
    elemento.imagen ? elemento.imagen.width / elemento.imagen.height : 1);

  // probar cada numero de columnas: en cada celda, cada imagen puede
  // crecer hasta tocar el ancho o el alto de la celda (menos el margen);
  // el alto comun es el de la imagen que menos crece,
  // y nos quedamos con las columnas que dan el alto comun mas grande
  let columnas = 1;
  let altoImagen = 0;
  for (let c = 1; c <= total; c++) {
    const filasPosibles = Math.ceil(total / c);
    const anchoCelda = (anchoMaximo / c) * (1 - margenGaleria);
    const altoCelda = (altoMaximo / filasPosibles - altoEtiqueta) * (1 - margenGaleria);
    const altoPosible = Math.min(...proporciones.map((proporcion) => Math.min(altoCelda, anchoCelda / proporcion)));
    if (altoPosible > altoImagen) {
      altoImagen = altoPosible;
      columnas = c;
    }
  }
  const filas = Math.ceil(total / columnas);
  const anchoCelda = anchoMaximo / columnas;

  // cada fila: margen arriba, imagen, etiqueta
  const espacio = altoImagen * margenGaleria;
  const altoFila = espacio + altoImagen + altoEtiqueta;

  // centrar la grilla verticalmente
  const yInicial = yArriba + (altoMaximo - filas * altoFila) / 2;

  p.textFont(fuentes.terminal);
  p.textSize(tamanoEtiqueta);
  p.textAlign(p.CENTER, p.TOP);
  p.imageMode(p.CORNER);

  galeria.imagenes.forEach((elemento, i) => {
    const fila = Math.floor(i / columnas);
    const columna = i % columnas;
    // centrar la ultima fila si tiene menos imagenes
    const enEstaFila = Math.min(columnas, total - fila * columnas);
    const xFila = x + (anchoMaximo - enEstaFila * anchoCelda) / 2;
    const xCentro = xFila + (columna + 0.5) * anchoCelda;
    const yImagen = yInicial + fila * altoFila + espacio / 2;

    if (elemento.imagen) {
      // todas del mismo alto, manteniendo la proporcion de cada una
      const ancho = altoImagen * proporciones[i];
      p.image(elemento.imagen, xCentro - ancho / 2, yImagen, ancho, altoImagen);
    }

    // etiqueta justo debajo de la imagen
    p.noStroke();
    p.fill(...colores.gris);
    p.text('# ' + elemento.etiqueta, xCentro, yImagen + altoImagen + tamanoEtiqueta / 2);
  });
}
