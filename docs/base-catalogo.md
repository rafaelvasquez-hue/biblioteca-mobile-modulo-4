# Apéndice: mantenimiento del catálogo previo (no es la rúbrica del Módulo 4)

Realiza las pruebas con la aplicación ejecutándose. Las casillas están pendientes hasta que las verifiques personalmente.

| Evidencia | Prueba / resultado esperado |
|---|---|
| E01 | Navegador: GET `/api/books?q=Python`, un resultado en JSON; GET sin q, diez resultados. |
| E02 | Buscar: escribir `Python`, pulsar Buscar y ver un resultado. |
| E03 | Mostrar `api.config.ts` con la URL HTTPS y la terminal Ngrok con una petición GET real. No mostrar token. |
| E04 | Mostrar `books.service.ts` con `Http.request` y la query codificada. |
| E05 | Abrir Ajustes: nombre guardado leído desde AppSettings. |
| E06 | Cambiar nombre, guardar, cerrar proceso y volver a abrir: mismo nombre. |
| E07 | En Buscar, pulsar estrella: pasa de ☆ a ★. |
| E08 | Abrir Favoritos y verificar libro; cerrar y volver a abrir app para demostrar SQLite. |
| E09 | Pulsar Leer ahora: mensaje de confirmación y acción `readNow` en código. |
| E10 | Abrir Inicio: libro visible mediante selector Redux; repetir con otro libro. |

Capturas sugeridas: `01-api.png`, `02-busqueda.png`, `03-ngrok.png`, `04-service.png`, `05-settings.png`, `06-usuario-persistente.png`, `07-estrella.png`, `08-favoritos.png`, `09-leer-ahora.png`, `10-inicio.png`. Guarda las capturas reales en `docs/evidencias/`. No incluyas credenciales ni información privada.

## Diagnóstico

- Si no aparecen libros, comprueba la API local, la terminal Ngrok, la URL configurada y el acceso HTTPS desde el teléfono.
- Si faltan recursos de compilación nativa, genera una plantilla Angular oficial compatible con NativeScript 8 / Angular 18 en otra carpeta (consulta las versiones en npm) y copia únicamente los recursos de plataforma que falten a `mobile/App_Resources`, conservando los permisos INTERNET y CAMERA, POST_NOTIFICATIONS, y la entrada de API Key de Maps. No reemplaces `src/app`.
- Si falla la instalación de una dependencia, registra el mensaje exacto y ejecuta `ns doctor android`; no mezcles versiones principales al azar.
- La selección Redux permanece mientras el proceso esté abierto; SQLite y AppSettings son persistentes.
- Verifica Android antes de afirmar que se ha probado iOS. La compilación iOS requiere macOS y Xcode.
