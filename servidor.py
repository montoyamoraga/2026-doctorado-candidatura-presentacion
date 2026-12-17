#!/usr/bin/env python3
# servidor para la presentacion
# - sirve los archivos de esta carpeta (como python -m http.server)
# - mantiene sincronizadas la diapo del computador
#   y la pagina de notas en el celular
#
# uso:
#   python3 servidor.py
# luego abrir en el computador:  http://localhost:8000
# y en el celular (misma red wifi): http://<ip del computador>:8000/notas.html
#
# solo usa la biblioteca estandar de python, no hay que instalar nada

import http.server
import json
import os
import socket
import threading

PUERTO = 8000
CARPETA = os.path.dirname(os.path.abspath(__file__))

# estado compartido: la diapo actual
diapoActual = 0
# condicion para avisar a los clientes cuando cambia la diapo
cambio = threading.Condition()


class Manejador(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=CARPETA, **kwargs)

    # evitar que el navegador guarde versiones viejas de los archivos
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    # no llenar la terminal con cada pedido
    def log_message(self, formato, *args):
        pass

    def do_GET(self):
        if self.path == '/estado':
            self.enviarEventos()
        else:
            super().do_GET()

    # recibe la nueva diapo, ej: POST /ir con cuerpo {"diapo": 3}
    def do_POST(self):
        global diapoActual
        if self.path != '/ir':
            self.send_error(404)
            return
        largo = int(self.headers.get('Content-Length', 0))
        try:
            datos = json.loads(self.rfile.read(largo))
            nueva = int(datos['diapo'])
        except (ValueError, KeyError, TypeError):
            self.send_error(400)
            return
        with cambio:
            if nueva != diapoActual:
                diapoActual = nueva
                cambio.notify_all()
        self.send_response(204)
        self.end_headers()

    # server-sent events: una conexion abierta por cliente,
    # que recibe la diapo actual cada vez que cambia
    def enviarEventos(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.end_headers()
        ultima = None
        try:
            while True:
                with cambio:
                    if ultima == diapoActual:
                        # esperar un cambio, o 15 segundos para mandar
                        # un latido y detectar clientes desconectados
                        cambio.wait(timeout=15)
                    actual = diapoActual
                if actual != ultima:
                    self.wfile.write(f'data: {actual}\n\n'.encode())
                    ultima = actual
                else:
                    self.wfile.write(b': latido\n\n')
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            pass


# ip del computador en la red local, para escribirla en el celular
def ipLocal():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # no manda nada, solo elige la interfaz de salida
        s.connect(('10.255.255.255', 1))
        return s.getsockname()[0]
    except OSError:
        return '127.0.0.1'
    finally:
        s.close()


if __name__ == '__main__':
    servidor = http.server.ThreadingHTTPServer(('0.0.0.0', PUERTO), Manejador)
    servidor.daemon_threads = True
    print(f'presentacion:  http://localhost:{PUERTO}', flush=True)
    print(f'notas celular: http://{ipLocal()}:{PUERTO}/notas.html', flush=True)
    print('ctrl+c para salir', flush=True)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass
