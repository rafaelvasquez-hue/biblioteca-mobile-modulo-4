const fs = require('node:fs');
const path = require('node:path');
const input = process.argv[2];
const key = process.env.GOOGLE_MAPS_API_KEY;
if (!input || !key || !/^AIza[\w-]+$/.test(key)) {
  console.error('Uso: configura GOOGLE_MAPS_API_KEY y ejecuta npm run configure:android -- RUTA_AL_GOOGLE_SERVICES_JSON');
  process.exit(1);
}
const config = JSON.parse(fs.readFileSync(input, 'utf8'));
const packageName = 'org.biblioteca.mobile.modulo4';
if (!config.client?.some(c => c.client_info?.android_client_info?.package_name === packageName)) {
  throw new Error('google-services.json no pertenece a ' + packageName + '. Registra la aplicación correcta en Firebase.');
}
const root = path.resolve(__dirname, '..', 'App_Resources', 'Android', 'src');
const res = path.join(root, 'main', 'res', 'values');
fs.mkdirSync(res, { recursive: true });
fs.copyFileSync(path.resolve(input), path.join(root, 'google-services.json'));
fs.writeFileSync(path.join(res, 'google_maps_key.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources><string name="biblioteca_maps_api_key" translatable="false">' + key + '</string></resources>\n');
console.log('Configuración local de Firebase y Maps creada. No subas estas claves al repositorio.');
