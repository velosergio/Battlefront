# ART-02 · Guía de producción del duelo

27 de diciembre de 2026 · [Dirección visual](direccion.md) · [Estudio de cámaras](camaras.md) · [Roadmap](../../plan/design-roadmap-1.md)

## Qué debe leerse desde arriba

La cámara de juego es **cenital ortográfica a 90°**. Norte queda arriba y la base propia a la izquierda. La isométrica queda para inspeccionar volúmenes. En la ventana pequeña reduce el avance horizontal por casilla de 33 a 18 px y el centro orco tapa parte del barracón de Frente.

![Vista de control en gris. Norte seleccionado, humanos al otro lado de la línea en Norte y orcos en Sur.](art01/cenital-1366-gris.png)

En [Babylon.js](../../src/game/art/study.ts), mirar desde (0, 30, 0) al origen con +Z hacia arriba en pantalla. Para un lienzo de proporción r = ancho/alto, usar ancho ortográfico máximo entre 25 y 12 × r, y alto igual al ancho ortográfico dividido por r. Calcular r sobre el tablero, descontando el HUD. Al redimensionar deben seguir visibles las cuatro esquinas.

## Piezas y escala

El [diorama](../../src/game/art/diorama.ts) fija las dimensiones de referencia. El tablero mide 24 × 11 unidades. Los ejes de Norte, Frente y Sur pasan por Z = 3,4, 0 y −3,4. Una casilla de avance equivale a 0,86 unidades. En el lienzo de 948 × 512, una unidad ocupa unos 38 px.

| Pieza | Medida de referencia en escena | Lectura cenital |
| --- | --- | --- |
| Infantería | Peana de lado 0,90 y cabeza de 0,41 de ancho | Borde oscuro continuo alrededor del color de bando. Casco recto humano y hombreras con puntas orcas. |
| Héroe | Probar lado 1,10 y altura 1,35 | Doble borde y distintivo superior visible entre soldados. |
| Barracón | Base de lado 1,20 y cubierta de 1,18 × 1,24 | Puerta hacia el carril. Dos vigas humanas o tres púas orcas. |
| Centro urbano | Base de lado 1,54 y altura 3,32 con bandera | Dos torres laterales. Conservar el hueco visual hasta el barracón de Frente. |
| Torreta piloto | Probar base circular de diámetro 1,10 | Cañón que sobresale del anillo. Solo decorativa en ART-03. |

**Niveles del barracón.** Las placas laterales del estudio apenas se ven desde arriba. Para ART-12, dejar libre el borde de entrada de la cubierta en nivel 1. En nivel 2 extender ambas placas sobre ese borde con dos pestañas de marfil de 0,12 × 0,24 cada una. En nivel 3 unirlas con un travesaño elevado. Comprobar los tres estados sin selección y con las cifras ocultas. Mantener la misma huella y el mismo pivote.

## Bando, nación y estado

| Función | Color | Señal adicional |
| --- | --- | --- |
| Jugador local | Turquesa `#60E5CC` | Peana cuadrada alineada con el carril |
| Rival | Coral `#FFA778` | Peana girada 45° en rombo |
| Selección | Blanco `#FFFFFF` | Marco exterior de 2 × 2 y grosor 0,09 en el barracón. Ampliar para rodear las torres del centro. |
| Límite de presión | Marfil `#FFE2AF` | Única línea discontinua del terreno |
| Terreno | Verde `#385757` y losas `#707D7D` / `#778584` | Reservar rocas y árboles para los márgenes |

Asignar peana y acento por propietario. La nación determina la geometría y el material de los muros, azul `#476B91` humano o arcilla `#914F3F` orca. El estudio fija Humanos a la izquierda. En ART-03 invertir las naciones y comprobar que la peana cuadrada permanece a la izquierda. Mantener la vida en una barra con fondo oscuro y longitud proporcional. Un impacto breve debe dejar visibles el borde y la barra.

## Luz y materiales

Repetir la luz hemisférica hacia +Y de intensidad 0,54 y la direccional (0,5, −1, 0,65) de intensidad 0,56. Acabado mate, especular negro y emisión del 13 % del difuso en acentos y marfil. Probar sombras cortas bajo las peanas sin oscurecer sus esquinas. Comparar con la [referencia en color](art01/cenital-1366.png) antes de añadir texturas.

## Puesto de mando

Seguir los [estilos actuales](../../src/styles/global.css) para la integración. Fondo `#06111B`, texto `#EFF9FF`, acción `#70EFDA` y oro `#FFCF80`. Usar Segoe UI a 16 px para acciones y Consolas a 15 px para cifras, con oro a 19 px. Mantener coste, saldo y efecto de compra juntos en el panel lateral.

Usar los [emblemas de nación](../../src/components/Emblem.tsx) junto al nombre. Reservar el hexágono para oro. Para iconos nuevos, usar una caja de 24 × 24 px, trazo de 2 px y nombre accesible en español. Mostrar el foco de teclado en el control y la selección sobre el tablero. Con movimiento reducido, señalar la mejora por el cambio permanente de pieza y evitar sacudidas.

## Entrega de modelos para ART-12

1. Trabajar a escala de un metro por unidad de escena. Aplicar rotación y escala en Blender. Colocar el origen en el centro de la cara inferior de la peana y compartirlo entre los módulos de cada edificio.
2. Exportar un GLB por modelo, con +Y vertical y frente hacia +X al cargar en Babylon.js. Girar el conjunto rival 180° alrededor de Y. Comprobar apoyo en Y = 0 y dimensiones de la tabla tras importar.
3. Separar los nodos `base`, `placas` y `remate` del barracón y el material `bando`. Probar texturas de hasta 512 × 512 para soldados y 1024 × 1024 para edificios. Estos tamaños son presupuestos iniciales.
4. Registrar autoría, permisos de redistribución, herramientas, referencias, BLEND, GLB y versión en el inventario. Adjuntar vistas en color y gris a 1366 × 768 y 1920 × 1080. Las [ocho capturas de ART-01](camaras.md#evidencia) corresponden a geometría provisional creada en TypeScript.
