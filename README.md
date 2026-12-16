# Battlefront — RTS (React + Vite 8)

**Battlefront** es un RTS en navegador en el que gestionas edificios y mejoras. Las unidades se mueven y combaten de forma automática. El prototipo usa **React 19**, **Vite 8** y **PixiJS 8**.

El [roadmap de diseño, arte y desarrollo](plan/design-roadmap-1.md) detalla la transición del prototipo al primer duelo online contra IA definido en [el alcance de producto](prompt.md). La adaptación del arranque del tablero a PixiJS 8 está pendiente.

## Requisitos

- Node.js 24 LTS o superior
- pnpm 11.25.0

## Instalación y desarrollo

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

### Calidad de código

Usa `pnpm lint` para revisar el código con Biome, `pnpm lint:fix` para aplicar correcciones seguras y `pnpm format` para formatearlo.

### Producción

```bash
pnpm build
pnpm preview
```

La salida queda en `dist/`. Puedes servir esa carpeta con Apache/Nginx en Laragon o cualquier servidor estático.

## Cómo jugar

1. En el **lobby**, indica tu nombre y nación (Humanos u Orcos) y pulsa **Iniciar batalla**.
2. Haz clic en los **edificios** del canvas para ver el botón de mejora (cuesta oro).
3. El **oro** sube cada segundo según el nivel del centro urbano; el **tiempo** del duelo es de **10 minutos**; al llegar a 0 cuentas como derrota.
4. **Rendirse** termina la partida en derrota (con confirmación).
5. Objetivo: destruir el **centro urbano** enemigo.

## Stack

| Área | Tecnología |
|------|------------|
| UI (lobby, HUD, diálogos) | React 19, Bootstrap 5, SweetAlert2 |
| Bundler | Vite 8 (Rolldown en build) |
| Lenguaje | TypeScript |
| Juego 2D | PixiJS 8 (`PIXI.Application` + ticker) |

## Arquitectura y rendimiento

- **React** no participa en el bucle de 60 FPS del combate: el **ticker de Pixi** ejecuta `CombatManager` y el refresco de barras de vida.
- **Code splitting**: la pantalla de partida (`GameScreen`) se carga con `React.lazy` para aligerar el bundle inicial.
- **Barras de vida de edificios**: un solo `PIXI.Graphics` (`healthBarLayer`) se limpia y redibuja por frame, en lugar de crear y destruir muchos objetos (menos presión en el recolector de basura).
- **Oro en el HUD**: el `EconomyManager` notifica cambios por callback (~1 Hz), no por frame.

## Estructura del proyecto

```
Battlefront/
├── index.html              # Entrada Vite
├── package.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── LobbyScreen.tsx
│   │   ├── GameScreen.tsx
│   │   ├── GameHUD.tsx
│   │   └── PixiGameCanvas.tsx
│   ├── game/
│   │   ├── constants.ts
│   │   └── managers/
│   │       ├── GameManager.ts
│   │       ├── EconomyManager.ts
│   │       ├── BuildingManager.ts
│   │       ├── UnitManager.ts
│   │       ├── CombatManager.ts
│   │       └── UIManager.ts
│   └── styles/
│       └── global.css
├── prompt.md               # Especificación ampliada del juego
└── README.md
```

## Convenciones

- **Responsabilidad por manager**: economía, edificios, unidades, combate y decorados UI en canvas están separados.
- **Tamaño de archivos**: se mantiene cada archivo por debajo de **500 líneas** para facilitar mantenimiento.

## Roadmap (referencia)

Detalle de fases futuras (multijugador, más naciones, ELO, etc.) en [prompt.md](prompt.md).

## Licencia

Proyecto educativo — uso libre para aprendizaje y desarrollo.
