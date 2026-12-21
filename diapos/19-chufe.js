import { colores, dibujarApilado, crearVideo, cargarVideo, crearGaleria, cargarGaleria, dibujarVideoYFoto, dibujarTituloDeLinea } from '../estilo.js';

// video de chufe girando, hecho con kicad-visor:
// https://piruetas.xyz/kicad-visor-demo/chufe-v-0-rev-b/video/y-right-cuadrado-rosado.mp4
// (guardado en videos/ para que la presentacion funcione sin internet)
const video = crearVideo('./videos/chufe.mp4');

// foto de la placa fabricada
const foto = crearGaleria([['./imagenes/chufe/chufe.jpg', 'fabricada']]);

// parametros de la diapo (precio y oshwa en verde: cumplen los criterios de asequible y abierto), apilados: nombre en una linea, valor en la siguiente
// (ver dibujarApilado en estilo.js)
// oshwa uid: el de la revision actual, rev-b
const parametros = [
  ['función', 'alimentación bipolar'],
  ['precio vs mercado', { segmentos: [['35.000', colores.verde], [' vs 100.000+ CLP', colores.blanco]] }],
  ['oshwa', { texto: 'CL000014', color: colores.verde }],
];

// diapo de chufe
export default {
  // ruta para las migas de pan arriba de la diapo
  // (sketch.js las dibuja: candidatura > alimentación y caja > chufe)
  ruta: ['alimentación y caja', 'chufe'],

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

  // empezar a cargar el video y la foto
  cargar(p) {
    cargarVideo(p, video);
    cargarGaleria(p, foto);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda
    dibujarTituloDeLinea(p, 'sintes');
    // texto a la izquierda, apilado, mismo tamano que bote, atenu y suma
    dibujarApilado(p, parametros, 10 * p.width / 100, 12 * p.height / 100, 35 * p.width / 100, 82 * p.height / 100);
    // a la derecha: video del modelo 3d y foto de la placa fabricada, lado a lado
    dibujarVideoYFoto(p, video, foto, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
