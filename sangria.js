// quita la sangria comun de un texto multilinea
// (para escribir las notas con sangria dentro del archivo de cada diapo)
// la usan notas.js y todas-las-notas.js
export function quitarSangria(texto) {
  const lineas = texto.replace(/^\n+|\s+$/g, '').split('\n');
  const sangrias = lineas
    .filter((l) => l.trim() !== '')
    .map((l) => l.match(/^ */)[0].length);
  const minima = sangrias.length > 0 ? Math.min(...sangrias) : 0;
  return lineas.map((l) => l.slice(minima)).join('\n');
}
