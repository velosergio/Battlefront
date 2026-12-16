# Dirección visual · Puesto de mando

[Boceto navegable](../design/ux/index.html) · [Reglas](../design/GDD.md)

La línea de avance es el elemento central. En lugar de cubrir el mapa con ventanas de estadísticas, mantener la ruta a la vista mientras el jugador compara el beneficio de una compra.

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

**Composición.** Vista superior ortográfica para el primer boceto. Lectura de izquierda a derecha. Reservar el lateral derecho para acciones y alinear las cifras en columnas. En pantallas estrechas, colocar la compra debajo del mapa. Mantener el HUD fuera del terreno. En A2 comparar con una cámara oblicua en la misma escena.

**Paleta.** Fondo #081319, superficie #10252D, texto #E4F3EF, aliados #60E5CC, rivales #FFA778 y anotaciones #A4BBC0. Las formas cuadradas y romboidales distinguen bandos incluso sin color. Reservar la línea punteada para el límite de presión.

**Tipografía.** Segoe UI para acciones y lectura, Consolas para telemetría y números. Títulos alineados a la izquierda. Foco con contorno claro. El boceto es estático entre interacciones.

**Exploración por nación.** Humanos con módulos rectos y placas superpuestas. Orcos con volúmenes asimétricos y muescas grandes. Elfos con arcos y espacios abiertos. Androides con anillos concéntricos. Exiliados con piezas de distinta procedencia unidas por bandas. Mantener la marca del jugador separada de la silueta de la nación para permitir enfrentamientos entre iguales.

**Próxima prueba de arte.** Comparar las dos cámaras en 1366×768 y 1920×1080, también en gris. Identificar bando, edificio seleccionado y unidad que ha cruzado antes de añadir texturas. El diagrama del boceto es una referencia de interfaz. La producción de sprites, atlas y animación corresponde a A2 y B3.
