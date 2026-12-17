# 2026-doctorado-candidatura-presentacion
## presentar con notas en el celular

1. en el computador, desde esta carpeta: `python3 servidor.py`
2. abrir en el computador `http://localhost:8000` (tecla `f` para pantalla completa)
3. con el celular en la misma red wifi, abrir la direccion `.../notas.html` que imprime el servidor

el celular muestra las notas de la diapo actual, el reloj y la siguiente diapo.
las flechas del celular y del computador cambian de diapo en ambos.

las notas de cada diapo se escriben en el campo `notas` de su archivo en `diapos/`.

para ver todas las notas juntas, de corrido y con un botón para copiarlas, abrir `todas-las-notas.html`.

## respaldo: github pages

la presentación también está publicada en github pages, sin servidor:

- presentación: <https://montoyamoraga.io/2026-doctorado-candidatura-presentacion/>
- notas: <https://montoyamoraga.io/2026-doctorado-candidatura-presentacion/notas.html>

ahí el celular y el computador no se sincronizan (no hay `servidor.py`):
el punto de conexión queda gris, y las notas se avanzan con sus propias flechas.

## cambiar de computador

1. `git clone https://github.com/montoyamoraga/2026-doctorado-candidatura-presentacion.git`
   (o descargar el zip desde github)
2. `cd 2026-doctorado-candidatura-presentacion`
3. `python3 servidor.py`

solo necesita python 3, sin instalar nada más.
