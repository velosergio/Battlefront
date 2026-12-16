# Dirección visual · Tablero de miniaturas 3D

[Boceto navegable](../design/ux/index.html) · [Reglas](../design/GDD.md)

**Decisión del 15 de diciembre de 2026 · Opción D.** Battlefront se verá como un diorama de estrategia que cobra vida. Desde arriba se aprecia el tablero completo. Al acercar la cámara aparecen los biseles de las piezas, la pintura de las armaduras y las capas de roca del borde. Las cinco naciones conservan el universo de fantasía y ciencia ficción de los PDF.

## Referentes y aplicación

| Referente | Qué observar | Cómo se aplica al tablero |
| --- | --- | --- |
| Warcraft III | Siluetas y personalidad de las facciones | Reconocer un barracón humano por sus placas rectas y uno orco por su perfil dentado, incluso a contraluz. |
| Age of Empires IV | Organización de las bases y lectura del terreno | Hacer del centro urbano la pieza más alta y orientar cada barracón hacia la salida de su carril. |
| League of Legends | Separación visual entre rutas, vegetación y combate | Concentrar el detalle en los bordes y reservar los destellos más brillantes para impactos, mejoras y capturas. |
| Northgard | Economía de formas y escala de los poblados | Agrupar árboles y rocas en volúmenes simples que enmarquen las miniaturas y dejen libres sus recorridos. |

Estos referentes orientan decisiones de composición y legibilidad. Crear diseños, personajes, modelos y texturas propios. Registrar autoría, procedencia y permisos de cada recurso en el inventario.

## Motor y producción de miniaturas

**Decisión del 15 de diciembre de 2026.** Babylon.js será el motor 3D del juego y del editor. Ambos compartirán la carga de modelos, los materiales, la escala y la iluminación para que la vista previa reproduzca la partida. El objetivo base es WebGL 2. WebGPU será una mejora opcional. PixiJS 8 seguirá disponible en el prototipo 2D mientras se valida la primera escena.

### Flujo híbrido D

| Etapa | Trabajo | Resultado |
| --- | --- | --- |
| 1. Concepto con IA | Explorar siluetas y colores por nación. Elegir una vista frontal y otra lateral coherentes. Usar generación 3D como punto de partida cuando ayude. | Referencias aprobadas y, si procede, una malla inicial. |
| 2. Refinamiento en Blender | Corregir proporciones, topología y normales. Preparar UV, materiales, escala y pivote de la peana. Para tropas, ajustar esqueleto, pesos y animaciones. | Archivo fuente editable en formato BLEND. |
| 3. Exportación | Exportar a GLB y abrir el modelo en la escena de Babylon.js. Comprobar orientación, apoyo, tamaño relativo y reproducción de las animaciones. | Modelo validado con la cámara de juego. |
| 4. Variación por código | Combinar piezas, materiales y marcas de bando en TypeScript. Reutilizar geometría para elementos repetidos y distribuir el decorado por semilla. | Variantes reproducibles a partir de los modelos aprobados. |

**Ejemplo piloto.** Crear en Blender un barracón humano con una base, dos placas y un remate. Exportar las piezas con nombres estables. Babylon.js mostrará la base en el nivel 1, añadirá las placas en el 2 y el remate en el 3. La simulación seguirá determinando el nivel. El editor podrá previsualizar los tres estados.

**Inventario por recurso.** Vincular el concepto, la malla inicial, el archivo de Blender y el GLB con su versión. Anotar autoría, herramienta o proveedor de IA, referencias de entrada, licencias y permisos de uso y redistribución. Verificar también las texturas de terceros antes de publicar.

## Primera escena propuesta

- **Tablero.** Una losa de roca estratificada con tres caminos tallados entre las bases. Los desniveles del decorado quedan fuera de las rutas. El relieve no afecta al alcance ni al movimiento.
- **Miniaturas.** Proporciones compactas, cabezas y hombreras visibles desde arriba, materiales de acabado mate y aristas pintadas. Usar peanas cuadradas y romboidales para distinguir bandos. Dar a Bastian y Draka una silueta más alta y un borde de peana doble.
- **Construcción.** Al mejorar un barracón, añadir primero placas laterales y luego un remate superior. Los tres niveles deben distinguirse con la cámara alejada y sin leer cifras.
- **Luz y movimiento.** Usar sombras cortas de contacto para asentar las piezas. Probar una marcha con pasos marcados, un impacto breve y una caída que despeje la ruta. En movimiento reducido, mantener quieta la cámara y omitir las sacudidas.
- **Cámara.** Partir de una vista ortográfica elevada y oblicua. Comparar un encuadre isométrico con otro más cenital, ambos con las bases y los tres carriles visibles. Probar zoom limitado y retorno a la vista completa.

## Puesto de mando

El HUD conserva la estética táctica. El jugador debe poder comparar una mejora sin perder de vista la línea de avance.

```text
Acceso y lobby                   Partida
┌──────────────────────┐        ┌─────────────────────────────────┐
│ BATTLEFRONT   sesión │        │ tiempo    oro    ingreso    red │
│                      │        ├──────────────────────┬──────────┤
│ base ───┼─── base    │        │                      │ edificio │
│                      │        │  □ ───▶ ┊ ◀─── ◇     │ efecto   │
│ nación  [ iniciar ]  │        │       frente         │ coste    │
└──────────────────────┘        └──────────────────────┴──────────┘
```

**Composición.** El boceto 2D establece la lectura de izquierda a derecha. Reservar el lateral derecho para acciones y alinear las cifras en columnas. En pantallas estrechas, colocar la compra debajo del mapa. Mantener el HUD fuera del terreno.

**Paleta.** Fondo #081319, superficie #10252D, texto #E4F3EF, aliados #60E5CC, rivales #FFA778 y anotaciones #A4BBC0. Las formas cuadradas y romboidales distinguen bandos incluso sin color. Reservar la línea punteada para el límite de presión.

**Tipografía.** Segoe UI para acciones y lectura, Consolas para telemetría y números. Títulos alineados a la izquierda. Foco con contorno claro. El boceto es estático entre interacciones.

**Exploración por nación.** Humanos con módulos rectos y placas superpuestas. Orcos con volúmenes asimétricos y muescas grandes. Elfos con arcos y espacios abiertos. Androides con anillos concéntricos. Exiliados con piezas de distinta procedencia unidas por bandas. Mantener la marca del jugador separada de la silueta de la nación para permitir enfrentamientos entre iguales.

**Próxima prueba de arte.** Comparar las dos cámaras en 1366×768 y 1920×1080, también en gris. Identificar bando, edificio seleccionado y unidad que ha cruzado antes de añadir texturas. El diagrama del boceto es una referencia de interfaz. En A2 medir tiempos de carga, fotogramas y memoria con la misma oleada en ambas vistas. Reservar la producción en serie de modelos y animaciones para B3.
