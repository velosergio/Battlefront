# Battlefront

RTS de navegador para PC. El jugador administra oro, edificios y mejoras. Las tropas avanzan y combaten automáticamente. Mantén en español los textos del juego y la documentación.

## Antes de editar

- Consulta el [roadmap](plan/design-roadmap-1.md) para ubicar el trabajo. [prompt.md](prompt.md) define las fases A–D, el stack objetivo y las guías por especialidad. Los [diagramas y reglas](docs/Battelfront%20-%20concept.pdf) y el [diseño y universo](docs/Battlefront.pdf) describen la visión completa. Registra en el diseño las discrepancias que resuelvas.
- Comprueba `git status --short` y el diff de los archivos afectados. Conserva los cambios ajenos. Evita editar dependencias, artefactos de `dist/` o los PDF originales.
- Distingue el prototipo Vite de la aplicación Next.js de A3. Una corrección del prototipo no implica migrar el proyecto. La primera entrega de producto es un duelo autenticado contra IA. PvP, clasificación y administración llegan después.

## Entorno actual

Desde la raíz, con Node.js 24 o superior y pnpm 12.31.0 según el README y `package.json`.

| Comando | Uso |
| --- | --- |
| `pnpm install --frozen-lockfile` | Instalar las dependencias fijadas |
| `pnpm dev` | Iniciar Vite con recarga automática |
| `pnpm env:local` | Crear .env local sin sobrescribir secretos existentes |
| `pnpm db:generate` | Generar el cliente Prisma antes de compilar Next.js |
| `pnpm db:migrate` | Aplicar las migraciones en la MariaDB indicada por DATABASE_URL |
| `pnpm dev:web` | Iniciar Next.js con Auth.js |
| `pnpm build:web` | Compilar la aplicación Next.js |
| `docker compose up --build` | Iniciar MariaDB, migraciones y aplicación con .env local |
| `pnpm lint` | Revisar con Biome |
| `pnpm test` | Ejecutar Vitest para la IA, el combate y los finales del duelo |
| `pnpm exec tsc --noEmit` | Comprobar tipos sin generar archivos |
| `pnpm build` | Comprobar tipos y generar el cliente en `dist/` |
| `pnpm preview` | Revisar localmente la última compilación |

Usa pnpm y conserva el lockfile. El prototipo se sirve como sitio estático. No requiere BD. Ejecuta las pruebas del núcleo con `node --test tests/duelo.mjs`. Revisa el alcance antes de usar `pnpm format` o `pnpm lint:fix`, que escriben en varios archivos.

## Principios obligatorios de desarrollo

Es obligatorio aplicar **DRY** y **SOLID** al escribir o modificar código.

- **DRY**. Mantén una única fuente de verdad para cada regla de negocio y reutiliza la lógica compartida.
- **SOLID**. Aplica los cinco principios de responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces e inversión de dependencias.

## Dónde trabajar

- `src/App.tsx` gestiona la navegación. En `src/components/`, LobbyScreen recoge nombre y nación, GameScreen lleva el reloj y el resultado, GameHUD muestra información y PixiGameCanvas controla el montaje del motor.
- En `src/game/managers/GameManager.ts`, Pixi gestiona el montaje, el reloj y el dibujo. En `src/game/core/duel.ts` están las reglas, los parámetros y la IA del duelo local.
- Sigue `biome.json` y los patrones locales de TypeScript. Usa comillas simples, ancho de 100 columnas y componentes en PascalCase. Evita actualizar React en cada fotograma.
- Con PixiJS 8 espera a `app.init()` antes de usar `app.canvas`. Considera el desmontaje durante la inicialización. Libera ticker, intervalos y recursos al salir o reiniciar.
- Al extraer la simulación usa TypeScript puro, tiempo fijo y entidades con propietario y carril. Mantén Pixi, React, Next, transporte y persistencia fuera del núcleo. El servidor valida las intenciones y calcula el estado de la partida online.
- Para arte y UI sigue la dirección táctica de [prompt.md](prompt.md#dirección-uiux). Comprueba las siluetas al tamaño real, distingue bandos también por forma y documenta procedencia y derechos de los recursos.

## Verificación

Para código ejecuta `pnpm lint` y `pnpm build`. Si cambia el juego, comprueba en navegador el lobby, el inicio sin errores de consola, las oleadas, el oro, una mejora propia, el rechazo de mejoras rivales, la rendición y una segunda partida sin duplicados. Informa qué falló o quedó sin comprobar. La compilación por sí sola no prueba el arranque de Pixi.

Para cambios de A3 ejecuta también `pnpm db:generate` y `pnpm build:web`. Verifica salud, registro, inicio y cierre de sesión con una base aislada.

Para documentación comprueba enlaces y nombres de archivos. Al completar una tarea del roadmap registra fecha y evidencia. Actualiza los comandos de esta guía cuando cambie el entorno.
