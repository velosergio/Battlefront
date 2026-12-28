# ART-03 · Duelo jugable con miniaturas

27 de diciembre de 2026 · [Roadmap](../../plan/design-roadmap-1.md) · [Guía de arte](guia.md)

## Repetir la partida

1. Ejecutar `pnpm dev` y abrir [el lobby con semilla 2](http://localhost:5173/?semilla=2). Se admiten 0, 1 y 2. Sin una semilla válida, el juego elige una al azar.
2. Elegir Orcos, activar **Usar tablero 3D experimental** e iniciar batalla. Mejorar el centro antes del primer ingreso, elegir 4× y dejar que termine sin más compras.
3. Volver al lobby y repetir con Humanos y la casilla desactivada. Cambiar de nación permite comprobar que el cuadrado turquesa sigue identificando al jugador. Ambas naciones comparten estadísticas.

| Motor | Segunda oleada a 1366 × 768 | Tras redimensionar a 1920 × 1080 |
| --- | --- | --- |
| Babylon.js | [Orcos locales](art03/babylon-1366.png) | [Orcos locales](art03/babylon-1920.png) |
| PixiJS | [Humanos locales](art03/pixi-1366.png) | [Humanos locales](art03/pixi-1920.png) |

En Chrome 159.0.8154.113 con Playwright en Windows, ambos clientes mostraron 42 de oro e ingreso de 2/s al segundo 21. La IA destruyó el centro local a los 155 segundos con 100 de oro invertido por el jugador y 1500 PV restantes del rival. El [reloj compartido](../../src/game/managers/clock.ts) produjo el mismo estado completo que el núcleo a 30, 60 y 120 FPS en [Vitest](../../tests/duelo.test.mjs).

Se comprobó la inspección rival sin opción de compra, la selección propia, la pausa y la reanudación. Tras el resultado, **Otra partida** dejó un solo lienzo por cliente. Al rendirse y volver al lobby quedaron cero. También se alternaron ambas cámaras del estudio estático. Sin errores de consola ni respuestas HTTP de error.

## Medición exploratoria

Una ejecución simultánea por motor en Vite, Chrome sin interfaz con SwiftShader habilitado, a 1366 × 768. Carga desde la acción de inicio hasta detectar el lienzo visible en PixiJS o la primera escena lista en Babylon.js. Intervalos entre llamadas de animación del navegador hasta reanudar tras el segundo 21. Memoria aproximada del montón JavaScript en ese momento.

| Motor | Carga | Intervalos | Mediana | Percentil 95 | Memoria JS |
| --- | ---: | ---: | ---: | ---: | ---: |
| PixiJS | 976 ms | 337 | 16,7 ms | 16,8 ms | 25,4 MB |
| Babylon.js | 1199 ms | 361 | 16,7 ms | 16,8 ms | 38,2 MB |

La prueba de cámaras previa pudo calentar la caché. Los intervalos incluyen interacciones y miden la cadencia del navegador. Falta medir tiempo de GPU, memoria gráfica y equipos físicos antes de elegir el motor predeterminado. Vite avisa del tamaño del módulo 3D, de unos 1006 kB minificados. Ambos motores se cargan bajo demanda.

## Ajustes respecto al estudio

El [diorama](../../src/game/art/diorama.ts) conserva la cámara cenital y el terreno. En juego se reduce el lado de peana de infantería de 0,90 a 0,62 unidades y el avance visual por casilla de 0,86 a 0,72. Así se despejan las puertas y queda espacio para la barra y el héroe. Las tropas enfrentadas se separan visualmente en la misma casilla. El [núcleo](../../src/game/core/duel.ts) conserva las posiciones, ataques y presión originales.

Las torretas son decorativas. Las miniaturas y sus materiales son geometría provisional propia creada en TypeScript con asistencia de Codex, sin mallas externas. El desplazamiento se interpola entre posiciones. Los modelos GLB, la marcha articulada y la comprobación de niveles en gris corresponden a ART-12.
