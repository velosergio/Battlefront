import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const secret = () => randomBytes(32).toString('hex');
const password = secret();
const template = readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
const settings = template
  .replace(/^AUTH_SECRET=.*$/m, `AUTH_SECRET=${secret()}`)
  .replace(/^MARIADB_PASSWORD=.*$/m, `MARIADB_PASSWORD=${password}`)
  .replace(/^DATABASE_URL=.*$/m, (url) => url.replace('CAMBIAR', password));

try {
  writeFileSync(new URL('../.env', import.meta.url), settings, { flag: 'wx', mode: 0o600 });
  console.log('Configuración local creada.');
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.log('Se conserva el archivo .env existente.');
}
