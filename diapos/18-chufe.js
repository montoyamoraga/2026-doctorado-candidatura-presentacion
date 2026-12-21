import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// diapo de chufe y chufebu: la alimentacion del sistema, en dos filas
// (junta las antiguas diapos de chufe y de chufebu)
// cada fila: texto a la izquierda, y a la derecha el video del modelo 3d y la foto de la placa fabricada

// videos girando, hechos con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/chufe-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// https://piruetas.xyz/kicad-visor-demo/chufebu-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardados en videos/ para que la presentacion funcione sin internet)
// precio y oshwa en verde: cumplen los criterios de asequible y abierto
// oshwa uid: el de la revision actual, rev-b
const placas = [
  {
    video: crearVideo('./videos/chufe.mp4'),
    foto: crearGaleria([['./imagenes/chufe/chufe.jpg', 'fabricada']]),
    parametros: [
      ['placa', { texto: 'chufe', color: colores.rosado }],
      ['función', 'alimentación bipolar'],
      ['precio vs mercado', { segmentos: [['35.000', colores.verde], [' vs 100.000+ CLP', colores.blanco]] }],
      ['oshwa', { texto: 'CL000014', color: colores.verde }],
    ],
  },
  {
    video: crearVideo('./videos/chufebu.mp4'),
    foto: crearGaleria([['./imagenes/chufebu/chufebu.jpg', 'fabricada']]),
    parametros: [
      ['placa', { texto: 'chufebu', color: colores.rosado }],
      ['función', 'bus de alimentación'],
      ['precio vs mercado', { segmentos: [['10.000', colores.verde], [' vs 30.000 CLP', colores.blanco]] }],
      ['oshwa', { texto: 'CL000012', color: colores.verde }],
    ],
  },
];

// diapo de chufe y chufebu
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: alimentación y caja > chufe y chufebu)
  ruta: ['alimentación y caja', 'chufe y chufebu'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    para la sintesíntesis, necesitamos primero el sustrato de la infraestructura necesaria.

    un aspecto crítico en el acceso es la infraestructura: las fuentes de poder.

    en un aparato electrónico generalmente nos valemos de una fuente de poder unipolar de fácil acceso, de hecho durante esta tesis he adquirido muchas en mercadolibre a 3.000 pesos, no hay mayor problema con eso.

    pero los sintetizadores eurorack que quiero popularizar, usan fuentes bipolares para audio profesional, y esas son carísimas. una fuente de este estilo vale en el mercado 100.000 pesos o más, o viene incluida en una carcasa de metal a precios de más de 200.000, y en comercios especializados o importados a pedido.

    como parte de esta defensa de candidatura, les presento chufe, la fuente de poder diseñada, fabricada y soldada de la cual ya he realizado dos versiones certificadas como hardware de fuente abierta.

    esta fuente tiene un valor comercial de 35.000 CLP en mi tienda, y en noviembre vendimos la primera unidad de las 5 fabricadas.

    ---
    chufe: la fuente de alimentación del sistema
    de un adaptador común de 12 V DC a +12 V, -12 V y +5 V
    convertidor DC-DC aislado para ±12 V, regulador L7805 para +5 V
    dos revisiones fabricadas y probadas, certificada por OSHWA
    entrada de 12 V DC por jack, con protección contra polaridad inversa
    placa 50 × 65 mm, 2 capas, 2 headers eurorack de 16 pines
    kicad 10, licencias CERN-OHL-P-2.0 y CC-BY-SA-4.0
    oshwa rev-a CL000011, rev-b CL000014
    docs: piruetas.xyz/chufe

    --- chufebu
    chufebu: el bus que reparte la energía de chufe a 4 módulos
    5 conectores en bus, cualquiera sirve de entrada; además lleva CV y GATE en bus
    sin componentes activos: la placa más simple del sistema
    mi primer proyecto certificado por oshwa, el décimo de chile
    oshwa rev-a CL000010, rev-b CL000012
    placa 100 × 40 mm, 5 headers eurorack de 16 pines
    un bus similar en el mercado cuesta unos 30.000 CLP
    docs: piruetas.xyz/chufebu

    --- costos (de la antigua diapo de costos, para preguntas)
    distinguir costo y precio de venta
    costo de chufe: unos 16 USD por placa en chile, con arancel e IVA
    precio de venta: 35.000 CLP, incluye impuestos y trabajo de armado
    una fuente eurorack comercial equivalente, befaco lunchbus: unos 80 USD,
    más envío e impuestos, y un mes de espera desde thonk en inglaterra,
    sin distribuidor en chile: puesta en chile, 3 a 4 veces mi precio
    dos caminos populares:
    armarla: los archivos son abiertos, cuesta solo las piezas
    comprarla: el precio cubre impuestos y trabajo, y sigue siendo 3 a 4 veces menor
    kit de inicio: bote + chufe + chufebu a 50.000 CLP,
    por separado serían 52.000 CLP (7.000 + 35.000 + 10.000)
    carcasa, fuente y bus completos, por menos de lo que cuesta la lunchbus sola
    el diseño abierto mantiene honesto el precio: nadie está obligado a pagarlo
    y es un prototipo: pidiendo más cantidad, el costo baja aún más
    la fuente externa de 12 V DC cuesta unos 5000 CLP en mercadolibre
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
    // dos filas bajo el titulo, una por placa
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
