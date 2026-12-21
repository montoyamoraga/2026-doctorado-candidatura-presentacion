// lista ordenada de diapos
// para agregar o reordenar diapos,
// solo hay que cambiar este archivo

import espera from './00-espera.js';
import comision from './01-comision.js';
import coordenadas from './02-coordenadas.js';
import definicion from './03-definicion.js';
import pregunta from './04-pregunta.js';
import hipotesis from './05-hipotesis.js';
import lugarDeEnunciacion from './06-lugar-de-enunciacion.js';
import sintesis from './07-sintesis.js';
import atom from './08-atom.js';
import panteon from './09-panteon.js';
import sintesintesis from './10-sintesintesis.js';
import peterBlasser from './11-peter-blasser.js';
import popu from './12-popu.js';
import tatsuyaTakahashi from './13-tatsuya-takahashi.js';
import manuelScorza from './14-manuel-scorza.js';
import criterios from './15-criterios.js';
import metodologia from './16-metodologia.js';
import lineas from './17-lineas.js';
import chufe from './18-chufe.js';
import bote from './19-bote.js';
import atenu from './20-atenu.js';
import suma from './21-suma.js';
import placas from './22-placas.js';
import evaluacion from './23-evaluacion.js';
import vcvRack from './24-vcv-rack.js';
import popusintesCodigo from './25-popubiblios.js';
import docencia from './30-docencia.js';
import docenciaPlacas from './31-docencia-placas.js';
import popucompus from './26-popucompus.js';
import frambu from './27-frambu.js';
import cuatrera from './29-cuatrera.js';
import resistera from './28-resistera.js';
import indiceTentativo from './33-indice-tentativo.js';
import audiencias from './34-audiencias.js';
import resultadosEsperados from './32-resultados-esperados.js';
import ataconso from './35-ataconso.js';
import pendientes from './36-pendientes.js';
import equipo from './37-equipo.js';
import agradecimientos from './38-agradecimientos.js';
import cierre from './39-cierre.js';

export const diapos = [
  espera,
  comision,
  coordenadas,
  definicion,
  pregunta,
  hipotesis,
  lugarDeEnunciacion,
  sintesis,
  atom,
  panteon,
  sintesintesis,
  peterBlasser,
  popu,
  tatsuyaTakahashi,
  manuelScorza,
  criterios,
  metodologia,
  lineas,
  chufe,
  bote,
  atenu,
  suma,
  placas,
  evaluacion,
  vcvRack,
  popusintesCodigo,
  popucompus,
  frambu,
  resistera,
  cuatrera,
  docencia,
  docenciaPlacas,
  resultadosEsperados,
  indiceTentativo,
  audiencias,
  ataconso,
  pendientes,
  equipo,
  agradecimientos,
  cierre,
];

// actos de la presentacion, para mostrar arriba de cada diapo:
// todo lo que se va a ver, lo que ya se vio y donde estamos
// siguen las secciones del formulario de proyecto de tesis, en su orden
// (hipótesis, investigación propuesta, metodología, trabajo avanzado),
// mas portada, resultados (con el índice tentativo de la tesis) y agradecimientos
// cada acto tiene un nombre corto y las secciones de diapos que lo forman
// (la seccion de una diapo es el primer elemento de su ruta)
// la diapo de espera no esta en ningun acto: muestra solo sus migas de pan
export const actos = [
  ['portada', ['comisión', 'coordenadas']],
  ['hipótesis', ['definición', 'pregunta', 'enunciado']],
  ['investigación', ['lugar de enunciación', 'síntesis', 'sintesíntesis', 'popu']],
  ['metodología', ['criterios', 'práctica artística']],
  ['trabajo avanzado', ['líneas', 'alimentación y caja', 'módulos', 'placas', 'vcv rack', 'popubiblios', 'popucompus', 'popufichas', 'docencia']],
  ['resultados', ['resultados esperados', 'índice tentativo', 'feria', 'pendientes']],
  ['agradecimientos', ['equipo', 'gente']],
];

// acto de cada diapo, por su posicion (-1 si no esta en ningun acto)
export const actoDeDiapo = diapos.map((diapo) =>
  actos.findIndex(([, secciones]) => diapo.ruta && secciones.includes(diapo.ruta[0])));

// secciones cuyas diapos seguidas comparten un solo segmento en la barra de arriba
// (las migas de pan de cada diapo se siguen viendo, por ejemplo síntesis > atom)
export const seccionesAgrupadas = ['síntesis', 'sintesíntesis', 'popu', 'alimentación y caja', 'módulos', 'popucompus', 'popufichas', 'docencia', 'feria'];
// grupo de cada diapo: el nombre de su seccion si esta agrupada, si no su propio numero
export const grupoDeDiapo = diapos.map((diapo, i) =>
  (diapo.ruta && seccionesAgrupadas.includes(diapo.ruta[0]) ? diapo.ruta[0] : i));
