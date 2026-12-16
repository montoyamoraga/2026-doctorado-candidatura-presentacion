import { colores } from '../estilo.js';

// circulo que late, dejando estela
// (fondo semitransparente)
export default {
  draw(p, t) {
    p.background(...colores.negro);
    p.noStroke();
    p.fill(...colores.blanco);
    p.circle(p.width / 2, p.height / 2, 100 + 50 * p.sin(t));
  },
};
