# Biblioteca Mobile — Proyecto del Módulo 4

Proyecto del curso Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux. La aplicación incorpora capacidades nativas del teléfono para compartir recomendaciones, fotografías y notificaciones, consultar la ubicación de una biblioteca y verificar el estado Redux mediante pruebas automatizadas.

El catálogo, la API, la búsqueda, los favoritos y el estado de lectura del proyecto previo se conservan como base funcional. La pantalla inicial **Mód. 4** reúne las funcionalidades evaluadas aquí. Identificador Android independiente: `org.biblioteca.mobile.modulo4` (versión 4.0.0).

## Requisitos de evaluación del Módulo 4

| # | Requisito | Implementación | Cómo verificar |
|---|---|---|---|
| 1 | Token Firebase con credenciales propias | `mobile/src/app/services/notifications.service.ts` | Activar Firebase y copiar el token real del dispositivo. |
| 2 | Toast de notificación recibida | `notifications.service.ts` | Enviar una notificación de prueba FCM con la app abierta; observar el Toast y el último mensaje. |
| 3 | Compartir texto | `native-tools.component.ts` | Escribir una recomendación y pulsar Compartir texto. |
| 4 | Compartir imagen | `native-tools.component.ts`, `src/assets/tarjeta-biblioteca.png` | Pulsar Compartir imagen de Biblioteca Mobile. |
| 5 | Cámara | `native-tools.component.ts` | Tomar una fotografía y conceder permiso de cámara. |
| 6 | Compartir fotografía | `native-tools.component.ts` | Captura ImageAsset → ImageSource → shareImage. |
| 7 | Maps con cuenta propia | `AndroidManifest.xml`, `scripts/configure-android.cjs`, `native-tools.component.ts` | Configurar clave propia, abrir mapa. |
| 8 | Marcador | `native-tools.component.ts` | Tocar marcador de la Biblioteca Nacional del Perú, San Borja. |
| 9 | Jasmine sobre un reducer real | `mobile/tests/reading.store.spec.ts` | Ejecutar npm test y observar 5 pruebas. |
| 10 | Karma JUnit Reporter | `mobile/karma.conf.js`, `mobile/reports/junit.xml` | Ejecutar npm test; revisar XML generado. |

## Estado de las verificaciones

- Se instalaron las dependencias fijadas por `package-lock.json`.
- TypeScript y el compilador Angular se verificaron en el entorno de preparación.
- La API de catálogo conservada superó también sus 5 pruebas automatizadas.
- Se ejecutó Jasmine con Karma y jsdom sobre el reducer de la aplicación: **5 pruebas, 0 errores y 0 fallos**. El archivo `mobile/reports/junit.xml` incluido es la salida real de Karma JUnit Reporter. También puede ejecutarse con ChromeHeadless mediante `npm test -- --browsers ChromeHeadless` si Chrome está instalado.
- Android verificado el 18/12/2026: token Firebase, recepcion de notificaciones reales, compartir texto e imagen, captura con camara y compartir fotografia. Toast implementado, sin captura visual. Cinco pruebas Jasmine aprobadas y reporte XML generado. Google Maps y marcador pendientes por falta de clave propia. iOS no probado.
- Se incluye un test funcional opcional con Appium (`e2e/`), pendiente de ejecutar en un Android donde se instale la app.

## 1. Instalación en Windows

Utiliza Node.js 22, NativeScript CLI y Android Studio/JDK ya configurados para el proyecto previo. En PowerShell, desde la carpeta extraída:

```powershell
cd mobile
npm ci --legacy-peer-deps
npm run check:types
npm test
```

El reporte se genera en `mobile/reports/junit.xml`. Ábrelo y comprueba que tenga tests="5", errors="0" y failures="0".

## 2. Configuración de Firebase (tu propia cuenta)

1. Ingresa a https://console.firebase.google.com/ y crea un proyecto propio.
2. Registra una aplicación Android con nombre de paquete exactamente **org.biblioteca.mobile.modulo4**.
3. Descarga `google-services.json` a una carpeta privada. No descargues claves de cuenta de servicio ni las compartas.
4. Configura Cloud Messaging desde tu proyecto; la aplicación obtiene su propio token mediante el SDK.

## 3. Configuración de Google Maps (tu propia cuenta)

1. Ingresa a https://console.cloud.google.com/ con tu cuenta. Elige un proyecto y habilita Maps SDK for Android. Verifica los requisitos de facturación y cuotas de Google.
2. Crea una API key; limítala al SDK de Android y restringe la aplicación a `org.biblioteca.mobile.modulo4` y al SHA-1 del certificado con el que compilarás (por ejemplo, el debug keystore de Android). No la subas al repositorio.
3. Desde la carpeta `mobile/`, en la terminal PowerShell, ejecuta:

```powershell
$env:GOOGLE_MAPS_API_KEY = Read-Host "API key restringida de Google Maps"
npm run configure:android -- "C:\Users\TU_USUARIO\Downloads\google-services.json"
Remove-Item Env:GOOGLE_MAPS_API_KEY
npm run android
```

El script comprueba que el JSON pertenezca al paquete correcto y genera los archivos locales de configuración; ambos están excluidos de Git. Tras abrir la app, selecciona la pestaña Mód. 4. Si el mapa aparece vacío, comprueba API habilitada, facturación, restricciones y huella SHA-1 de la firma de la app.

## 4. Verificar funcionalidades

Consulta [docs/pruebas-modulo-4.md](docs/pruebas-modulo-4.md). No necesitas la API de catálogo para probar las funciones nativas. Si deseas usar búsqueda:
- En una terminal: `cd api`, `npm install`, `npm test`, `npm start`.
- En otra: `ngrok http 3000`.
- Actualiza el valor en `mobile/src/app/config/api.config.ts` con la URL HTTPS del túnel propio. Ejecuta la app nuevamente.

Si faltan recursos de la plantilla Android al compilar, consulta [docs/base-catalogo.md](docs/base-catalogo.md) y copia solo los recursos faltantes desde una plantilla compatible. No sobrescribas el código ni las credenciales locales.

Para Firebase, pulsa Activar, copia el token, conserva la app en primer plano y desde la consola Firebase utiliza el envío de mensaje de prueba indicando el token. Comprueba el Toast y la última notificación. No publiques el token en evidencias públicas. Para pruebas de cámara real usa un dispositivo Android.

## 5. Appium (prueba funcional opcional)

Instala Appium y el driver UIAutomator2 compatibles con tu entorno. Con el teléfono conectado y la aplicación ya instalada:
```powershell
npx appium
```
En otra terminal, desde la raíz:
```powershell
python -m pip install -r e2e/requirements.txt
python -m pytest e2e -v
```
Si hay varios dispositivos, configura `ANDROID_SERIAL`. Este test automatiza la navegación Inicio → Mód. 4 y verifica la presencia de la pantalla y control Firebase. No sustituye las verificaciones de los servicios externos.

## 6. Entrega en GitHub

Crea un repositorio independiente vacío llamado **biblioteca-mobile-modulo-4**. Desde la raíz extraída, abre PowerShell:

```powershell
git init
git add .
git diff --cached --stat
git commit -m "Biblioteca Mobile - Proyecto del Modulo 4"
git branch -M main
git remote add origin https://github.com/rafaelvasquez-hue/biblioteca-mobile-modulo-4.git
git push -u origin main
```

La dirección anterior es el destino previsto, no una confirmación de publicación. Verifica en GitHub que se vea el README y que el repositorio no tenga secretos. Comparte el enlace confirmado en Coursera y solo evidencias reales; respeta su código de honor y atribuye cualquier ayuda de IA según las reglas del curso.

## Referencias

- NativeScript Firebase Core: https://docs.nativescript.org/plugins/firebase-core
- NativeScript Firebase Messaging: https://docs.nativescript.org/plugins/firebase-messaging
- NativeScript Camera: https://docs.nativescript.org/plugins/camera
- NativeScript Social Share: https://docs.nativescript.org/plugins/social-share
- NativeScript Google Maps: https://docs.nativescript.org/plugins/google-maps
- NgRx: https://ngrx.io/guide/store
- Jasmine: https://jasmine.github.io/
- Karma JUnit Reporter: https://www.npmjs.com/package/karma-junit-reporter
- Biblioteca Nacional del Perú, sede San Borja (marcador de referencia): https://commons.wikimedia.org/wiki/Category:Biblioteca_Nacional_del_Per%C3%BA_-_Sede_San_Borja
