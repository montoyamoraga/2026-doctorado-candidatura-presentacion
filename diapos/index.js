// lista ordenada de diapos
// para agregar o reordenar diapos,
// solo hay que cambiar este archivo

import espera from './00-espera.js';
import comision from './01-comision.js';
import coordenadas from './02-coordenadas.js';
import pregunta from './03-pregunta.js';
import lugarDeEnunciacion from './04-lugar-de-enunciacion.js';
import sintesis from './05-sintesis.js';
import panteon from './06-panteon.js';
import sintesintesis from './07-sintesintesis.js';
import peterBlasser from './08-peter-blasser.js';
import popu from './09-popu.js';
import tatsuyaTakahashi from './10-tatsuya-takahashi.js';
import manuelScorza from './11-manuel-scorza.js';
import populibros from './12-populibros.js';
import criterios from './13-criterios.js';
import metodologia from './14-metodologia.js';
import lineas from './15-lineas.js';
import chufe from './16-chufe.js';
import chufebu from './17-chufebu.js';
import bote from './18-bote.js';
import modulos from './19-modulos.js';
import atenu from './20-atenu.js';
import suma from './21-suma.js';
import reloYParla from './22-relo-y-parla.js';
import placas from './23-placas.js';
import costos from './24-costos.js';
import evaluacion from './25-evaluacion.js';
import popusintesCodigo from './26-popubiblios.js';
import docencia from './27-docencia.js';
import popucompus from './28-popucompus.js';
import popucompusPlacas from './29-popucompus-placas.js';
import popufichas from './30-popufichas.js';
import popufichasPlacas from './31-popufichas-placas.js';
import planDeTrabajo from './32-plan-de-trabajo.js';
import indiceTentativo from './33-indice-tentativo.js';
import resultadosEsperados from './34-resultados-esperados.js';
import ataconso from './35-ataconso.js';
import equipo from './36-equipo.js';
import agradecimientos from './37-agradecimientos.js';

export const diapos = [
  espera,
  comision,
  coordenadas,
  pregunta,
  lugarDeEnunciacion,
  sintesis,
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
  ['hipótesis', ['pregunta']],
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
