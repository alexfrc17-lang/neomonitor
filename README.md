# NeoMonitor Público 2.0

Monitor neonatal remoto para simulación clínica.

## Incluye

- Frecuencia cardíaca.
- SpO₂.
- Ondas animadas.
- Sonido sincronizado con la frecuencia cardíaca.
- Cronómetro con iniciar, pausar y reiniciar.
- Panel del instructor.
- Pantalla del monitor.
- Sesiones mediante código de seis dígitos.
- QR con acceso directo a la sesión.
- Sincronización en tiempo real con Socket.IO.
- Configuración para publicación mediante `render.yaml`.
- Dockerfile.
- Ruta `/health`.

## Inicio local

Ejecute `INICIAR_LOCAL.bat`.

El modo local sirve para comprobar la aplicación en la computadora. Para celulares en redes diferentes, publique la aplicación siguiendo `PUBLICAR_PASO_A_PASO.md`.

## Sonido

El segundo dispositivo debe tocar **Activar sonido** una vez. Esta interacción es necesaria para que el navegador permita reproducir audio.
