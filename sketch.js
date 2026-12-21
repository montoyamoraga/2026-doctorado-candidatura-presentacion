// sketch principal en modo instancia de p5
// cada diapo vive en su propio archivo dentro de diapos/

import { diapos, actos, actoDeDiapo, grupoDeDiapo } from './diapos/index.js';
import { dibujarMigas } from './estilo.js';
import { avisarDiapo, escucharDiapo } from './sincronizar.js';

const sketch = (p) => {

  // variable que indica
  // la diapo actual
  let actual = 0;

  // variable que indica
  // el momento en que empieza
  // la diapo actual
  let momentoDiapoActual = 0;

  // funcion que va
  // a la diapo i
  // avisar es false cuando el cambio viene del celular,
  // para no devolverle el aviso al servidor
  function ir(i, avisar = true) {
    // limitar el valor de i a las diapos existentes
    actual = p.constrain(i, 0, diapos.length - 1);

    // guardar momento
    // en que se cambio la diapo
    momentoDiapoActual = p.millis();

    location.hash = actual;

    // avisar al celular (notas.html) via servidor.py
    if (avisar) {
      avisarDiapo(actual);
    }

    if (diapos[actual].entrar) {
      diapos[actual].entrar(p);
    }
  }

  p.setup = () => {
    // lienzo pantalla completa
    p.createCanvas(p.windowWidth, p.windowHeight);

    // empezar a cargar las imagenes de las diapos que tengan
    for (const diapo of diapos) {
      if (diapo.cargar) {
        diapo.cargar(p);
      }
    }

    // saltar a diapo desde url
    const h = parseInt(location.hash.slice(1));
    if (!isNaN(h)) {
      ir(h, false);
    } else {
      ir(0, false);
    }

    // avisar la diapo inicial al servidor, y recien despues
    // seguir los cambios de diapo que vienen del celular
    // (asi el servidor no nos devuelve una diapo vieja al recargar)
    avisarDiapo(actual).finally(() => {
      escucharDiapo((i) => {
        if (i !== actual) {
          ir(i, false);
        }
      });
    });
  };

  p.draw = () => {
    const t = (p.millis() - momentoDiapoActual) / 1000;
    diapos[actual].draw(p, t);

    // migas de pan arriba, solo si la diapo define su ruta
    // numeradas desde 00 (la diapo de espera), asi el contenido empieza en 01
    if (diapos[actual].ruta) {
      // el total no cuenta las diapos fuera de la numeracion oficial (como la de cierre)
      const total = diapos.length - 1 - diapos.filter((diapo) => diapo.sinNumero).length;
      dibujarMigas(p, diapos[actual].ruta, actual, total, actos, actoDeDiapo, grupoDeDiapo);
    }
  };

  // funcion llamada cuando
  // se presiona una tecla
  p.keyPressed = () => {
    // en p5 2.x, RIGHT_ARROW y LEFT_ARROW son textos
    // ('ArrowRight', 'ArrowLeft') y se comparan con p.key
    if (p.key === p.RIGHT_ARROW || p.key === ' ') {
      ir(actual + 1);
    } else if (p.key === p.LEFT_ARROW) {
      ir(actual - 1);
    } else if (p.key === 'f') {
      p.fullscreen(!p.fullscreen());
    }
  };

  // funcion llamada cuando
  // se redimensiona la ventana
  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
  };
};

// crear la instancia de p5
// (p5 es global porque lib/p5.js se carga como script clasico)
new p5(sketch);
