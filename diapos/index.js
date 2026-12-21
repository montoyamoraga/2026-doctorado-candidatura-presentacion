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
import populibros from './16-populibros.js';
import criterios from './17-criterios.js';
import metodologia from './18-metodologia.js';
import lineas from './19-lineas.js';
import chufe from './20-chufe.js';
import chufebu from './21-chufebu.js';
import bote from './22-bote.js';
import modulos from './23-modulos.js';
import atenu from './24-atenu.js';
import suma from './25-suma.js';
import reloYParla from './26-relo-y-parla.js';
import placas from './27-placas.js';
import costos from './28-costos.js';
import evaluacion from './29-evaluacion.js';
import popusintesCodigo from './30-popubiblios.js';
import docencia from './31-docencia.js';
import popucompus from './32-popucompus.js';
import popucompusPlacas from './33-popucompus-placas.js';
import popufichas from './34-popufichas.js';
import popufichasPlacas from './35-popufichas-placas.js';
import planDeTrabajo from './36-plan-de-trabajo.js';
import indiceTentativo from './37-indice-tentativo.js';
import resultadosEsperados from './38-resultados-esperados.js';
import ataconso from './39-ataconso.js';
import equipo from './40-equipo.js';
import agradecimientos from './41-agradecimientos.js';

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
  populibros,
  criterios,
  metodologia,
  lineas,
  chufe,
  chufebu,
  bote,
  modulos,
  atenu,
  suma,
  reloYParla,
  placas,
  costos,
  evaluacion,
  popusintesCodigo,
  docencia,
  popucompus,
  popucompusPlacas,
  popufichas,
  popufichasPlacas,
  planDeTrabajo,
  indiceTentativo,
  resultadosEsperados,
  ataconso,
  equipo,
  agradecimientos,
];

// actos de la presentacion, para mostrar arriba de cada diapo:
// todo lo que se va a ver, lo que ya se vio y donde estamos
// siguen las secciones del formulario de proyecto de tesis, en su orden
// (hipótesis, investigación propuesta, metodología, trabajo avanzado,
// plan de trabajo, índice tentativo), mas portada, resultados y agradecimientos
// cada acto tiene un nombre corto y las secciones de diapos que lo forman
// (la seccion de una diapo es el primer elemento de su ruta)
// la diapo de espera no esta en ningun acto: muestra solo sus migas de pan
export const actos = [
  ['portada', ['comisión', 'coordenadas']],
  ['hipótesis', ['definición', 'pregunta', 'hipótesis']],
  ['investigación', ['lugar de enunciación', 'popusintesíntesis']],
  ['metodología', ['criterios', 'metodología']],
  ['trabajo avanzado', ['líneas', 'alimentación y caja', 'módulos', 'relo y parla', 'placas', 'popubiblios', 'docencia', 'popucompus', 'popufichas']],
  ['plan', ['plan de trabajo']],
  ['índice', ['índice tentativo']],
  ['resultados', ['resultados esperados', 'feria']],
  ['agradecimientos', ['equipo', 'agradecimientos']],
];

// acto de cada diapo, por su posicion (-1 si no esta en ningun acto)
export const actoDeDiapo = diapos.map((diapo) =>
  actos.findIndex(([, secciones]) => diapo.ruta && secciones.includes(diapo.ruta[0])));
