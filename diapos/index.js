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
import panteon from './08-panteon.js';
import sintesintesis from './09-sintesintesis.js';
import peterBlasser from './10-peter-blasser.js';
import popu from './11-popu.js';
import tatsuyaTakahashi from './12-tatsuya-takahashi.js';
import manuelScorza from './13-manuel-scorza.js';
import populibros from './14-populibros.js';
import criterios from './15-criterios.js';
import metodologia from './16-metodologia.js';
import lineas from './17-lineas.js';
import chufe from './18-chufe.js';
import chufebu from './19-chufebu.js';
import bote from './20-bote.js';
import modulos from './21-modulos.js';
import atenu from './22-atenu.js';
import suma from './23-suma.js';
import reloYParla from './24-relo-y-parla.js';
import placas from './25-placas.js';
import costos from './26-costos.js';
import evaluacion from './27-evaluacion.js';
import popusintesCodigo from './28-popubiblios.js';
import docencia from './29-docencia.js';
import popucompus from './30-popucompus.js';
import popucompusPlacas from './31-popucompus-placas.js';
import popufichas from './32-popufichas.js';
import popufichasPlacas from './33-popufichas-placas.js';
import planDeTrabajo from './34-plan-de-trabajo.js';
import indiceTentativo from './35-indice-tentativo.js';
import resultadosEsperados from './36-resultados-esperados.js';
import ataconso from './37-ataconso.js';
import equipo from './38-equipo.js';
import agradecimientos from './39-agradecimientos.js';

export const diapos = [
  espera,
  comision,
  coordenadas,
  definicion,
  pregunta,
  hipotesis,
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
