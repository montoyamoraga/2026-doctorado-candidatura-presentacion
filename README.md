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

## lista de chequeo para el día de la presentación

### la noche anterior

- [ ] abrir el respaldo en github pages y recorrerlo entero: fotos, video de la diapo 00 y textos al día
- [ ] abrir `todas-las-notas.html` y guardarlo como pdf en el celular, o imprimirlo, por si el celular no se sincroniza
- [ ] cargar computador, celular y control remoto, y llevar el adaptador de video y el cargador

### en la sala, antes de empezar

1. [ ] conectar el computador al proyector (pantalla duplicada o proyector como pantalla principal) y revisar que la diapo 00 no se corte
2. [ ] en esta carpeta: `python3 servidor.py`
3. [ ] abrir `http://localhost:8000` en el navegador donde ya probaste que el video gira, ir a la diapo 00 y apretar `f` para pantalla completa
4. [ ] en el celular, en la misma red wifi, abrir la dirección `notas.html` que imprime el servidor
5. [ ] avanzar una diapo y revisar que el celular la siga, luego volver a la diapo 00 y revisar que el video gire
6. [ ] activar no molestar en computador y celular, y cerrar las aplicaciones de mensajería y correo

### si algo falla

- **el celular no llega al computador**: la wifi de la universidad suele aislar los dispositivos. compartir internet desde el celular, conectar el computador a esa red y reiniciar `servidor.py`, que imprime la dirección nueva
- **falla el servidor local**: presentar desde el respaldo en github pages, con las notas en pdf
- **el video no se reproduce**: la diapo 00 igual muestra "en breve comenzamos", no arreglarlo en vivo

### teclas

`→` o espacio avanza, `←` retrocede, `f` alterna pantalla completa.
