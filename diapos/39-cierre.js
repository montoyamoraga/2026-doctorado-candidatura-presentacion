import { colores, crearGaleria, cargarGaleria, dibujarFoto } from '../estilo.js';

// diapo de cierre, despues de agradecimientos
// como la diapo de espera (00), queda fuera de la numeracion oficial:
// no tiene ruta, asi que sketch.js no dibuja migas ni numero,
// y sinNumero hace que no cuente en el total (agradecimientos sigue siendo la ultima numerada)
// fotos: aarón con martín gubbins, con matías serrano, con raúl zurita y con javiera mena,
// recortadas en cuadrado (1000 x 1000) en imagenes/cierre/, en una grilla de 2 x 2
const fotos = [
  crearGaleria([['./imagenes/cierre/01-gubbins.jpg', '']]),
  crearGaleria([['./imagenes/cierre/03-serrano.jpg', '']]),
  crearGaleria([['./imagenes/cierre/02-zurita.jpg', '']]),
  crearGaleria([['./imagenes/cierre/04-mena.jpg', '']]),
];

export default {
  // fuera de la numeracion oficial
  sinNumero: true,

  // notas para presentar (se ven en notas.html, en el celular)
  notas: `
    martín gubbins, matías serrano, raúl zurita y javiera mena
  `,

  // cargar las fotos al empezar la presentacion, no al llegar a la diapo
  cargar(p) {
    for (const galeria of fotos) {
      cargarGaleria(p, galeria);
    }
  },

  // p es la instancia de p5
  // t es el tiempo en segundos desde que empezo la diapo
  draw(p, t) {
    p.background(...colores.negro);
    // grilla de 2 x 2 fotos cuadradas, lo mas grandes que caben, centrada
    const separacion = 2 * p.height / 100;
    const lado = Math.min((84 * p.height / 100 - separacion) / 2, (80 * p.width / 100 - separacion) / 2);
    const xInicial = p.width / 2 - lado - separacion / 2;
    const yInicial = p.height / 2 - lado - separacion / 2;
    fotos.forEach((galeria, i) => {
      const x = xInicial + (i % 2) * (lado + separacion);
      const y = yInicial + Math.floor(i / 2) * (lado + separacion);
      dibujarFoto(p, galeria, x, y, lado, lado);
    });
  },
};
