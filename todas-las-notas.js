// junta las notas de todas las diapos en un solo texto,
// para leerlas de corrido o copiarlas y pegarlas en otro lado
// se arma desde los archivos de diapos/, asi que siempre esta al dia

import { diapos } from './diapos/index.js';
import { quitarSangria } from './sangria.js';

// numeradas desde 00, como en las diapos
const total = diapos.length - 1;

// numero con dos digitos: 01, 02, ...
function dosDigitos(n) {
  return String(n).padStart(2, '0');
}

// un bloque por diapo:
//
// # 35/36 equipo
// texto de las notas
const bloques = diapos.map((diapo, i) => {
  // la ruta si la tiene, si no su nombre corto, si no su numero
  const nombre = diapo.ruta ? diapo.ruta.join(' > ') : diapo.nombre || 'diapo ' + i;
  const titulo = '# ' + dosDigitos(i) + '/' + dosDigitos(total) + ' ' + nombre;
  const notas = quitarSangria(diapo.notas || '') || '(sin notas)';
  return titulo + '\n' + notas;
});

const texto = bloques.join('\n\n');
document.getElementById('texto').textContent = texto;

// boton para copiar todo al portapapeles
const boton = document.getElementById('copiar');
boton.addEventListener('click', async () => {
  await navigator.clipboard.writeText(texto);
  boton.textContent = 'copiado';
  setTimeout(() => {
    boton.textContent = 'copiar todo';
  }, 1500);
});
