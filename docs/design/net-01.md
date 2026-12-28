# NET-01 · Aplicación con cuenta

[Roadmap](../../plan/design-roadmap-1.md) · [Diseño](GDD.md) · [Inicio con Compose](../../README.md)

## Desarrollo con MariaDB en Docker y Next.js en el equipo

Usa Node.js 24 y pnpm 12.31.0. Ejecuta los comandos desde la raíz del repositorio.

```sh
pnpm env:local
pnpm install --frozen-lockfile
docker compose up -d --wait db
pnpm db:generate
pnpm db:migrate
pnpm dev:web
```

El [configurador](../../scripts/configurar.mjs) usa [.env.example](../../.env.example) para crear dos secretos independientes sin sobrescribir un archivo existente. Si ya tienes un archivo local, comprueba que la contraseña de DATABASE_URL coincide con MARIADB_PASSWORD y que apunta a la base deseada antes de migrar. Para usar una MariaDB propia, configura la URL y omite el paso de Docker. Nunca incluyas .env en Git. El volumen conserva las credenciales de la primera inicialización.

Abre [la aplicación](http://localhost:3000) y [la ruta de salud](http://localhost:3000/api/health). La [ruta](../../src/app/api/health/route.ts) devuelve 200 si se puede consultar User y 503 si falta la tabla o la conexión. El [servicio de migraciones](../../compose.yaml) ejecuta las migraciones pendientes antes de iniciar la aplicación en Compose. La aplicación y la base se publican solo en la interfaz local, en los puertos 3000 y 3307.

## Acceso y límites del piloto

- [Auth.js](../../src/server/auth.ts) gestiona credenciales y sesiones JWT de 12 horas. Se usa la versión 5 beta prevista por el proyecto. El registro inicia sesión. No hay proveedores externos activos.
- El [validador](../../src/server/credentials.ts) normaliza el correo, conserva la contraseña de 12 a 128 caracteres y usa scrypt con una sal aleatoria por cuenta. El [modelo](../../prisma/schema.prisma) impone un correo único.
- El límite de intentos permite seis por correo y sesenta en total por ventana de un minuto en cada proceso. Para varias réplicas se necesita un contador compartido. El despliegue de desarrollo confía en el host local. Antes de exponerlo a Internet se debe configurar HTTPS y restringir los hosts admitidos en el proxy.
- La [página](../../src/app/page.tsx) comprueba la sesión antes de montar el cliente. Solo la cuenta persiste. Las compras del duelo todavía pertenecen al prototipo local.

## Verificación

Ejecuta `pnpm lint`, `pnpm test`, `node --test tests/duelo.mjs`, `pnpm build` y `pnpm build:web`. Las [pruebas de acceso](../../tests/acceso.test.mjs) cubren validación, límite de intentos, sal y comparación de contraseñas. Para comprobar el flujo en navegador crea una cuenta de prueba, recarga el lobby, cierra sesión, prueba una contraseña incorrecta y vuelve a acceder. Inicia el duelo, compra una mejora y revisa una base rival. Ríndete, inicia otra partida y vuelve al lobby para cerrar sesión.
