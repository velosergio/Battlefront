# Inventario de miniaturas · ART-12

Lote humano v1 · 27 de diciembre de 2026 · [Guía](guia.md) · [Roadmap](../../plan/design-roadmap-1.md)

| Recurso | Fuente de Blender | Exportación para el juego | Uso |
| --- | --- | --- | --- |
| Barracón humano | [barracon.blend](fuentes/barracon.blend) | [barracon.glb](../../public/art/humanos/barracon.glb) · 81 988 bytes | Nivel 1 con cubierta lisa, nivel 2 con placas de marfil y nivel 3 con travesaño y rombo de latón. |
| Infantería humana | [infanteria.blend](fuentes/infanteria.blend) | [infanteria.glb](../../public/art/humanos/infanteria.glb) · 68 208 bytes | Ciclo de marcha de un segundo, con cuerpo, dos hombros, dos caderas y dos rodillas. |

**Procedencia y permisos.** Modelos, materiales y movimiento originales para Battlefront, generados con asistencia de Codex a partir de la guía del proyecto. Sin mallas, texturas ni animaciones externas. Uso previsto en el juego y sus fuentes. No se ha otorgado una licencia pública independiente de redistribución. Las capturas incluyen la interfaz del [prototipo](../design/GDD.md).

**Reproducción.** El [generador](fuentes/generar.py) se ejecutó con Python 3.13 y el módulo bpy 5.3.1. Con ese entorno, ejecutar `python docs/art/fuentes/generar.py` desde la raíz en un proceso independiente. Regenera ambos BLEND y GLB y sobrescribe las ediciones manuales de esos cuatro archivos. El cliente solo necesita los GLB. La exportación toma los colores del sombreador Principled BSDF. Las [pruebas](../../tests/modelos.test.mjs) comprueban la paleta, los módulos y las articulaciones.

**Decisiones del piloto.** Se usaron piezas rígidas con pivotes jerárquicos para conservar los biseles de la armadura. El ensayo de deformación con pesos queda para modelos flexibles. El [cargador](../../src/game/art/models.ts) aplica el material de bando al clonar cada modelo. El [diorama](../../src/game/art/diorama.ts) conserva las peanas, las barras y el desplazamiento. La fase de marcha sigue la interpolación del duelo y se fija en reposo al detenerse o solicitar movimiento reducido. Los héroes y los orcos mantienen la geometría provisional.

## Revisión en Chrome 159 sobre Windows

Tras `pnpm dev`, abrir [la muestra](http://localhost:5173/?camaras&modelos) y seleccionar el centro para ver los barracones sin marco. La muestra fija los niveles 1, 2 y 3 de Norte a Sur para comparar cubiertas. El duelo jugable usa los niveles reales. El [estudio original](http://localhost:5173/?camaras) conserva sus piezas provisionales.

| Ventana | Color | Escala de grises |
| --- | --- | --- |
| 1366 × 768 | [Cenital](art12/niveles-1366.png) | [Cenital](art12/niveles-1366-gris.png) |
| 1920 × 1080 | [Cenital](art12/niveles-1920.png) | [Cenital](art12/niveles-1920-gris.png) |

En la vista pequeña se distinguen las dos placas claras y el rombo central incluso en gris. La [isométrica](art12/iso.png) permite revisar el volumen. En la [primera oleada](art12/marcha.png) se verificó en ejecución la variación de la rotación del hombro durante el avance.

Con semilla 2 y una mejora del centro, PixiJS y Babylon.js terminaron en 155 segundos de juego con 0 y 1500 PV. En ambos se comprobó ingreso, inspección rival de solo lectura, pausa, reinicio con un lienzo y rendición con regreso al lobby. La prueba completa terminó sin errores de consola ni respuestas HTTP de error. El módulo de carga 3D bajo demanda supera el aviso de 600 kB de Vite.
