# ART-01 · Comparación de cámaras

[Roadmap](../../plan/design-roadmap-1.md) · [Dirección visual](direccion.md)

## Registro de avance · 16 de diciembre de 2026

1. Completado. Se instaló @babylonjs/core 9.40.0 con pnpm y se actualizó el [lockfile](../../pnpm-lock.yaml). El prototipo Vite y los cambios previos de ENG-04 siguen en el árbol de trabajo.
2. Implementado en [diorama.ts](../../src/game/art/diorama.ts). Semilla 2, compra en Norte al inicio y segundo 25 fijo. Piezas provisionales propias en TypeScript. La revisión visual se recoge en el punto 4.
3. Implementado. Abrir [la comparación local](http://localhost:5173/?camaras) tras ejecutar pnpm dev. Cambiar cámara, activar gris y elegir un edificio en el panel. Las compras están deshabilitadas.
4. Completado. Ocho capturas de Chrome 159 en Windows, con SwiftShader habilitado. Se corrigió el recorte de las esquinas al calcular el ancho ortográfico a partir de la altura y la relación de aspecto.
5. Cerrado el 27 de diciembre de 2026. Se revisaron las capturas y la verificación previa del duelo 2D, y se actualizó el roadmap.

La [guía de producción](guia.md) fija la cámara para ART-03. Los archivos BLEND, GLB y las animaciones se validarán en ART-12.

## Evidencia

| Ventana | Cenital | Isométrica |
| --- | --- | --- |
| 1366×768 | [Color](art01/cenital-1366.png) · [Gris](art01/cenital-1366-gris.png) | [Color](art01/iso-1366.png) · [Gris](art01/iso-1366-gris.png) |
| 1920×1080 | [Color](art01/cenital-1920.png) · [Gris](art01/cenital-1920-gris.png) | [Color](art01/iso-1920.png) · [Gris](art01/iso-1920-gris.png) |

El tablero ocupa 948×512 y 1368×739 píxeles CSS respectivamente. Ambas [cámaras](../../src/game/art/study.ts) comparten escena, luz, marcador, recursos y panel del duelo. Al cambiar de vista se conserva la selección. El marco blanco señala Norte en las capturas. Los humanos han cruzado por Norte y los orcos por Sur. Ambos centros conservan 1475 de vida.

**Decisión para ART-02.** Usar la cenital ortográfica de 90° como vista táctica inicial. Mantiene las rutas horizontales y permite leer las peanas cuadradas y romboidales en gris. En la ventana pequeña, cada casilla ocupa unos 33 píxeles horizontales (0,86 unidades de escena). Desde arriba se pierde altura y cuesta ver las placas laterales del nivel 2. Probar una marca superior en el modelo definitivo.

La isométrica ortográfica de 45° de giro y 35,3° de elevación muestra el grosor de la losa y las fachadas. En la ventana pequeña cada casilla avanza unos 18 píxeles horizontales. El centro orco se superpone parcialmente al barracón frontal y el marco de selección pierde visibilidad. Reservar esta vista para inspeccionar las piezas durante la producción.

## Alcance y comprobaciones

Geometrías y materiales provisionales originales creados en código para Battlefront con asistencia de Codex. Sin modelos ni texturas de terceros en el diorama. La [procedencia de las ilustraciones de la interfaz](../design/GDD.md) se mantiene. No hay exportaciones de Blender en esta prueba.

Playwright verificó las cámaras, la selección desde el panel y el regreso al lobby. Tras actualizar la caché de dependencias de Vite, la repetición terminó sin errores de consola ni respuestas HTTP fallidas. En el duelo PixiJS se comprobaron el inicio, las oleadas, la mejora del centro, el ingreso de 2 oro/s, la consulta rival de solo lectura, la pausa y la rendición. Hubo un único canvas al reiniciar y ninguno al volver al lobby.

Esta escena se dibuja al cambiar la vista, el tamaño o la selección. La medición de carga, memoria y tiempos por fotograma frente a PixiJS queda para la escena en movimiento de ART-03. Vite advierte que el módulo de comparación supera 600 kB minificado. Se carga bajo demanda en la [vista de prueba](../../src/components/CameraStudy.tsx).
