# Guía de verificación — Proyecto del Módulo 4

Después de configurar tus propios servicios e instalar en Android, verifica cada requisito:

- [ ] Token real recibido y visualizado en la pestaña Mód. 4.
- [ ] Toast recibido tras enviar una notificación real desde Firebase.
- [ ] Compartir texto: el selector de aplicaciones se abre con la recomendación.
- [ ] Compartir imagen de demostración: el selector recibe la tarjeta PNG.
- [ ] Cámara: toma una fotografía, acepta la captura y verifica la vista previa.
- [ ] Compartir fotografía: el selector recibe la imagen capturada.
- [ ] Maps: mapa visible con tu propia API key.
- [ ] Marker visible, título Biblioteca Nacional del Perú.
- [x] Jasmine: 5 pruebas del reducer ejecutadas con éxito en Karma/jsdom en el entorno de preparación.
- [x] JUnit: XML generado por el reporter real en `mobile/reports/junit.xml`. Repetir en tu equipo.

## Evidencias

Guarda capturas propias en `docs/evidencias/` (oculta tokens FCM completos, correos, claves y otros datos sensibles). Se sugieren nombres: `01_firebase.png`, `02_toast.png`, `03_compartir_texto.png`, `04_compartir_imagen.png`, `05_camara.png`, `06_compartir_foto.png`, `07_mapa_marker.png`, `08_karma.png`.

No marques como aprobadas las pruebas nativas hasta haberlas ejecutado. La prueba de Toast se realiza con la app en primer plano.

## Pruebas de reducer reproducibles

```powershell
cd mobile
npm ci --legacy-peer-deps
npm run check:types
npm test
Get-Content reports/junit.xml
```

Los tests verifican el estado inicial, alta de un libro sin mutación, prevención de duplicados, eliminación y conservación del estado ante una acción desconocida.
