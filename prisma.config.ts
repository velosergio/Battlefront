import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // La generación del cliente durante la compilación no necesita credenciales.
  datasource: { url: process.env.DATABASE_URL },
});
