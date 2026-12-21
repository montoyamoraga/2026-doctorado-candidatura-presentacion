// valores de estilo compartidos
// por todas las diapos

// colores usados
// (como numeros en escala de grises,
// p5 los acepta directo en fill, background, etc.)
export const colores = {
  blanco: [255],
  negro: [0],
  rojo: [255, 0, 0],
  // verde: solo para lo popular (popu)
  verde: [0, 255, 0],
  azul : [0, 0, 255],
  // rosado: solo para la sintesíntesis (sintetizar sintetizadores, diseño y fabricación)
  rosado: [255, 105, 180],
  // azul claro: acento para todo lo demas (migas de pan, barra, nombres de parametros, etiquetas)
  // asi el rosado y el verde quedan solo para la sintesíntesis y lo popular
  // es el tono mas lejano de los dos en la rueda de color (verde ~120°, rosado ~330°, azul ~215°),
  // para que se distingan incluso en un proyector deslavado; claro para que se lea sobre negro
  acento: [100, 170, 255],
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
// con el parametro en el color de acento y el valor en blanco
export function dibujarParametro(p, parametro, valor, x, y) {
  p.textFont(fuentes.terminal);
  p.textAlign(p.LEFT, p.BASELINE);

  const etiqueta = parametro + ' = ';

  p.fill(...colores.acento);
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
export function dibujarMigas(p, ruta, numero, total, actos = [], actoDeDiapo = [], grupoDeDiapo = []) {
  const xIzquierda = 10 * p.width / 100;
  const xDerecha = 90 * p.width / 100;
  const ancho = xDerecha - xIzquierda;

  // numero de diapo con dos digitos: 02/05
  const contador = String(numero).padStart(2, '0') + '/' + String(total).padStart(2, '0');

  // acto de esta diapo
  const actoActual = actoDeDiapo[numero] ?? -1;

  // sin acto (como la diapo de espera): solo las migas de pan, como antes
  if (actoActual === -1) {
    const y = 7 * p.height / 100;
    const segmentos = segmentosDeRuta([raizMigas, ...ruta]);
    const textoMigas = segmentos.map(([texto]) => texto).join('');
    p.textSize(calcularTamano(p, [textoMigas + '   ' + contador], ancho, tamanos.textoMigas));
    dibujarSegmentos(p, segmentos, xIzquierda, y);
    p.textAlign(p.RIGHT, p.BASELINE);
    p.fill(...colores.gris);
    p.text(contador, xDerecha, y);
    return;
  }

  // tamano del texto de los actos: el que cabe si estuvieran todos en una linea
  p.textFont(fuentes.terminal);
  const textoActos = actos.map(([nombre]) => nombre).join(' · ');
  const tamanoActos = calcularTamano(p, [textoActos + '   ' + contador], ancho, tamanos.textoMigas);

  // alturas: actos pares arriba de la barra, actos impares abajo,
  // y las migas de pan de esta diapo en una tercera linea, con el contador a la derecha
  const yArriba = 3.8 * p.height / 100;
  const yBarra = 5.2 * p.height / 100;
  const altoBarra = Math.max(2, 0.5 * p.height / 100);
  const yAbajo = yBarra + altoBarra + 2.4 * p.height / 100;
  const yMigas = 11.5 * p.height / 100;

  // 1. la barra: un segmento por diapo, desde la 01,
  //    agrupada por actos, con un espacio mas grande entre acto y acto:
  //    asi la barra es un diagrama de la estructura, y se ve cuanto dura cada acto
  //    las diapos seguidas del mismo grupo (ver grupoDeDiapo en diapos/index.js)
  //    comparten un solo segmento, para que la barra no se llene de rectangulos
  //    los ya vistos en gris, el actual en el color de acento, los que vienen en gris oscuro
  const separacion = Math.max(1, 0.15 * p.width / 100);
  const separacionActos = 6 * separacion;
  const grupo = (i) => grupoDeDiapo[i] ?? i;
  const segmentosBarra = [];
  for (let i = 1; i <= total; i++) {
    const ultimo = segmentosBarra[segmentosBarra.length - 1];
    if (ultimo && grupo(i) === grupo(i - 1)) {
      ultimo.hasta = i;
    } else {
      segmentosBarra.push({ desde: i, hasta: i, acto: actoDeDiapo[i] });
    }
  }
  let cambiosDeActo = 0;
  for (let j = 1; j < segmentosBarra.length; j++) {
    if (segmentosBarra[j].acto !== segmentosBarra[j - 1].acto) {
      cambiosDeActo++;
    }
  }
  const cantidad = segmentosBarra.length;
  const anchoSegmento = (ancho - separacion * (cantidad - 1 - cambiosDeActo) - separacionActos * cambiosDeActo) / cantidad;
  // donde empieza y termina cada acto en la barra, para poner su nombre encima o debajo
  const extremos = {};
  p.noStroke();
  let xSegmento = xIzquierda;
  segmentosBarra.forEach(({ desde, hasta, acto }, j) => {
    if (j > 0) {
      xSegmento += acto !== segmentosBarra[j - 1].acto ? separacionActos : separacion;
    }
    const color = hasta < numero ? colores.gris : desde <= numero ? colores.acento : colores.grisOscuro;
    p.fill(...color);
    p.rect(xSegmento, yBarra, anchoSegmento, altoBarra);
    if (!extremos[acto]) {
      extremos[acto] = { desde: xSegmento };
    }
    extremos[acto].hasta = xSegmento + anchoSegmento;
    xSegmento += anchoSegmento;
  });

  // 2. el nombre de cada acto, centrado sobre su parte de la barra,
  //    intercalados: los pares arriba y los impares abajo, para que no se toquen
  //    (si se sale de la barra, se corre hacia adentro)
  //    los ya vistos en gris oscuro, el actual en el color de acento, los que vienen en gris
  p.textSize(tamanoActos);
  p.textAlign(p.LEFT, p.BASELINE);
  let xActo = xIzquierda;
  actos.forEach(([nombre], i) => {
    const extremo = extremos[i];
    if (!extremo) {
      return;
    }
    const anchoNombre = p.textWidth(nombre);
    const centro = (extremo.desde + extremo.hasta) / 2;
    const x = Math.max(xIzquierda, Math.min(centro - anchoNombre / 2, xDerecha - anchoNombre));
    const color = i < actoActual ? colores.grisOscuro : i === actoActual ? colores.acento : colores.gris;
    p.fill(...color);
    p.text(nombre, x, i % 2 === 0 ? yArriba : yAbajo);
    if (i === actoActual) {
      // las migas de pan de esta diapo cuelgan desde el inicio de su acto en la barra
      xActo = extremo.desde;
    }
  });

  // 3. abajo: las migas de pan de esta diapo, sin la raiz (el acto ya se ve arriba),
  //    alineadas con el inicio del acto actual en la barra
  //    (si no caben desde ahi, se corren a la izquierda hasta caber),
  //    y el contador a la derecha
  const segmentos = segmentosDeRuta(ruta);
  const textoMigas = segmentos.map(([texto]) => texto).join('');
  // del mismo tamano que los actos, y sin tocar el contador
  // (el ancho se mide con una letra al final, porque textWidth no cuenta los espacios finales)
  p.textSize(tamanoActos);
  const anchoContador = p.textWidth(contador + '   m') - p.textWidth('m');
  const tamanoMigas = Math.min(tamanoActos, calcularTamano(p, [textoMigas], ancho - anchoContador, tamanos.textoMigas));
  p.textSize(tamanoMigas);
  const xMigas = Math.max(xIzquierda, Math.min(xActo, xDerecha - anchoContador - p.textWidth(textoMigas)));
  dibujarSegmentos(p, segmentos, xMigas, yMigas);
  p.textSize(tamanoActos);
  p.textAlign(p.RIGHT, p.BASELINE);
  p.fill(...colores.gris);
  p.text(contador, xDerecha, yMigas);
}

// segmentos de unas migas de pan: niveles anteriores en gris, el actual en el color de acento
function segmentosDeRuta(niveles) {
  const segmentos = [];
  niveles.forEach((nivel, i) => {
    if (i > 0) {
      segmentos.push([' > ', colores.gris]);
    }
    const esActual = i === niveles.length - 1;
    segmentos.push([nivel, esActual ? colores.acento : colores.gris]);
  });
  return segmentos;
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

  // un segmento puede ser [texto, color, 'subindice']:
  // mas chico y mas abajo, como el ec de productividad_ec
  const tamano = p.textSize();
  let xActual = x;
  for (const [texto, color, forma] of segmentos) {
    p.fill(...color);
    if (forma === 'subindice') {
      p.textSize(tamano * 0.6);
      p.text(texto, xActual, y + tamano * 0.25);
      xActual += p.textWidth(texto + 'm') - p.textWidth('m');
      p.textSize(tamano);
      continue;
    }
    p.text(texto, xActual, y);
    xActual += texto.length * anchoCaracter;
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
        lineas.push([[parametro, colores.acento], [' = ', colores.acento], ['[', colores.blanco]]);
        for (const v of valor) {
          lineas.push([['    "' + v + '",', colores.blanco]]);
        }
        lineas.push([[']', colores.blanco]]);
        continue;
      }
      lineas.push([
        [parametro, colores.acento],
        [' = ', colores.acento],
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
// ancho opcional, por ejemplo para dejar espacio a una foto al lado
// color opcional del resaltado: rosado para la sintesíntesis, verde para lo popular
export function dibujarResaltado(p, partes, y, ancho = 80 * p.width / 100, color = colores.rosado) {
  const x = 10 * p.width / 100;
  const texto = partes.map(([t]) => t).join('');
  const tamano = calcularTamano(p, [texto], ancho, tamanos.textoResaltado);
  p.textSize(tamano);

  const segmentos = partes.map(([t, resaltado]) => [t, resaltado ? color : colores.grisOscuro]);
  dibujarSegmentos(p, segmentos, x, y);

  // subrayado rosado bajo cada parte resaltada
  // (mismo truco que en dibujarParametro para el ancho real de un caracter)
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
  const grosor = Math.max(2, tamano / 12);
  const ySubrayado = y + tamano / 4;
  p.noStroke();
  p.fill(...color);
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
export function dibujarApilado(p, parametros, x, y, ancho, alto, alinearArriba = false) {
  const lineas = [];
  parametros.forEach(([parametro, valor], i) => {
    if (i > 0) {
      lineas.push([['', colores.blanco]]);
    }
    lineas.push([[parametro, colores.acento], [' =', colores.acento]]);
    // cada valor es un texto (en blanco), {texto, color} para destacarlo,
    // por ejemplo el precio en verde cuando cumple el criterio de asequible,
    // o {segmentos: [[texto, color], ...]} para destacar solo una parte,
    // como en "35.000 vs 100.000+ CLP"
    // una lista se escribe con notacion de arreglo, un elemento por linea:
    // ["a",
    //  "b"]
    const esLista = Array.isArray(valor);
    const valores = esLista ? valor : [valor];
    valores.forEach((v, j) => {
      let partes;
      if (typeof v === 'object' && v.segmentos) {
        partes = v.segmentos.map(([texto, color]) => [texto, color]);
        partes[0] = ['"' + partes[0][0], partes[0][1]];
        const ultima = partes.length - 1;
        partes[ultima] = [partes[ultima][0] + '"', partes[ultima][1]];
      } else {
        const texto = typeof v === 'object' ? v.texto : v;
        const color = typeof v === 'object' ? v.color : colores.blanco;
        partes = [['"' + texto + '"', color]];
      }
      if (esLista) {
        // corchete al inicio (o un espacio para alinear), y coma o corchete al final
        partes.unshift([j === 0 ? '[' : ' ', colores.blanco]);
        partes.push([j === valores.length - 1 ? ']' : ',', colores.blanco]);
      }
      lineas.push(partes);
    });
  });

  dibujarLineasApiladas(p, lineas, x, y, ancho, alto, alinearArriba);
}

// dibuja lineas ya armadas (listas de segmentos [texto, color]) en una caja,
// con el mismo tamano y espaciado que dibujarApilado
// largoMinimo sirve para que dos columnas lado a lado tengan el mismo tamano de texto
export function dibujarLineasApiladas(p, lineas, x, y, ancho, alto, alinearArriba = false, largoMinimo = caracteresPorLinea) {
  const interlineado = 1.4;
  // si alguna linea es mas larga, se achica para que no se salga de la caja
  const textos = lineas.map((segmentos) => segmentos.map(([texto]) => texto).join(''));
  const largo = Math.max(largoMinimo, ...textos.map((texto) => texto.length));
  let tamano = calcularTamano(p, ['m'.repeat(largo)], ancho, tamanos.textoTitulo);
  tamano = Math.min(tamano, alto / (lineas.length * interlineado));
  p.textSize(tamano);

  // centrado verticalmente en la caja, o arriba (para columnas lado a lado)
  const altoBloque = lineas.length * tamano * interlineado;
  const yInicial = y + (alinearArriba ? 0 : (alto - altoBloque) / 2) + tamano;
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

// video cuadrado de una placa girando, hecho con kicad-visor
// (guardado en videos/ para que la presentacion funcione sin internet)
// se crea en silencio y en loop, porque los navegadores
// solo reproducen solos los videos sin sonido
// el mismo archivo se comparte entre diapos (un solo elemento de video),
// para no decodificar dos veces el mismo video
const videosCreados = {};
export function crearVideo(ruta) {
  if (!videosCreados[ruta]) {
    videosCreados[ruta] = { ruta, elemento: null };
  }
  return videosCreados[ruta];
}

// crea el elemento de video una sola vez y lo deja reproduciendose
export function cargarVideo(p, video) {
  if (video.elemento) {
    return;
  }
  const v = p.createVideo(video.ruta);
  v.hide();
  v.elt.muted = true;
  v.elt.playsInline = true;
  v.loop();
  video.elemento = v.elt;
}

// dibuja el video cuadrado dentro de una caja, lo mas grande que cabe,
// centrado en la caja (mismo lugar que dibujarFoto)
// mientras no tiene un cuadro listo, no dibuja nada
export function dibujarVideo(p, video, x, y, ancho, alto) {
  { const l=Math.min(ancho,alto); p.fill(80); p.rect(x+(ancho-l)/2,y+(alto-l)/2,l,l); return; }
  cargarVideo(p, video);
  const elemento = video.elemento;
  if (elemento.readyState < 2) {
    return;
  }
  // si el navegador lo pauso, volver a reproducirlo
  if (elemento.paused) {
    elemento.play().catch(() => {});
  }
  const lado = Math.min(ancho, alto);
  // dibujar el elemento de video directo en el lienzo
  // (en p5 2.x, p.image con un video no siempre muestra el cuadro actual)
  p.drawingContext.drawImage(elemento, x + (ancho - lado) / 2, y + (alto - lado) / 2, lado, lado);
}

// dibuja un video sin recortar (por ejemplo vertical, 9:16),
// lo mas grande que cabe en la caja, centrado
// mientras no tiene un cuadro listo, no dibuja nada
export function dibujarVideoSinRecortar(p, video, x, y, ancho, alto) {
  cargarVideo(p, video);
  const elemento = video.elemento;
  if (elemento.readyState < 2) {
    return;
  }
  if (elemento.paused) {
    elemento.play().catch(() => {});
  }
  const escala = Math.min(ancho / elemento.videoWidth, alto / elemento.videoHeight);
  const anchoVideo = elemento.videoWidth * escala;
  const altoVideo = elemento.videoHeight * escala;
  p.drawingContext.drawImage(elemento, x + (ancho - anchoVideo) / 2, y + (alto - altoVideo) / 2, anchoVideo, altoVideo);
}

// dibuja lado a lado, dentro de una caja:
// a la izquierda el video del modelo 3d, a la derecha la foto de la placa fabricada,
// cada uno en un cuadrado del mismo tamano, con su etiqueta abajo
// si la foto no existe o no ha cargado, dibuja solo el video, grande
export function dibujarVideoYFoto(p, video, galeria, x, y, ancho, alto) {
  cargarGaleria(p, galeria);
  const imagen = galeria.imagenes[0].imagen;
  if (!imagen) {
    dibujarVideo(p, video, x, y, ancho, alto);
    return;
  }

  const tamanoEtiqueta = tamanos.textoMigas;
  const altoEtiqueta = tamanoEtiqueta * 2;
  const separacion = 4 * ancho / 100;
  // lado de cada cuadrado: lo mas grande que cabe en el ancho y en el alto
  const lado = Math.min((ancho - separacion) / 2, alto - altoEtiqueta);
  const xVideo = x + (ancho - 2 * lado - separacion) / 2;
  const xFoto = xVideo + lado + separacion;
  const yCuadros = y + (alto - lado - altoEtiqueta) / 2;

  dibujarVideo(p, video, xVideo, yCuadros, lado, lado);

  // foto lo mas grande que cabe en su cuadrado, sin deformarla
  const escala = Math.min(lado / imagen.width, lado / imagen.height);
  const anchoFoto = imagen.width * escala;
  const altoFoto = imagen.height * escala;
  p.imageMode(p.CORNER);
  p.image(imagen, xFoto + (lado - anchoFoto) / 2, yCuadros + (lado - altoFoto) / 2, anchoFoto, altoFoto);

  // etiquetas en gris, sin el # de comentario
  p.textFont(fuentes.terminal);
  p.textSize(tamanoEtiqueta);
  p.textAlign(p.CENTER, p.TOP);
  p.noStroke();
  p.fill(...colores.gris);
  const yEtiqueta = yCuadros + lado + tamanoEtiqueta / 2;
  p.text('modelo 3d', xVideo + lado / 2, yEtiqueta);
  p.text(galeria.imagenes[0].etiqueta, xFoto + lado / 2, yEtiqueta);
}

// dibuja videos cuadrados en una matriz de 2 columnas, al centro de la diapo
// cada video lleva un texto en el color de acento, a su misma altura:
// los de la columna izquierda en el borde izquierdo,
// los de la columna derecha en el borde derecho
// videos es una lista de [video, texto]
export function dibujarGrillaDeVideos(p, videos, opciones = {}) {
  // opciones: yArriba (arriba de la grilla), tamanoTexto (de los textos),
  // xMinimo (borde izquierdo minimo de la grilla, para dejar espacio a un titulo a la izquierda)
  // textosAbajo (los textos van debajo de cada video, y los videos usan todo el ancho)
  const textosAbajo = opciones.textosAbajo ?? false;
  const yArriba = opciones.yArriba ?? 12 * p.height / 100;
  const tamanoTexto = opciones.tamanoTexto ?? tamanos.textoCuerpo;
  const xMinimo = opciones.xMinimo ?? null;
  const yAbajo = 95 * p.height / 100;
  const xIzquierda = 10 * p.width / 100;
  const xDerecha = 90 * p.width / 100;
  const filas = Math.ceil(videos.length / 2);

  const separacion = 3 * p.height / 100;
  p.textFont(fuentes.terminal);
  p.textSize(tamanoTexto);
  // espacio para los textos a cada lado, con un margen antes de los videos
  const anchoTexto = Math.max(...videos.map(([, texto]) => p.textWidth(texto))) + 2 * tamanoTexto;
  // con textosAbajo, cada fila reserva una linea de texto debajo del video
  const altoTextoAbajo = textosAbajo ? 2 * tamanoTexto : 0;
  const ladoPorAlto = (yAbajo - yArriba - separacion * (filas - 1)) / filas - altoTextoAbajo;
  let lado;
  let xVideos;
  if (textosAbajo) {
    // sin textos a los lados: los videos usan todo el ancho, centrados
    lado = Math.min((xDerecha - xIzquierda - separacion) / 2, ladoPorAlto);
    xVideos = p.width / 2 - lado - separacion / 2;
  } else if (xMinimo === null) {
    // lado de cada cuadrado: lo mas grande que cabe en el ancho y en el alto,
    // con la matriz de videos centrada en la diapo
    const anchoVideos = xDerecha - xIzquierda - 2 * anchoTexto;
    lado = Math.min((anchoVideos - separacion) / 2, ladoPorAlto);
    xVideos = p.width / 2 - lado - separacion / 2;
  } else {
    // la matriz empieza desde xMinimo y deja espacio para los textos de la derecha
    const anchoDisponible = xDerecha - anchoTexto - xMinimo;
    lado = Math.min((anchoDisponible - separacion) / 2, ladoPorAlto);
    xVideos = xMinimo + (anchoDisponible - 2 * lado - separacion) / 2;
  }
  const altoFila = lado + altoTextoAbajo;
  const yInicial = yArriba + (yAbajo - yArriba - filas * altoFila - (filas - 1) * separacion) / 2;

  p.noStroke();
  videos.forEach(([video, texto], i) => {
    const fila = Math.floor(i / 2);
    const columna = i % 2;
    const xCuadro = xVideos + columna * (lado + separacion);
    const yCuadro = yInicial + fila * (altoFila + separacion);
    dibujarVideo(p, video, xCuadro, yCuadro, lado, lado);
    p.textSize(tamanoTexto);
    p.fill(...colores.acento);
    if (textosAbajo) {
      // texto centrado debajo de su video
      p.textAlign(p.CENTER, p.CENTER);
      p.text(texto, xCuadro + lado / 2, yCuadro + lado + altoTextoAbajo / 2);
    } else if (columna === 0) {
      p.textAlign(p.LEFT, p.CENTER);
      p.text(texto, xIzquierda, yCuadro + lado / 2);
    } else {
      p.textAlign(p.RIGHT, p.CENTER);
      p.text(texto, xDerecha, yCuadro + lado / 2);
    }
  });
}

// dibuja un texto partido en bloques de lineas, con un espacio entre bloques,
// para que los espacios en blanco y los saltos de linea hagan los destacados
// bloques es una lista de bloques, y cada bloque una lista de lineas
// cada linea es un texto (en blanco), [texto, color],
// o una lista de segmentos [[texto, color], [texto, color], ...] para varios colores
// el tamano es el mas grande que cabe a lo ancho y a lo alto, bajo las migas de pan
// caja opcional {x, y, ancho, alto}, por ejemplo para dejar espacio a una foto al lado
export function dibujarTextoEnBloques(p, bloques, caja = {}) {
  const interlineado = 1.3;
  const espacioEntreBloques = 0.8;
  const x = caja.x ?? 10 * p.width / 100;
  const anchoMaximo = caja.ancho ?? 80 * p.width / 100;
  const yArriba = caja.y ?? 14 * p.height / 100;
  const altoMaximo = caja.alto ?? 81 * p.height / 100;

  // cada linea como lista de segmentos [texto, color]
  const lineas = bloques.map((bloque) => bloque.map((linea) => {
    if (!Array.isArray(linea)) {
      return [[linea, colores.blanco]];
    }
    return Array.isArray(linea[0]) ? linea : [linea];
  }));

  // alto total, en unidades del tamano de texto
  const totalLineas = lineas.reduce((suma, bloque) => suma + bloque.length, 0);
  const unidades = totalLineas * interlineado + (lineas.length - 1) * espacioEntreBloques;

  p.textFont(fuentes.terminal);
  const textos = lineas.flat().map((segmentos) => segmentos.map(([texto]) => texto).join(''));
  let tamano = calcularTamano(p, textos, anchoMaximo, tamanos.textoTitulo);
  tamano = Math.min(tamano, altoMaximo / unidades);
  p.textSize(tamano);
  p.textAlign(p.LEFT, p.BASELINE);
  p.noStroke();

  // centrar el bloque verticalmente
  let y = yArriba + (altoMaximo - unidades * tamano) / 2 + tamano;
  lineas.forEach((bloque, i) => {
    if (i > 0) {
      y += espacioEntreBloques * tamano;
    }
    for (const segmentos of bloque) {
      dibujarSegmentos(p, segmentos, x, y);
      y += interlineado * tamano;
    }
  });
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

// titulo de una linea de popusintesíntesis, arriba a la izquierda,
// como en la diapo de lineas: popu en verde (la raiz comun) y el sufijo en rosado,
// porque todas las lineas se hacen para la sintesíntesis
// por ejemplo dibujarTituloDeLinea(p, 'sintes') dibuja popusintes
// ancho opcional, para que quepa al lado de una grilla de videos
export function dibujarTituloDeLinea(p, sufijo, ancho = 35 * p.width / 100) {
  const x = 10 * p.width / 100;
  const y = 20 * p.height / 100;
  p.textFont(fuentes.terminal);
  p.textSize(calcularTamano(p, ['popu' + sufijo], ancho, tamanos.textoTitulo));
  p.textAlign(p.LEFT, p.BASELINE);
  p.noStroke();
  dibujarSegmentos(p, [['popu', colores.verde], [sufijo, colores.rosado]], x, y);
}

// dibuja una tabla como una hoja de calculo (estilo google sheets):
// letras de columna arriba (A, B, C...), numeros de fila a la izquierda,
// y lineas de grilla en gris oscuro
// filas es una lista de filas; cada celda es un texto (en blanco), [texto, color],
// o una lista de segmentos [[texto, color], [texto, color], ...] para varios colores
// la primera fila y la primera columna son los encabezados
export function dibujarHojaDeCalculo(p, filas, yArriba = 20 * p.height / 100) {
  const xIzquierda = 10 * p.width / 100;
  const xDerecha = 90 * p.width / 100;
  const columnas = filas[0].length;
  // cada celda se normaliza a una lista de segmentos [[texto, color], ...]
  const segmentosDe = (c) => {
    if (!Array.isArray(c)) {
      return [[c, colores.blanco]];
    }
    return Array.isArray(c[0]) ? c : [c];
  };
  const textoDe = (c) => segmentosDe(c).map(([texto]) => texto).join('');

  // ancho de cada columna en caracteres, segun su texto mas largo, mas un margen
  const largos = [];
  for (let j = 0; j < columnas; j++) {
    largos.push(Math.max(...filas.map((fila) => textoDe(fila[j]).length)) + 2);
  }
  const largoNumeros = 3;
  const largoTotal = largoNumeros + largos.reduce((a, b) => a + b, 0);

  // tamano de texto para que la tabla quepa en el ancho
  p.textFont(fuentes.terminal);
  const tamano = calcularTamano(p, ['m'.repeat(largoTotal)], xDerecha - xIzquierda, tamanos.textoCuerpo);
  p.textSize(tamano);
  const anchoCaracter = p.textWidth('mm') - p.textWidth('m');
  const altoFila = tamano * 2;
  const anchoNumeros = largoNumeros * anchoCaracter;
  const anchos = largos.map((largo) => largo * anchoCaracter);
  const anchoTabla = anchoNumeros + anchos.reduce((a, b) => a + b, 0);
  const x0 = xIzquierda;

  // fila de letras de columna
  const tamanoEncabezado = tamano * 0.6;
  const altoLetras = tamano * 1.2;
  p.noStroke();
  p.textAlign(p.CENTER, p.CENTER);
  p.textSize(tamanoEncabezado);
  p.fill(...colores.gris);
  let x = x0 + anchoNumeros;
  anchos.forEach((ancho, j) => {
    p.text(String.fromCharCode(65 + j), x + ancho / 2, yArriba + altoLetras / 2);
    x += ancho;
  });

  // filas: numero de fila y celdas
  const yTabla = yArriba + altoLetras;
  filas.forEach((fila, i) => {
    const y = yTabla + i * altoFila;
    p.textSize(tamanoEncabezado);
    p.textAlign(p.CENTER, p.CENTER);
    p.fill(...colores.gris);
    p.text(String(i + 1), x0 + anchoNumeros / 2, y + altoFila / 2);
    p.textSize(tamano);
    p.textAlign(p.LEFT, p.CENTER);
    let xCelda = x0 + anchoNumeros;
    fila.forEach((c, j) => {
      // cada segmento a continuacion del anterior, con su color
      let xTexto = xCelda + anchoCaracter;
      for (const [texto, color] of segmentosDe(c)) {
        p.fill(...color);
        p.text(texto, xTexto, y + altoFila / 2);
        xTexto += texto.length * anchoCaracter;
      }
      xCelda += anchos[j];
    });
  });

  // lineas de grilla
  p.stroke(...colores.grisOscuro);
  p.strokeWeight(1);
  const yFin = yTabla + filas.length * altoFila;
  for (let i = 0; i <= filas.length; i++) {
    p.line(x0, yTabla + i * altoFila, x0 + anchoTabla, yTabla + i * altoFila);
  }
  p.line(x0, yArriba, x0 + anchoTabla, yArriba);
  let xLinea = x0;
  p.line(xLinea, yArriba, xLinea, yFin);
  xLinea += anchoNumeros;
  p.line(xLinea, yArriba, xLinea, yFin);
  for (const ancho of anchos) {
    xLinea += ancho;
    p.line(xLinea, yArriba, xLinea, yFin);
  }
  p.noStroke();
}
