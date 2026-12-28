import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';

const runtime = globalThis as typeof globalThis & { battlefrontDb?: PrismaClient };

function createClient() {
  const value = process.env.DATABASE_URL;
  if (!value || !URL.canParse(value)) throw new Error('Configura DATABASE_URL para MariaDB.');
  const url = new URL(value);
  if (url.protocol !== 'mysql:' || !url.hostname || url.pathname.length < 2) {
    throw new Error('DATABASE_URL debe indicar el servidor y la base de datos de MariaDB.');
  }
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    connectionLimit: 5,
    acquireTimeout: 3000,
    connectTimeout: 2000,
  });
  return new PrismaClient({ adapter });
}

export function db() {
  runtime.battlefrontDb ??= createClient();
  return runtime.battlefrontDb;
}
