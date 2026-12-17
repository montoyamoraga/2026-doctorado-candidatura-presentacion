// sincroniza la diapo actual entre el computador y el celular
// usando servidor.py
// (si la pagina se abre sin servidor.py, no hace nada y todo sigue funcionando)

// avisa al servidor que cambiamos a la diapo i
// devuelve una promesa que se cumple cuando el servidor recibio el aviso
export function avisarDiapo(i) {
  return fetch('./ir', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ diapo: i }),
  }).catch(() => {
    // sin servidor, ignorar
  });
}

// llama a alCambiar(i) cada vez que otro dispositivo cambia la diapo
// y a alConectar(conectado) cuando cambia el estado de la conexion
export function escucharDiapo(alCambiar, alConectar = () => {}) {
  if (!window.EventSource || location.protocol === 'file:') {
    alConectar(false);
    return;
  }
  const fuente = new EventSource('./estado');
  fuente.onopen = () => alConectar(true);
  fuente.onmessage = (evento) => {
    const i = parseInt(evento.data);
    if (!isNaN(i)) {
      alCambiar(i);
    }
  };
  fuente.onerror = () => {
    alConectar(false);
    // si la pagina no viene de servidor.py (no hay /estado), dejar de intentar
    if (fuente.readyState === EventSource.CLOSED) {
      fuente.close();
    }
  };
}
