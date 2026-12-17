// pagina de notas para presentar, pensada para el celular
// muestra las notas de la diapo actual y permite cambiar de diapo
// con servidor.py corriendo, se mantiene sincronizada con el computador

import { diapos } from './diapos/index.js';
import { avisarDiapo, escucharDiapo } from './sincronizar.js';

const elementos = {
  numero: document.getElementById('numero'),
  conexion: document.getElementById('conexion'),
  reloj: document.getElementById('reloj'),
  ruta: document.getElementById('ruta'),
  notas: document.getElementById('notas'),
  siguiente: document.getElementById('siguiente'),
  anterior: document.getElementById('anterior'),
  proxima: document.getElementById('proxima'),
};

let actual = 0;

// nombre corto de una diapo: el ultimo elemento de su ruta
function nombreDiapo(i) {
  const ruta = diapos[i].ruta;
  if (ruta && ruta.length > 0) {
    return ruta[ruta.length - 1];
  }
  return 'diapo ' + (i + 1);
}

// quita la sangria comun de un texto multilinea
// (para escribir las notas con sangria dentro del archivo de cada diapo)
function quitarSangria(texto) {
  const lineas = texto.replace(/^\n+|\s+$/g, '').split('\n');
  const sangrias = lineas
    .filter((l) => l.trim() !== '')
    .map((l) => l.match(/^ */)[0].length);
  const minima = sangrias.length > 0 ? Math.min(...sangrias) : 0;
  return lineas.map((l) => l.slice(minima)).join('\n');
}

function mostrar() {
  const diapo = diapos[actual];
  elementos.numero.textContent = (actual + 1) + ' / ' + diapos.length;
  elementos.ruta.textContent = diapo.ruta ? diapo.ruta.join(' > ') : nombreDiapo(actual);

  const notas = quitarSangria(diapo.notas || '');
  elementos.notas.textContent = notas || '(sin notas)';
  elementos.notas.classList.toggle('vacio', !notas);
  elementos.notas.scrollTop = 0;

  elementos.siguiente.textContent = actual + 1 < diapos.length
    ? 'siguiente: ' + nombreDiapo(actual + 1)
    : 'fin';
}

// avisar es false cuando el cambio viene del computador
function ir(i, avisar = true) {
  actual = Math.max(0, Math.min(i, diapos.length - 1));
  mostrar();
  if (avisar) {
    avisarDiapo(actual);
  }
}

elementos.anterior.addEventListener('click', () => ir(actual - 1));
elementos.proxima.addEventListener('click', () => ir(actual + 1));

// flechas del teclado, por si se abre en el computador
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowRight' || evento.key === ' ') {
    ir(actual + 1);
  } else if (evento.key === 'ArrowLeft') {
    ir(actual - 1);
  }
});

// reloj desde que se abrio la pagina, tocar para reiniciar
let inicio = Date.now();
elementos.reloj.addEventListener('click', () => {
  inicio = Date.now();
  actualizarReloj();
});
function actualizarReloj() {
  const segundos = Math.floor((Date.now() - inicio) / 1000);
  const mm = String(Math.floor(segundos / 60)).padStart(2, '0');
  const ss = String(segundos % 60).padStart(2, '0');
  elementos.reloj.textContent = mm + ':' + ss;
}
setInterval(actualizarReloj, 1000);

// seguir la diapo del computador
// (al conectar, el servidor manda la diapo actual)
escucharDiapo(
  (i) => ir(i, false),
  (conectado) => elementos.conexion.classList.toggle('conectado', conectado),
);

mostrar();
