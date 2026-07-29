# Publicar NeoMonitor en Render

El proyecto ya incluye `render.yaml`, por lo que Render puede leer automáticamente la configuración.

## Datos preparados

- Servicio: Node.js.
- Instalación: `npm install`.
- Inicio: `npm start`.
- Verificación: `/health`.
- WebSockets: Socket.IO.
- Puerto: usa automáticamente la variable `PORT` del servidor.

## Único paso que requiere al propietario

La publicación necesita una cuenta de Render y un repositorio GitHub porque la dirección pública queda vinculada a esas cuentas.

1. Cree un repositorio vacío en GitHub.
2. Suba todo el contenido de esta carpeta a la raíz del repositorio.
3. Entre a Render.
4. Seleccione **New > Blueprint**.
5. Conecte el repositorio.
6. Render detectará `render.yaml`.
7. Confirme la creación del servicio.
8. Al finalizar, Render mostrará una dirección como:
   `https://neomonitor.onrender.com`

## Uso

### Instructor
1. Abra la dirección publicada.
2. Pulse **Crear nueva sesión**.
3. Verá un código de seis dígitos.
4. Modifique FC, SpO₂ o cronómetro.

### Monitor
1. Abra la misma dirección en el otro dispositivo.
2. Escriba el código.
3. Pulse **Abrir monitor**.

Los dispositivos pueden usar redes diferentes, siempre que ambos tengan internet.

## Prueba técnica

Abra:

`https://SU-DIRECCION.onrender.com/health`

Debe responder:

`{"ok":true,"service":"NeoMonitor","version":"1.3"}`


## QR y sonido

El QR se genera dentro del servidor mediante la dependencia `qrcode`; no depende de una página externa.

Al abrir el monitor, el usuario debe tocar **Activar sonido** una vez. Esto es obligatorio por las políticas de reproducción automática de Chrome, Safari y otros navegadores.


Esta versión incluye el generador QR dentro del repositorio y no requiere una dependencia QR adicional.
