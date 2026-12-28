---
goal: Llevar Battlefront del prototipo al juego online con arte propio
version: 1
date_created: 2026-12-15
last_updated: 2026-12-27
status: In progress
tags: [design, art, gameplay, architecture]
---

# Battlefront · Roadmap de diseño, arte y desarrollo

![En curso](https://img.shields.io/badge/estado-en_curso-yellow)

**Fase 0 documentada y A1 completada.** [GDD](../docs/design/GDD.md) · [Balance](../docs/design/balance.md) · [Boceto navegable](../docs/design/ux/index.html) · [Dirección visual](../docs/art/direccion.md). A2 cuenta con [comparación de cámaras](../docs/art/camaras.md) y [guía de producción](../docs/art/guia.md). El [duelo piloto en Babylon.js](../docs/art/piloto.md) ya se puede jugar. El [primer lote humano](../docs/art/inventario.md) está integrado. El [HUD táctico](../docs/art/hud.md) completa las tareas de A2. Sigue NET-01, preparación de la aplicación online. Las hipótesis de balance requieren pruebas de partidas completas.

El primer hito jugable será **un duelo online contra IA que se pueda terminar, recuperar y volver a jugar**. El jugador debe poder explicar en qué gastó su oro y qué cambió en el campo de batalla. La primera prueba artística se hará a escala real durante ese duelo.

El prototipo local permite jugar contra la IA en tres carriles. Se verificó el arranque de PixiJS 8 en Chrome. Las tareas con guion siguen pendientes. Al cerrarlas, sustituir el guion de la última columna por fecha y enlace a la prueba, captura o cambio correspondiente.

## 1. Requisitos y alcance

- **REQ-01** El jugador decide inversiones y prioridades. Las unidades se desplazan y combaten por IA.
- **REQ-02** La fase A exige sesión, servidor autoritativo, WebSocket, persistencia y Docker Compose. Jugar en solitario significa enfrentarse a la IA con conexión.
- **REQ-03** El modo clásico tendrá cuatro bases, tres carriles por base y cinco campamentos. La victoria corresponde al último centro urbano en pie.
- **REQ-04** El tablero debe mostrar bando, clase, carril, daño y propiedad de objetivos a la escala de juego. Reservar los detalles narrativos para retratos y pantallas de selección.

## 2. Fases de implementación

| Etapa | Resultado | Requiere |
| --- | --- | --- |
| 0 | Reglas y experiencia definidas | Análisis del prototipo y PDF |
| A1 | Simulación y tablero estables | Reglas mínimas de 0 |
| A2 | Dirección artística y primera escena | Bocetos de 0, en paralelo con A1 |
| A3 | Duelo online completo | A1 y muestra integrada de A2 |
| B1 | Decisiones por carril | A3 |
| B2 | Mapa clásico y progresión contra IA | B1 |
| B3 | Producción de arte y animación | A2 y B1, en paralelo con B2 |
| C | Beta pública multijugador | B2 y B3 |
| D | Clasificatoria, operaciones y versión 1.x | C |

### 0 · Diseño de juego y experiencia

| ID | Trabajo | Cierre |
| --- | --- | --- |
| DIS-01 | Definir reglas, finales y rutas tras eliminación. Separar duelo de prueba y público. | 2026-12-15 · [GDD](../docs/design/GDD.md) |
| DIS-02 | Modelar los primeros 120 segundos de una apertura económica y otra militar. | 2026-12-15 · [Resultados](../docs/design/balance.md) y [ensayo](../docs/design/aperturas.mjs) |
| DIS-03 | Dibujar acceso, lobby, nación, partida, compra, reconexión y resultado. | 2026-12-15 · [Prototipo](../docs/design/ux/index.html) |

**Decisiones para el GDD.** Son hipótesis para probar antes de fijar el balance.

| Discrepancia | Prueba propuesta |
| --- | --- |
| Concepto de +1 oro/s y oleadas cada 10 s frente a +5 y 5 s actuales | Simular ambos perfiles con los mismos costes. Comparar tiempo hasta primera compra, llegada al centro y primera baja. |
| Intervención de 60 o 30 s | Probar 30 s primero y medir cuántas oleadas se benefician. |
| Focus como inversión o prioridad de ataque | Separar inversión por carril de la orden opcional de priorizar un objetivo. |
| Duración estimada frente a derrota automática a los 10 min | Tratar los 10 min como objetivo de duración y definir desempate simétrico si se conserva un límite. |
| Aceleración por tiempo | Probar por separado el aumento del oro y el refuerzo de bonificaciones cada cinco minutos. Medir remontadas. |

**Salida.** Cada regla del duelo tiene un valor o desenlace verificable. Un jugador puede recorrer los bocetos desde el lobby hasta el resultado e identificar el coste y el beneficio de su primera compra.

### A1 · Estabilización y motor

| ID | Trabajo | Cierre |
| --- | --- | --- |
| ENG-01 | Adaptar `GameManager.initialize` y `PixiGameCanvas` al inicio asíncrono de PixiJS 8. Cancelar montajes obsoletos y limpiar recursos al salir. | 2026-12-15 · Chrome 1366×768, un canvas al reiniciar y cero en el lobby. |
| ENG-02 | Extraer de los managers un núcleo TypeScript en `src/game/core/` con `step(state, commands)`, semilla reproducible y paso fijo inicial de 50 ms. Unificar reloj, oro, oleadas, movimiento y cadencia de ataques. | 2026-12-15 · [Núcleo](../src/game/core/duel.ts) y [pruebas a 30, 60 y 120 FPS](../tests/duelo.mjs). |
| ENG-03 | Validar propietario, saldo, nivel y estado de partida al procesar mejoras. Asignar identificadores de jugador, edificio y ruta independientes de `player` e `ia`. | 2026-12-15 · [Pruebas de propiedad y saldo](../tests/duelo.mjs). Identidad por bando y edificio. |
| ENG-04 | Dar al rival presupuesto y política de inversión propios. Resolver daño simultáneo, destrucción de centro y rendición una sola vez. Cubrir con Vitest. | 2026-12-16 · [Núcleo](../src/game/core/duel.ts) y [12 pruebas de Vitest](../tests/duelo.test.mjs), incluido empate por ataque y presión al segundo 600. |

**Salida.** Dos partidas consecutivas dejan un único canvas activo. Con igual semilla y órdenes, variar la frecuencia de renderizado conserva el mismo estado al mismo tick. Una compra rival rechazada conserva el oro.

### A2 · Dirección artística y primera escena

**15 de diciembre de 2026.** Se eligió el [tablero de miniaturas 3D](../docs/art/direccion.md). Se usará Babylon.js con WebGL 2 y WebGPU opcional. El flujo híbrido D combina IA para conceptos y mallas iniciales, Blender para refinamiento y exportación GLB, y TypeScript para variantes. Mantener operativo el duelo 2D en PixiJS hasta validar legibilidad, rendimiento y equivalencia de la simulación.

| ID | Trabajo | Cierre |
| --- | --- | --- |
| ART-01 | Comparar las vistas isométrica y cenital del mismo diorama de Humanos y Orcos con el HUD a tamaño real. | 2026-12-27 · [Comparación y ocho capturas](../docs/art/camaras.md#evidencia). |
| ART-02 | Registrar la opción elegida en `docs/art/guia.md` con paleta, iluminación, proporciones, perspectiva, tipografía, iconos, pivotes, tamaños de exportación y reglas de color por jugador. | 2026-12-27 · [Guía de producción del duelo](../docs/art/guia.md). |
| ART-03 | Producir en Babylon.js una escena piloto con terreno, un centro, un barracón, una torreta, infantería de ambos bandos, barras de vida, selección, impacto y mejora. Conectar la escena 3D al núcleo de ENG-02 y reproducir el duelo de tres carriles con la misma semilla y órdenes que en 2D. Usar la torreta solo como muestra visual. | 2026-12-27 · [Duelo completo, mediciones y capturas](../docs/art/piloto.md). |
| ART-12 | Validar el flujo híbrido con un barracón de tres niveles y una miniatura animada. Registrar los archivos fuente, permisos, GLB y capturas de la escena en el inventario. | 2026-12-27 · [Fuentes, GLB, capturas y verificación](../docs/art/inventario.md). |
| ART-04 | Prototipar HUD táctico oscuro, acentos cian y alertas contenidas. Mostrar oro, ingreso, tiempo y comparación de mejora. Añadir foco visible y movimiento reducido. | 2026-12-27 · [Capturas y pruebas de teclado](../docs/art/hud.md). |

**Salida.** Capturar la escena a 1366×768 y 1920×1080. En escala de grises se distinguen aliados, rivales, objetivos y edificio seleccionado. Comparar carga, tiempos de fotograma y memoria con el cliente 2D. Verificar que el estado final coincide y documentar los resultados de la prueba de Babylon.js antes de producir variantes.

### A3 · Primera entrega online contra IA

| ID | Trabajo | Cierre |
| --- | --- | --- |
| NET-01 | Migrar la interfaz a Next.js App Router y Tailwind. Montar la escena de Babylon.js en el cliente. Configurar Auth.js con credenciales, Prisma y MariaDB, migraciones, Compose y `GET /api/health`. | — |
| NET-02 | Crear partidas autenticadas. Ejecutar el núcleo en servidor. Validar con Zod la versión, sesión, pertenencia y contenido de cada intención recibida por WebSocket. | — |
| NET-03 | Guardar snapshots por partida y tick. Al reconectar, recuperar el estado válido más reciente y descartar órdenes duplicadas. Documentar el arranque local. | — |

**Salida.** Desde una instalación limpia, registrarse, iniciar sesión, jugar contra IA, comprar, recargar, recuperar el progreso y terminar por victoria o derrota. Verificar el resultado persistido y poder iniciar otra partida.

### B1 · Profundidad táctica y diseño del campo

| ID | Trabajo | Cierre |
| --- | --- | --- |
| JUE-01 | Implementar tres barracones, rutas izquierda, frontal y derecha, dos torretas con alcance y cadencia, y un centro por base. Indicar en el HUD qué ruta mejora cada compra. | — |
| JUE-02 | Definir infantería, arqueros, arcanos y asedio mediante datos. Diferenciar vida, alcance, cadencia, movimiento y prioridad. Comparar inversión lateral, central y económica. | — |
| JUE-03 | Construir un mapa de prueba con geometría simple. Validar recorridos, zonas de captura, obstáculos y oclusión antes de pintar el terreno definitivo. | — |

**Salida.** Mejorar un carril cambia sus próximas tropas sin alterar las de los otros dos. Una torreta solo actúa en su zona. La reconexión conserva objetivos y mejoras.

### B2 · Clásico, facciones y progresión

| ID | Trabajo | Cierre |
| --- | --- | --- |
| JUE-04 | Probar cuatro bases con tres rivales IA, rutas laterales entre vecinos y cruce central. Resolver eliminaciones y victoria del último centro superviviente. | — |
| JUE-05 | Sortear cinco de las quince bonificaciones con semilla. Implementar captura, disputa, pérdida, duración y escalado. Probar las cuatro esquinas y el centro. | — |
| JUE-06 | Incorporar ventajas de Humanos, Orcos, Elfos, Androides y Exiliados. Probar primero un héroe por nación y después completar los cuatro roles de cada una. | — |
| JUE-07 | Aplicar veteranía por bajas, ascenso tras tres niveles, reinicio del contador y conservación de experiencia de héroes al reaparecer. Probar prioridades de IA y dificultad. | — |

**Salida.** Reproducir una partida clásica desde su semilla y registro de órdenes. Registrar duración, victorias por posición y nación, control de campamentos y remontadas. Investigar ventajas sistemáticas antes de abrir PvP.

### B3 · Producción de arte, animación e integración

Producir por lotes. Para cada lote conservar boceto, fuente editable, exportación, licencia o procedencia y captura integrada. Usar `docs/art/inventario.md` para registrar identificador, estado, autor, ruta y revisión. Los recuentos son objetivos de cobertura y admiten reutilización de piezas.

| ID | Lote y entregables | Cierre |
| --- | --- | --- |
| ART-05 | **Entornos.** Modelar y pintar terreno modular, bordes, caminos, plaza central y campamentos en estados neutral, disputado y capturado. Mantener despejadas las rutas validadas en JUE-03. | — |
| MAP-01 | Distribuir decoración por bioma y semilla ambiental. Reservar áreas libres para rutas y edificios. Comprobar la [reproducción del mapa](../docs/design/GDD.md) y la independencia del combate. | — |
| ART-06 | **Arquitectura.** Diseñar centro, barracón y torreta para cada nación. Producir señales de nivel, daño, selección y destrucción. Reutilizar el barracón entre rutas con marcas diferenciadas. | — |
| ART-07 | **Ejércitos.** Crear una hoja de siluetas por nación con cuatro clases. Validar primero Humanos y Orcos. Completar las 20 combinaciones de clase y nación. | — |
| ART-08 | **Personajes.** Tras JUE-06, producir retratos y miniaturas 3D de los 20 héroes jugables. Identificar al héroe en una multitud. Reservar el Consejo Superior del Fénix para cuando se defina su función. | — |
| ART-09 | **Movimiento y efectos.** Animar reposo, marcha, acción, impacto y caída. Añadir efectos de captura, ascenso, aparición y mejora. Sincronizar eventos visuales con el estado del motor. | — |
| ART-10 | **Interfaz.** Crear cinco emblemas, quince iconos de bonificación, indicadores de clase y veteranos, controles de mejoras y pantallas de victoria y derrota. | — |
| ART-11 | **Integración.** Agrupar modelos, animaciones y materiales por familia. Registrar pivotes y escalas, reutilizar geometría, cargar por modo y liberar al salir. Comparar la escena más poblada con la referencia de A2. | — |

**Salida.** El inventario enlaza cada recurso activo con su fuente y exportación. Revisar una batalla de cuatro bandos a tamaño real, con movimiento reducido y en escala de grises. Sin recortes, saltos de pivote ni efectos que oculten el control de un campamento.

### C · Beta pública y multijugador

| ID | Trabajo | Cierre |
| --- | --- | --- |
| PVP-01 | Abrir salas para Duelo de dos y Clásico de cuatro. Reutilizar el protocolo de A3. Probar desconexión, reingreso, abandono y resultado compartido. | — |
| PVP-02 | Ensayar Rápida con cuatro participantes, oro ×4 y objetivo de cinco minutos. Ajustar la legibilidad de oleadas y alertas al ritmo mayor. | — |
| PVP-03 | Completar tutorial de la primera mejora, audio de eventos con controles de volumen, ilustración de portada y capturas de partidas reales para la beta. | — |

**Salida.** Dos clientes completan un duelo y cuatro completan una partida clásica con idéntico resultado final. Registrar incidencias de sincronización, balance y lectura visual.

### D · Operación y versión 1.x

| ID | Trabajo | Cierre |
| --- | --- | --- |
| OPS-01 | Incorporar administración con roles y auditoría, versiones de balance, métricas de API, sockets y BD, repeticiones y espectador. | — |
| MAP-02 | Incorporar al panel un editor propio en Babylon.js y React. Editar la capa estratégica, regenerar el ambiente, probar borradores y publicar versiones con auditoría. Verificar que la vista previa coincide con el mapa publicado. | — |
| OPS-02 | Activar clasificatoria para cuatro con ELO. Validar que cada resultado se contabiliza una vez. | — |
| OPS-03 | Prototipar el evento Extra grande de seis jugadores en mapa hexagonal. Validar rendimiento y lectura de seis bandos antes de producir terreno y piezas promocionales. | — |

**Salida.** Reproducir una partida con su versión de balance, auditar un cambio administrativo y completar una prueba de seis clientes antes de publicar el evento.

## 3. Alternativas

- **ALT-01** Conservar Vite para comprobar correcciones durante A1. La entrega A3 adopta Next.js por el alcance de producto.
- **ALT-02** Probar las siluetas y costes de una escena antes de encargar el catálogo completo. Un cambio de cámara afectaría a todas las animaciones.

## 4. Dependencias

- **DEP-01** A1 y A2 comparten coordenadas, escala y eventos. A3 consume el núcleo sin importar Babylon.js ni PixiJS en el servidor.
- **DEP-02** B3 puede avanzar con las clases de B1. Los retratos finales y los efectos de habilidades dependen del catálogo de B2.

## 5. Archivos de referencia y destino

| Ruta | Uso |
| --- | --- |
| [Componentes](../src/components/) y [managers](../src/game/managers/) | Prototipo que se debe contrastar con las reglas |
| [Reglas del duelo](../src/game/core/duel.ts) | Valores de partida para los ensayos de balance |
| `docs/design/` y `docs/art/` | Destinos propuestos para reglas, bocetos, guía e inventario |
| `src/game/core/` y `public/art/` | Destinos propuestos para simulación y recursos exportados |

## 6. Pruebas y seguimiento

- **TEST-01** Ejecutar `pnpm lint`, `pnpm test`, `node --test tests/duelo.mjs` y `pnpm build` para cambios de código. Incorporar pruebas de navegador con Playwright tras A3.
- **TEST-02** Comparar simulaciones a 30, 60 y 120 FPS con entradas idénticas. Guardar la semilla y el primer tick divergente.
- **TEST-03** Guardar capturas por resolución y lote junto con navegador, equipo, tiempos de fotograma y memoria. Probar dos partidas seguidas.
- **TEST-04** Interrumpir la conexión durante una compra y verificar un solo descuento, una sola mejora y el mismo resultado en todos los clientes.

## 7. Riesgos y supuestos

- **RISK-01** El control territorial y la veteranía pueden reforzar demasiado al líder. Medir ambas ventajas por separado.
- **RISK-02** El coste de comparar todas las unidades por pares crece rápidamente. Medir el tiempo por tick y evaluar agrupación por carril si se supera el paso fijo.
- **SUP-01** Los 50 ms, las resoluciones de prueba y el orden de producción son propuestas revisables. Las fases indican dependencias, sin estimaciones de calendario.

## 8. Fuentes

- [Concepto, págs. 2–7](../docs/Battelfront%20-%20concept.pdf). Mapa, base, bonificaciones, modos e hitos originales.
- [Diseño y universo, págs. 1–7](../docs/Battlefront.pdf). Estrategias, naciones, personajes y victoria.
- [Contrato de producto](../prompt.md). Alcance online, fases A–D, arquitectura y dirección visual.
- [Guía del repositorio](../AGENTS.md). Flujo de trabajo actual.
