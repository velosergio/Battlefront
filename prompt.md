# Prompt para agentes: Battlefront (RTS web)

---

## Cómo usar este documento

1. **Orden de lectura recomendado**: fases de producto → stack → arquitectura → tiempo real → motor de juego → datos → UI/UX → seguridad y ops.
2. **Al implementar**, respeta la **Fase A** como primer entregable jugable; no mezclar requisitos de **Fase D** (admin, dashboard de salud) en el vertical slice inicial.
3. El prototipo local usa Vite y PixiJS 8. Conservar el [núcleo TypeScript](src/game/core/duel.ts) al preparar el cliente 3D en Babylon.js y la futura aplicación Next.js.
4. **Skills**: antes de escribir código en un frente, abre la skill indicada en [Mapa de skills](#mapa-de-skills) (carpeta `.agents/skills/` del repo).
5. **Orquestación con subagentes**: para exploraciones amplias (“¿dónde está X?”, varias carpetas) o **frentes independientes** (p. ej. borrador de esquema Prisma en paralelo con protocolo WebSocket), delega búsquedas en subagentes de exploración o tareas paralelas; el **agente principal** consolida decisiones, mantiene alineados el contrato WS, el esquema Prisma y las APIs públicas, y aplica el mapa de skills. No combines en un solo paso “explorar todo el repo” y “implementar decenas de archivos”. Los subagentes no sustituyen revisión humana en **auth y seguridad**.

---

## Resumen ejecutivo

**Battlefront** es un RTS en navegador. El jugador es un comandante que **no controla unidades directamente**: gestiona **edificios, mejoras y economía**. Las **unidades** se generan y combaten por **IA**, moviéndose en **tres carriles** (izquierdo, centro, derecho).

- **Online obligatorio**: no hay modo offline; toda partida requiere autenticación.
- **Autoridad del servidor**: oro, combate, mejoras y victoria se calculan y validan en el backend / motor; el cliente renderiza y envía **intenciones**.
- **Primera meta jugable (Fase A)**: **duelo jugador vs IA** estable, con persistencia en **MariaDB** y sincronización por **WebSocket**, desplegable en local con **Docker**.

El sistema debe ser **performante, escalable** y con UI **clara y coherente** con el campo de batalla.

---

## Fases de producto

| Fase | Nombre | Objetivo | Incluye (orientativo) |
|------|--------|----------|------------------------|
| **A** | Primera jugable | Vertical slice online vs IA | Auth email/contraseña; crear/iniciar partida vs IA; WS + motor autoritativo; snapshots en BD; interfaz y escena mínima en **Babylon.js**; condición de victoria PvE; Docker Compose (app + MariaDB) |
| **B** | Profundidad | Misma partida, más pulida | Carriles explícitos en lógica y UI; balance economía/combate; más feedback visual; refinamiento de reconexión |
| **C** | PvP humano | Dos o más humanos | Salas o matchmaking ligero; mismo contrato de mensajes; condición “último en pie” o por objetivos según modo |
| **D** | Post-Alpha / operaciones | Herramientas y metajuego | **Panel admin** (config motor, CRUD tropas/héroes/buffs, editor de mapas); **dashboard de salud** (API, WS, DB, workers, métricas, logs); replay; espectador; ELO; feature flags de balance |

**Fuera de Fase A**: panel admin completo, dashboard DevOps completo, matchmaking PvP como requisito del MVP inicial.

---

## Stack obligatorio

| Capa | Elección | Notas |
|------|----------|--------|
| Framework | **Next.js (App Router)**, React, **TypeScript** | Route Handlers / API para REST; límites claros Server vs Client Components |
| Base de datos | **MariaDB** | Prisma `provider = "mysql"` |
| ORM | **Prisma** | Migraciones versionadas |
| Auth | **Auth.js (NextAuth v5)** | Credenciales **email + contraseña**; proveedores OAuth en UI con etiqueta **“Próximamente”** (no implementar como obligatorio en Fase A salvo decisión explícita). Evitar JWT manual ad-hoc salvo justificación documentada |
| Tiempo real | **WebSocket** con librería **`ws`** (o equivalente mínimo) | **Protocolo JSON versionado**; capa de transporte **intercambiable** (el núcleo del juego no importa `ws` ni Next). Socket.io solo si se documenta necesidad (rooms, fallbacks) y el coste de bundle/ops |
| Cliente de juego | **Babylon.js** | Escena 3D en cliente con WebGL 2 y WebGPU opcional. El servidor envía el estado por WS. |
| Validación | **Zod** | Payloads de API y mensajes WS |
| Estilos | **Tailwind CSS** + tokens (CSS variables) | Coherencia con paleta del canvas |
| Estado UI | Server state + URL primero | **Zustand** u otro store solo donde aporte (HUD reactivo, preferencias); no “Zustand por defecto” sin criterio |
| Tests | **Vitest** (motor/lógica pura); **Playwright** (smoke E2E, opcional tras Fase A) | |

---

## Dirección UI/UX

El campo de batalla seguirá la [dirección de miniaturas 3D](docs/art/direccion.md) elegida para el proyecto. El estilo táctico de esta sección se aplica al HUD, los menús y los controles. En A2 se validará la escena de Babylon.js frente al prototipo 2D. El editor de la fase D reutilizará la representación del mapa y mantendrá separadas la edición estratégica y la generación ambiental por semilla.

- **Estética**: **minimalista futurista** — “C2 táctico”: oscuro por defecto, precisión geométrica, acentos luminosos **contenidos** (p. ej. cian/teal primario; violeta/ámbar solo alertas). Evitar plantillas genéricas, gradientes chillones y ruido visual.
- **Accesibilidad**: contraste suficiente; foco visible; estados no solo por color; **`prefers-reduced-motion`** para animaciones.
- **Layout**: **desktop-first**; HUD con panel de mejoras, recursos, tiempo, indicación de carriles cuando aplique.
- **Implementación**: al diseñar pantallas React, usar la skill **frontend-design** (instalación global del usuario) acotada a esta dirección; componentes copiables tipo **shadcn/ui** cuando encajen.
- **Animación**: transiciones cortas (150–250 ms); Framer Motion u otra librería solo si el bundle lo justifica.

---

## Arquitectura lógica

```mermaid
flowchart LR
  subgraph client [Browser]
    NextUI[Next_App_Router_UI]
    Scene[Babylon.js]
  end
  subgraph server [Node]
    API[Route_Handlers]
    WSGateway[WS_Gateway]
    GameCore[Game_Core]
  end
  DB[(MariaDB)]
  NextUI --> API
  NextUI --> WSGateway
  WSGateway --> Scene
  API --> DB
  WSGateway --> GameCore
  GameCore --> DB
```

- **Game_Core**: TypeScript puro (tick, simulación, IA, aplicación de acciones validadas). Sin imports de `next/*` ni de `ws`.
- **WS_Gateway**: autentica la conexión (token o cookie según Auth.js), asocia socket a `userId` / `matchId`, reenvía mensajes al motor y emite **estado o deltas** al cliente.
- **API**: registro/login, crear partida, datos de perfil; healthcheck HTTP en Fase A.

---

## Contrato tiempo real (WebSocket)

Aplicar criterios de la skill **websocket-engineer**.

### Principios

- Cada mensaje incluye **`v`** (versión de protocolo) y tipo discriminado.
- **Heartbeat / ping-pong** para detectar conexiones muertas.
- **Idempotencia** donde corresponda: `actionId` o `clientSeq` en acciones del jugador para ignorar duplicados.
- **Rate limiting** por socket y por usuario en acciones que afecten el estado.
- Tras reconexión: el cliente envía `resume` con `lastSeenTick` o `lastSnapshotVersion`; el servidor responde con snapshot o delta.

### Ejemplo de familia de mensajes (conceptual)

```typescript
// Cliente → servidor (intenciones)
type ClientMessage =
  | { v: 1; type: 'player:upgrade-building'; matchId: string; buildingId: string; clientSeq: number }
  | { v: 1; type: 'session:resume'; matchId: string; lastSeenTick: number };

// Servidor → cliente (autoridad)
type ServerMessage =
  | { v: 1; type: 'game:state'; tick: number; payload: GameStateDTO }
  | { v: 1; type: 'game:match-end'; winner: 'player' | 'ia' | 'draw'; reason: string }
  | { v: 1; type: 'error'; code: string; message: string };
```

`GameStateDTO` debe ser serializable JSON; el servidor es la fuente de verdad.

---

## Motor de juego (Game Core)

- **Módulos** (evolucionar por fases): economía (oro pasivo + bajas); generación de unidades; combate automático; IA de unidades (carriles, targeting, retirada simple); edificios y mejoras; en fases posteriores: buffs de mapa, héroes, veteranía.
- **Tick**: fijo o acumulación por delta, documentado; persistir **snapshots** en BD con `tick` o `version` monotónica.
- **IA oponente (PvE)**: corre en servidor como parte del motor o servicio colocalizado; no confiar en el cliente.
- **Panel admin (Fase D)** podrá ajustar parámetros persistidos; en Fase A los valores pueden ser constantes o env vars.

Skills: **game-engine** (diseño del loop y separación), **pixi-js** (mantenimiento del prototipo 2D).

---

## Modelo de datos (Prisma)

### Fase A (mínimo)

- **User**, **Account**, **Session**, **VerificationToken** (según adaptador Auth.js).
- **Match**: id, modo, estado (`lobby` | `active` | `ended`), timestamps, `winnerId` opcional.
- **MatchParticipant**: relación usuario–partida, bando, metadata mínima.
- **GameStateSnapshot**: `matchId`, `tick` (o `version`), `payload` (JSON), `createdAt` — para reconexión y recuperación.

### Extensiones posteriores

- Entidades de contenido: **Nation**, definiciones de **Unit**, **Building**, **Hero**, **Buff**, tablas de configuración admin, **GameEvent** (append-only) para replay/analytics, ELO, etc.

Usar **prisma-orm-setup** para configurar Prisma y **prisma-cli** para las migraciones si se usa Prisma 7.

---

## Seguridad y anti-cheat (básico)

- Toda acción que cambie oro, edificios o combate: **validada en servidor**; nunca aplicar solo en cliente.
- **Rate limiting** en login y en mensajes WS críticos.
- Sanitizar y validar entradas con **Zod**.
- Sesiones seguras (cookies `httpOnly`, `secure` en prod, `sameSite` acorde al despliegue).
- Preparar en diseño (Fase D+) logs de decisiones de IA y auditoría admin.

---

## Observabilidad

- **Fase A**: logging estructurado (JSON o niveles), **GET /api/health** (app + chequeo opcional a BD).
- **Fase D**: dashboard de salud en tiempo real (API, WS, workers, cron, DB, latencia, errores, RPS) según especificación de producto.

---

## Ops (Docker / VPS)

- **Dockerfile** multi-stage para la app Node/Next.
- **docker-compose** en desarrollo: servicio app + **MariaDB**; variables en `.env.example`.
- Mismo repositorio puede arrancar un **segundo proceso** (mismo build, distinto `CMD`) para el gateway WS si se separa del proceso HTTP de Next en producción.

Skill: **multi-stage-dockerfile**.

---

## Rendimiento (frontend)

Sustituir metas vagas (“React Doctor 100%”) por prácticas concretas alineadas a **vercel-react-best-practices** y **nextjs-app-router-patterns**:

- Evitar **waterfalls** de datos: paralelizar fetches independientes; no `await` innecesario en cadena.
- Reducir **bundle**: cargar Babylon.js y los GLB al entrar en la partida o el editor. Mantener la simulación autoritativa en el servidor.
- **Server Components** por defecto; `"use client"` solo en HUD interactivo, canvas y formularios que lo requieran.
- **Re-renders**: componentes pequeños para datos que cambian a 60 fps vía WS; considerar throttling de estado derivado del juego en React.
- Listas largas: virtualización si aparecen en admin (Fase D).

Tras cambios grandes en React, revisar con la skill **react-doctor** si está disponible en el entorno.

---

## Multijugador humano (futuro)

En **Fase C**, usar **game-engine** para el estado de la partida y **websocket-engineer** para las salas y la sincronización. Consultar los [ejemplos multijugador de Rivet](https://github.com/rivet-dev/rivet/tree/main/examples/multiplayer-game-patterns) como referencia sin adoptar un proveedor salvo decisión explícita del proyecto.

Condición de victoria típica en modos multijugador: **último jugador con centro urbano** u objetivos de modo; en **PvE (Fase A)** priorizar victoria por **destrucción del centro enemigo** (o equivalente claramente definido).

---

## Assets generados

- Skill **imagegen**: arte promocional, conceptos o texturas de apoyo **alineados** a la UI minimal-futurista.
- Seguir el [flujo híbrido D](docs/art/direccion.md) para las miniaturas. Refinar en Blender, exportar a GLB y generar variantes en TypeScript. Validar siluetas y permisos antes de integrar cada lote.

---

## Testing y definición de “listo” por fase

| Fase | Criterios mínimos |
|------|-------------------|
| **A** | Flujo: registro/login → iniciar partida vs IA → WS conecta → estado persiste → acción de mejora/edificio reflejada → victoria/derrota; Compose local documentado; tests Vitest en funciones puras del motor donde existan |
| **B** | Carriles y balance acordados con pruebas manuales checklist; sin regresiones de reconexión |
| **C** | Dos clientes o tests E2E que cubran partida PvP corta |
| **D** | Admin y dashboard acotados con roles y auditoría básica |

---

## Mapa de skills

| Frente de trabajo | Skill (ruta típica) |
|-------------------|---------------------|
| React / Next rendimiento, datos, bundles | `.agents/skills/vercel-react-best-practices` |
| App Router, layouts, Server/Client | `.agents/skills/nextjs-app-router-patterns` |
| Esquema Prisma, MariaDB, setup | `.agents/skills/prisma-orm-setup` |
| CLI migrate, generate, studio | `.agents/skills/prisma-cli` |
| Dockerfile / imagen producción | `.agents/skills/multi-stage-dockerfile` |
| Game loop, sim vs render | `.agents/skills/game-engine` |
| WebSocket, protocolo, reconexión | `.agents/skills/websocket-engineer` |
| PixiJS y ciclo de vida del prototipo 2D | `.agents/skills/pixi-js` |
| PvP / salas (Fase C+) | `.agents/skills/game-engine` y `.agents/skills/websocket-engineer` |
| Imágenes / concept art | `.agents/skills/imagegen` |
| UI de calidad (global usuario) | `frontend-design` |
| Exploración amplia o frentes paralelos | Subagentes + agente principal (ver [Cómo usar este documento](#cómo-usar-este-documento)) |

El índice versionado del proyecto está en `skills-lock.json`.

---

## Gameplay de referencia (core loop)

- El jugador gestiona **edificios**, **mejoras**, **economía**; en fases avanzadas **héroes** y **focus** de IA.
- Las unidades **spawn** desde edificios (p. ej. barracones), avanzan por **carriles**, atacan por reglas automáticas.
- **Naciones** (visión completa del juego): Humanos, Elfos, Orcos, Androides, Exiliados — implementar por fases según prioridad de producto.

---

## Entregables por fase (recordatorio)

- **Fase A**: proyecto Next funcional, Prisma + MariaDB, Auth credenciales, WS + motor mínimo, escena mínima de Babylon.js, Docker Compose, `prompt.md` como contrato de alcance.
- **Fase D**: admin, dashboard salud, extras listados en la tabla de fases.

---

## Extras de producto (backlog)

- Replay de partidas, modo espectador, ranking ELO, logs de decisiones de IA, feature flags para balance — priorizar según Fase D y negocio.
