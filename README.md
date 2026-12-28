# Battlefront

RTS de navegador para PC. Elige **Humanos** u **Orcos** y defiende tu centro urbano en un duelo local contra la IA. La infantería avanza y combate sola en tres carriles. Tú administras el oro, mejoras edificios y decides dónde enviar a tu héroe.

## Jugar con cuenta · Next.js

La primera entrega de A3 permite registrarse, iniciar sesión y abrir el duelo 3D. La cuenta se guarda en MariaDB. La simulación sigue en el navegador y se pierde al recargar. El servidor de partidas y la recuperación se implementarán en NET-02 y NET-03.

Con Docker Compose, Node.js 24 y pnpm 12.31.0, ejecuta desde la raíz

```sh
pnpm env:local
docker compose up --build
```

Abre [Battlefront](http://localhost:3000/) y elige **Crear cuenta**. Para revisar la conexión, abre [la comprobación de salud](http://localhost:3000/api/health). Usa `docker compose down` para detener los servicios conservando el volumen. Consulta [la guía de NET-01](docs/design/net-01.md) para desarrollar con Next.js en el equipo.

## Jugar en local · Prototipo Vite

Se requiere Node.js 24 o superior y pnpm 12.31.0. Desde la raíz del proyecto ejecuta

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre [Battlefront en Vite](http://localhost:5173/) o la URL que indique la terminal. Usa un navegador con WebGL. No necesitas cuenta ni base de datos. Recargar la página descarta la partida.

## Tu primera batalla

1. Escribe tu nombre o pulsa las flechas cruzadas para usar el de un héroe al azar. Después, elige nación y pulsa **Iniciar batalla**. Tu base está a la izquierda, en turquesa. La IA aparece a la derecha, en naranja.
2. Empiezas con **100 de oro**. Mejorar el centro duplica tu ingreso. Otra apertura posible es mejorar dos barracones para reforzar dos carriles a la vez.
3. Selecciona un edificio en el mapa o en el panel. Las mejoras militares afectan a las próximas oleadas. Puedes inspeccionar los edificios rivales. El [panel táctico](docs/art/hud.md) compara el efecto actual y el siguiente, y muestra el saldo que quedaría al comprar.
4. Cada 10 segundos sale un soldado por barracón. Si alguna tropa tuya sobrevive al otro lado de la línea central cuando llega el pulso de 5 segundos, el centro rival pierde 25 de vida. El daño por presión se aplica una vez por bando. Las tropas que llegan al extremo también atacan directamente.
5. Desde un barracón puedes invocar a **Bastian** o **Draka** por 75 de oro. Se une a la próxima oleada de ese carril con 250 de vida y 20 de daño adicional. Solo puedes tener un héroe en espera o en combate. Ambas naciones comparten estadísticas en esta versión.

| Edificio | Nivel 1 | Nivel 2 | Nivel 3 | Coste de las mejoras |
| --- | --- | --- | --- | --- |
| Centro urbano | 1 oro/s | 2 oro/s | 4 oro/s | 100 y 200 |
| Cada barracón | 25 de daño | 40 de daño | 55 de daño | 50 y 100 |

Cada centro tiene 1500 de vida. **Destruye el centro rival** o conserva más vida al cumplirse 10 minutos. Hay empate si ambos caen a la vez o terminan con la misma vida. Puedes pausar, jugar a 1×, 2× o 4× y confirmar o cancelar la rendición. Al terminar, elige **Otra partida** o **Volver al lobby**.

## Verificar y publicar

| Comando | Resultado |
| --- | --- |
| `node --test tests/duelo.mjs` | Pruebas del motor con el ejecutor de Node |
| `pnpm test` | Pruebas de simulación, reloj y modelos GLB con Vitest |
| `pnpm lint` | Revisión con Biome |
| `pnpm exec tsc --noEmit` | Comprobación de tipos |
| `pnpm build` | Comprobación de tipos y compilación en `dist/` |
| `pnpm preview` | Vista previa de la compilación |

Sirve el contenido de `dist/` con un servidor HTTP estático. Si el proyecto está en `htdocs/mangomorado/Battlefront` y Apache está activo, abre [la compilación en XAMPP](http://localhost/mangomorado/Battlefront/dist/). Vuelve a compilar después de cada cambio para actualizar esa copia.

## Dirección visual

El tablero predeterminado usa **PixiJS 8 en 2D**. Marca **Usar tablero 3D experimental** en el lobby para jugar con miniaturas en Babylon.js. Para comparar ambos motores, abre [el duelo con semilla fija](http://localhost:5173/?semilla=2) y repite las mismas compras. Consulta las [capturas y pruebas de ART-03](docs/art/piloto.md).

La [guía de arte](docs/art/direccion.md) describe el flujo híbrido para los modelos. La IA ayuda con conceptos y mallas iniciales, Blender permite refinarlos y animarlos, y TypeScript genera variantes a partir de los GLB. El [editor de mapas previsto](docs/design/GDD.md) combinará diseño estratégico manual y decoración procedural por semilla.

## Código y diseño

- [Simulación](src/game/core/duel.ts) en TypeScript con pasos de 50 ms, rondas por segundo, IA, compras y combate simultáneo.
- [GameManager](src/game/managers/GameManager.ts) inicializa PixiJS 8, interpola las tropas y comparte el [reloj](src/game/managers/clock.ts) con [BabylonCanvas](src/components/BabylonCanvas.tsx). [PixiGameCanvas](src/components/PixiGameCanvas.tsx) gestiona el montaje y la limpieza.
- [App](src/App.tsx) carga la partida bajo demanda. [GameScreen](src/components/GameScreen.tsx) y [GameHUD](src/components/GameHUD.tsx) presentan el estado y las acciones con React 19.
- [Concepto](docs/Battelfront%20-%20concept.pdf), [universo](docs/Battlefront.pdf), [reglas y adaptaciones](docs/design/GDD.md), [balance inicial](docs/design/balance.md) y [roadmap](plan/design-roadmap-1.md).

El prototipo Vite prueba tres rutas entre dos bases. Quedan para etapas posteriores el mapa clásico de cuatro jugadores, torretas independientes, campamentos, veteranos, las demás naciones y las partidas gestionadas por el servidor. Consulta el [alcance de producto](prompt.md).

## Licencia

Proyecto educativo — uso libre para aprendizaje y desarrollo. La [ficha de diseño](docs/design/GDD.md) recoge la procedencia del arte del prototipo.
