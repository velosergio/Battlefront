# ART-04 · Panel táctico del duelo

27 de diciembre de 2026 · [Roadmap](../../plan/design-roadmap-1.md) · [Guía visual](guia.md)

El [panel](../../src/components/GameHUD.tsx) muestra el coste aunque falte oro. Al elegir un edificio propio se pueden comparar el valor actual y el siguiente, el momento de activación y el saldo previsto. Al alcanzar el máximo desaparece la previsión. Los edificios rivales tienen una vista de solo lectura.

| Estado en Chrome 159 | Evidencia |
| --- | --- |
| Barracón Norte seleccionado con teclado, 100 de oro y saldo previsto de 50 | [Antes de comprar](art04/hud-antes.png) |
| Nivel 2, gasto confirmado y coste del nivel 3 | [Después de comprar](art04/hud-compra.png) |
| Daño por presión en ambos centros | [Alerta a 1366 × 768](art04/hud-presion.png) |
| Panel y tablero en ventana grande | [Vista a 1920 × 1080](art04/hud-grande.png) |

## Verificación

- Con semilla 2 y Humanos en 3D, Tab y Enter permitieron comprar la mejora de Norte. El daño pasó de 25 a 40 PV. La confirmación ocupó la cabecera del panel durante 3,5 segundos. El contorno blanco siguió visible y el puntero dejó visible la miniatura.
- Con movimiento reducido, la transición de las barras de vida duró 0 segundos. La preferencia conserva el avance necesario para seguir el combate. El panel completo cupo en 1366 × 768. A 390 px de ancho se situó debajo del mapa sin desbordamiento horizontal.
- El diálogo de rendición abrió con foco en Cancelar. Tanto Escape como Cancelar devolvieron el foco a Rendirse.
- Con la apertura económica del [piloto](piloto.md), PixiJS y Babylon.js terminaron en 155 segundos con 0 y 1500 PV. Se verificaron oleadas, ingreso, consulta rival, pausa, reinicio con un lienzo y rendición en la segunda partida. Sin errores de consola ni respuestas HTTP de error en los duelos completos.
- Tras actualizar con `ncu -u` y pnpm 12.31.0, pasaron la instalación con lockfile congelado, Biome, TypeScript, 19 pruebas de Vitest, 4 del núcleo y la compilación. Vite sigue avisando del tamaño del módulo de modelos 3D bajo demanda.
