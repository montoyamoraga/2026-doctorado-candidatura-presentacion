import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// diapo de atenu y suma: los dos modulos para procesar señales, en dos filas
// (junta las antiguas diapos de atenu y de suma, igual que la diapo de chufe y chufebu)
// cada fila: texto a la izquierda, y a la derecha el video del modelo 3d y la foto de la placa fabricada

// videos girando, hechos con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/atenu-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// https://piruetas.xyz/kicad-visor-demo/suma-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardados en videos/ para que la presentacion funcione sin internet)
// fotos de las placas fabricadas, las primeras de la tienda:
// https://piruetasxyz.myshopify.com/products/atenu-modulo
// https://piruetasxyz.myshopify.com/products/suma
// precio y oshwa en verde: cumplen los criterios de asequible y abierto
const placas = [
  {
    video: crearVideo('./videos/atenu.mp4'),
    foto: crearGaleria([['./imagenes/atenu/atenu.jpg', 'fabricada']]),
    parametros: [
      ['placa', { texto: 'atenu', color: colores.rosado }],
      ['función', 'atenuación pasiva doble'],
      ['precio vs mercado', { segmentos: [['20.000', colores.verde], [' vs 45.000 CLP', colores.blanco]] }],
      ['oshwa', { texto: 'CL000015', color: colores.verde }],
    ],
  },
  {
    video: crearVideo('./videos/suma.mp4'),
    foto: crearGaleria([['./imagenes/suma/suma.jpg', 'fabricada']]),
    parametros: [
      ['placa', { texto: 'suma', color: colores.rosado }],
      ['función', 'mezcla de 3 canales a 1'],
      ['precio vs mercado', { segmentos: [['30.000', colores.verde], [' vs 90.000 CLP', colores.blanco]] }],
      ['oshwa', { texto: 'CL000016', color: colores.verde }],
    ],
  },
];

// diapo de atenu y suma
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: módulos > atenu y suma)
  ruta: ['módulos', 'atenu y suma'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    dos módulos para procesar señales, alimentados por chufe y chufebu

    atenu: dos atenuadores pasivos, sin alimentación
    cada potenciómetro es un divisor de voltaje: ganancia entre 0 y 1
    rev-a tenía los potenciómetros al revés, por un error de huella
    lo corregí en rev-b y lo verifiqué con simulación spice
    potenciómetros B100k de 9 mm, jacks mono de 3.5 mm tipo thonkiconn
    placa 25 × 90 mm, solo THT, panel de 5 HP en openscad
    kicad 10 con simulación spice, oshwa CL000015
    precio: más trabajo, lleva panel y más soldadura
    un atenuador similar en el mercado cuesta unos 45.000 CLP
    docs: piruetas.xyz/atenu

    --- suma
    suma: mezcla 3 entradas en 1 salida, con un TL072
    rev-a no funcionó: errores en las huellas, no en el esquemático
    la simulación spice reproduce la falla, y rev-b la corrige
    método: simular antes de fabricar, y documentar los errores en público
    alimentación por header eurorack de 10 pines, ±12 V, con protección
    placa 25 × 100 mm, 2 capas
    kicad 10 con simulación spice, oshwa CL000016
    un mezclador similar en el mercado cuesta unos 90.000 CLP
    docs: piruetas.xyz/suma
  `,

  // empezar a cargar los videos y las fotos
  cargar(p) {
    for (const { video, foto } of placas) {
      cargarVideo(p, video);
      cargarGaleria(p, foto);
    }
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'sintes');
    // dos filas bajo el titulo, una por placa,
    // con un espacio entre filas, para que los textos de las dos placas no se junten
    const yArriba = 23 * p.height / 100;
    const altoFila = 33 * p.height / 100;
    const separacion = 7 * p.height / 100;
    placas.forEach(({ video, foto, parametros }, i) => {
      const y = yArriba + i * (altoFila + separacion);
      // texto a la izquierda, apilado
      dibujarApilado(p, parametros, 10 * p.width / 100, y, 33 * p.width / 100, altoFila);
      // a la derecha: video del modelo 3d y foto de la placa fabricada, lado a lado
      dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, y, 49 * p.width / 100, altoFila);
    });
  },
};
