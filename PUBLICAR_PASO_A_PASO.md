# Publicar NeoMonitor Público 2.0

La aplicación ya está completa. Falta únicamente alojarla en una cuenta de internet para obtener una dirección HTTPS.

## Método recomendado: GitHub + Render

### Parte 1: subir los archivos a GitHub

1. Cree un repositorio nuevo en GitHub.
2. Descomprima este ZIP.
3. Suba **el contenido de la carpeta `NeoMonitor_Publico_2_0`**, no el ZIP.
4. Compruebe que en la raíz se vean:
   - `server.js`
   - `package.json`
   - `render.yaml`
   - carpeta `public`
   - carpeta `vendor`

### Parte 2: publicarlo en Render

1. Entre a Render con su cuenta.
2. Cree un servicio desde el repositorio de GitHub.
3. Render leerá `render.yaml`.
4. Espere a que el estado sea **Live**.
5. Abra la dirección HTTPS que Render le entregue.

Ejemplo de formato:

`https://nombre-del-servicio.onrender.com`

## Uso durante el curso

### Dispositivo del instructor

1. Abra la dirección HTTPS.
2. Pulse **Crear sesión**.
3. Controle frecuencia cardíaca, SpO₂ y cronómetro.
4. Muestre el QR.

### Segundo dispositivo

1. Escanee el QR.
2. Pulse **Activar sonido**.
3. Coloque el navegador en pantalla completa.

Los dispositivos pueden usar redes diferentes porque la sincronización ocurre por internet.

## Comprobación rápida

Abra:

`https://SU-DIRECCION/health`

Debe aparecer una respuesta con:

- `ok: true`
- `service: NeoMonitor Público`
- `version: 2.0`

## Importante

`localhost` sirve únicamente para pruebas en la computadora. La conexión independiente del WiFi, firewall y router comienza cuando ambos dispositivos usan la misma dirección pública HTTPS.
