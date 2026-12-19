const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'App_Resources', 'Android', 'src');
const config = path.join(root, 'google-services.json');
const maps = path.join(root, 'main', 'res', 'values', 'google_maps_key.xml');
if (!fs.existsSync(config) || !fs.existsSync(maps)) {
  console.error('Falta tu configuración de Firebase o Google Maps. Consulta el README y ejecuta npm run configure:android.');
  process.exit(1);
}
console.log('Archivos de configuración local presentes.');
