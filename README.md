# Battlefront — RTS (React + Vite 8)

**Battlefront** es un RTS en navegador en el que gestionas edificios y mejoras; las unidades se mueven y combaten de forma automática. Este repositorio usa **React 19**, **Vite 8** y **PixiJS 7** para el canvas del campo de batalla.

## Requisitos

- Node.js 20+ (recomendado)
- npm

## Instalación y desarrollo

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

### Producción

```bash
npm run build
npm run preview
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
| Juego 2D | PixiJS 7 (`PIXI.Application` + ticker) |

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
