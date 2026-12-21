import { colores, crearGaleria, cargarGaleria, dibujarApilado, dibujarFoto, dibujarTituloDeLinea } from '../estilo.js';

// diapo de popusintes en vcv rack: ademas del hardware, popusintes se publica
// como una coleccion de modulos virtuales gratis y de fuente abierta
// https://library.vcvrack.com/piruetas-popusintes
// imagen: capturas de los 10 modulos de la biblioteca de vcv rack, en dos filas de 5, con espacio entre ellos
// (https://library.vcvrack.com/screenshots/200/piruetas-popusintes/<modulo>.webp)
// orden: relo, rerelo, secu, recta, ataconso, envo, compa, atenu, suma, pane
// arte grafico de los paneles: mateo arce
const galeria = crearGaleria([
  ['./imagenes/popusintes-rack/modulos.png', 'popusintes en vcv rack'],
]);

// parametros apilados a la izquierda, como en las diapos de las placas
// licencia y precio en verde: cumplen los criterios de abierto y asequible
const parametros = [
  ['plataforma', 'vcv rack'],
  ['módulos', '10'],
  ['arte de paneles', 'mateo arce'],
  ['descargas', '2.000'],
  ['licencia', { texto: 'MIT', color: colores.verde }],
  ['precio', { texto: '0 CLP', color: colores.verde }],
];

export default {
  // ruta para las migas de pan arriba de la diapo
  ruta: ['vcv rack'],

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    además del hardware, publiqué popusintes como software:
    10 módulos gratis y de fuente abierta para vcv rack,
    un eurorack virtual que corre en cualquier computador.
    el arte de los paneles es de mateo arce.
    casi 2.000 descargas cada uno.
    quien no puede comprar el hardware, puede tocar popusintes gratis.

    --- para preguntas
    10 módulos: relo, rerelo, secu, recta, ataconso, envo, compa, atenu, suma, pane
    algunos son gemelos de las placas: atenu, suma, ataconso
    el computador como taller, de la capa global del lugar de enunciación
    licencia MIT, código en c++ en github, piruetasxyz/popusintes-rack
    library.vcvrack.com/piruetas-popusintes
  `,

  // cargar la imagen al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    cargarGaleria(p, galeria);
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // titulo de la linea arriba a la izquierda, como en las diapos de las placas
    dibujarTituloDeLinea(p, 'sintes');
    // texto a la izquierda, los modulos a la derecha
    dibujarApilado(p, parametros, 10 * p.width / 100, 26 * p.height / 100, 35 * p.width / 100, 68 * p.height / 100);
    dibujarFoto(p, galeria, 47 * p.width / 100, 12 * p.height / 100, 49 * p.width / 100, 82 * p.height / 100);
  },
};
