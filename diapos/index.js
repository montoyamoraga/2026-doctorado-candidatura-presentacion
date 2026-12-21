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
import freire from './08-freire.js';
import atom from './09-atom.js';
import panteon from './10-panteon.js';
import sintesintesis from './11-sintesintesis.js';
import peterBlasser from './12-peter-blasser.js';
import popu from './13-popu.js';
import tatsuyaTakahashi from './14-tatsuya-takahashi.js';
import manuelScorza from './15-manuel-scorza.js';
import criterios from './16-criterios.js';
import metodologia from './17-metodologia.js';
import lineas from './18-lineas.js';
import chufe from './19-chufe.js';
import chufebu from './20-chufebu.js';
import bote from './21-bote.js';
import atenu from './22-atenu.js';
import suma from './23-suma.js';
import placas from './24-placas.js';
import evaluacion from './25-evaluacion.js';
import vcvRack from './26-vcv-rack.js';
import popusintesCodigo from './27-popubiblios.js';
import docencia from './28-docencia.js';
import popucompus from './29-popucompus.js';
import popucompusPlacas from './30-popucompus-placas.js';
import popufichas from './31-popufichas.js';
import popufichasPlacas from './32-popufichas-placas.js';
import indiceTentativo from './34-indice-tentativo.js';
import resultadosEsperados from './33-resultados-esperados.js';
import ataconso from './35-ataconso.js';
import equipo from './36-equipo.js';
import agradecimientos from './37-agradecimientos.js';

export const diapos = [
  espera,
  comision,
  coordenadas,
  definicion,
  pregunta,
  hipotesis,
  lugarDeEnunciacion,
  sintesis,
  freire,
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
  chufebu,
  bote,
  atenu,
  suma,
  placas,
  evaluacion,
  vcvRack,
  popusintesCodigo,
  docencia,
  popucompus,
  popucompusPlacas,
  popufichas,
  popufichasPlacas,
  resultadosEsperados,
  indiceTentativo,
  ataconso,
  equipo,
  agradecimientos,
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
  ['trabajo avanzado', ['líneas', 'alimentación y caja', 'módulos', 'placas', 'vcv rack', 'popubiblios', 'docencia', 'popucompus', 'popufichas']],
  ['resultados', ['resultados esperados', 'índice tentativo', 'feria']],
  ['agradecimientos', ['equipo', 'gente']],
];

// acto de cada diapo, por su posicion (-1 si no esta en ningun acto)
export const actoDeDiapo = diapos.map((diapo) =>
  actos.findIndex(([, secciones]) => diapo.ruta && secciones.includes(diapo.ruta[0])));

// secciones cuyas diapos seguidas comparten un solo segmento en la barra de arriba
// (las migas de pan de cada diapo se siguen viendo, por ejemplo síntesis > freire)
export const seccionesAgrupadas = ['síntesis', 'sintesíntesis', 'popu', 'alimentación y caja', 'módulos', 'popucompus', 'popufichas'];
// grupo de cada diapo: el nombre de su seccion si esta agrupada, si no su propio numero
export const grupoDeDiapo = diapos.map((diapo, i) =>
  (diapo.ruta && seccionesAgrupadas.includes(diapo.ruta[0]) ? diapo.ruta[0] : i));
