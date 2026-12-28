# Battlefront · Diseño de juego 0.1

**Fase 0 · 15 de diciembre de 2026 · Especificación para prototipado.** Las reglas de A son la referencia propuesta para construir y probar el duelo. La variante local se describe a continuación. Las reglas de B en adelante orientan el diseño y admiten revisión.

[Balance y ensayos](balance.md) · [Prototipo de pantallas](ux/index.html) · [Dirección visual](../art/direccion.md) · [Roadmap](../../plan/design-roadmap-1.md)

## Acceso de A3 · NET-01

La [aplicación Next.js](net-01.md) exige correo y contraseña y abre Babylon.js en el cliente. La prueba de cámaras y el selector de motor se conservan en Vite. El nombre del comandante se elige para cada duelo y puede cambiar sin modificar la cuenta. Auth.js gestiona la sesión y MariaDB almacena usuarios. La autoridad del servidor y la recuperación de la partida corresponden a NET-02 y NET-03. La pausa y la aceleración se conservan durante esta transición.

## Duelo local jugable · 15 de diciembre de 2026

La [versión Vite](../../README.md) adapta el mapa de cuatro bases del PDF conceptual (págs. 2–3) a dos bases con tres rutas paralelas. Norte, Frente y Sur conectan a los mismos rivales. Hay un solo presupuesto por bando y un pulso de presión por bando, aunque crucen varios carriles. El centro responde con 20 de daño por ataque. Las torretas y los campamentos independientes quedan para el mapa clásico.

El [núcleo local](../../src/game/core/duel.ts) conserva los precios, ingresos y daño del ensayo. Las compras se aplican al pulsar y pueden encadenarse si hay saldo. Cada segundo se acredita el ingreso, invierte la IA, se resuelve el combate y después salen los refuerzos y se evalúa la presión. La semilla determina el carril inicial de la IA. El reloj admite pausa y aceleración. No hay persistencia, cuenta ni conexión de red.

Se adelanta la invocación de infantería heroica. Bastian y Draka cuestan 75, tienen 250 de vida y suman 20 al daño del carril. Se permite uno por bando, sin veteranía. El selector de nombre toma los veinte héroes de las cinco naciones de [Battlefront](../Battlefront.pdf) (págs. 4–7). El nombre no modifica la nación ni la unidad invocada.

**Arte.** [Duelo](../../src/styles/duelo.png) y [frente](../../src/styles/frente.png) son ilustraciones generadas con OpenAI ImageGen para este prototipo a partir del universo descrito en el proyecto. Emblemas y fichas dibujados en código. No se incorporaron gráficos de juegos de terceros. El uso de las ilustraciones se rige por los términos de generación aplicables y el de los personajes por los derechos del proyecto.

### IA y resolución del duelo local · 16 de diciembre de 2026

En los tres carriles, la IA adapta la apertura militar del ensayo de una ruta. Mejora el barracón que indica la semilla, ahorra para el centro y vuelve a invertir en ese barracón. Luego mejora los otros dos, completa el centro y termina los barracones restantes. Con todos los edificios al máximo, alterna el carril de invocación por oleada. Usa su propio oro y las mismas validaciones de compra que el jugador.

Cada tropa elige al enemigo en alcance con menor identificador de creación, incluso si cambia el orden de la lista. Los golpes de una misma ronda se acumulan antes de retirar bajas. Solo los supervivientes ejercen presión. El daño directo y la presión se descuentan juntos antes de resolver el final. Una rendición confirmada o un resultado ya resuelto bloquea nuevas compras y pasos. Véanse las [pruebas de resolución](../../tests/duelo.test.mjs).

## Presentación prevista · Diorama 3D

Babylon.js representará la batalla como un tablero de miniaturas animadas. La [comparación de cámaras](../art/camaras.md) mostró que el centro orco oculta parte del barracón en la vista oblicua propuesta inicialmente. Se adopta la [cenital ortográfica](../art/guia.md) para jugar y se reserva la isométrica para inspección. Puede acercarse para ver una mejora y recuperar la vista de los tres carriles. Las peanas identifican al bando y la silueta identifica a la nación. Se mantienen las órdenes sobre edificios y el avance automático. La cámara, las animaciones y el relieve visual quedan fuera de la simulación. La [guía de arte](../art/direccion.md) desarrolla la opción D y sus referentes.

## Mapas · Editor propio y decoración procedural

El editor del panel de administración usará la misma escena de Babylon.js que el juego. El diseñador podrá guardar un borrador, probarlo con la simulación y publicar una versión. El primer duelo usará un mapa preparado de antemano.

- **Capa estratégica manual.** El diseñador coloca bases, entradas, puntos de aparición y campamentos. Traza los carriles y define sus distancias y zonas de combate. La simulación consume estos datos independientemente de la vista 3D.
- **Capa ambiental procedural.** El diseñador elige bioma, densidad y semilla. El generador distribuye vegetación, rocas y detalles del suelo fuera de las rutas y de las zonas reservadas para seleccionar edificios. Regenerar la decoración conserva la geometría jugable.
- **Reproducción.** Guardar la versión del mapa, el bioma, los parámetros, la semilla ambiental y las versiones del generador y del catálogo de modelos. Usar una secuencia aleatoria independiente de las decisiones de la IA y del sorteo de bonificaciones.

**Prueba de aceptación.** Abrir la misma versión en el editor y en la partida y comparar las posiciones de la decoración. Después cambiar solo la semilla ambiental y repetir las mismas órdenes con la misma semilla de simulación. Deben coincidir las rutas, los tiempos de llegada, el daño y el resultado.

## La primera decisión

Año galáctico 25, hacia 3623. Cinco naciones compiten por los pocos mundos habitables. Desde un puesto de mando, el jugador observa las oleadas y decide dónde invertir. La primera pregunta es concreta. ¿Duplico mis ingresos o envío infantería más fuerte antes de que el rival cruce la mitad del mapa?

El jugador gestiona su base. La IA elige objetivos y mueve las tropas. Cada compra debe indicar cuándo surte efecto y qué unidad o edificio cambia. El frente debe mostrar qué se gana o pierde al esperar otra oleada.

## A · Duelo de prueba autenticado

1. Entrar con correo y contraseña, escoger Humanos u Orcos y crear una partida online contra la otra nación. En A las diferencias son visuales. El servidor asigna una partida y una semilla.
2. Cada bando recibe 100 de oro, un centro y un barracón de nivel 1 en los extremos de una ruta frontal. Las torretas de la muestra artística se reservan para B. No se pueden comprar mejoras en objetos decorativos.
3. El centro paga oro cada segundo. El barracón genera infantería cada diez segundos. El [modelo de balance](balance.md) fija el orden de eventos, costes, daño y política de IA.
4. Seleccionar un edificio propio muestra nivel, saldo, coste y efecto. Una compra confirmada modifica el ingreso futuro o las próximas tropas. Inspeccionar al rival solo muestra información pública. El oro permanece en la partida.
5. Cada cinco segundos, si al menos una unidad sobrevive en la mitad rival, el centro rival pierde 25 de vida por **presión**. Marcar la línea media, el próximo pulso y el motivo de la pérdida. Esta regla experimental pertenece al duelo de prueba.
6. Mostrar resultado, motivo, tiempo, vida restante y oro invertido. Volver al lobby o iniciar otra partida con identificador nuevo.

### Resolución y continuidad

| Evento | Resultado del servidor |
| --- | --- |
| Un centro llega a cero | Pierde su propietario. El otro bando gana. |
| Ambos llegan a cero en el mismo paso | Empate, incluso si se combinan ataque directo y presión. |
| Ambos sobreviven al segundo 600 | Resolver el paso completo. Gana el centro con más vida. Si igualan, empate. Mostrar el criterio antes de empezar. |
| Rendición confirmada | Derrota inmediata al comienzo del paso. Cancelarla mantiene la partida en curso. |
| Pérdida de red | El reloj continúa. Bloquear compras, reintentar y reanudar con el último estado confirmado más los cambios posteriores. No acumular órdenes locales. |
| Regreso tras el cierre | Mostrar el resultado guardado. Reenviar una orden conocida devuelve su respuesta sin repetir el gasto. |
| Interrupción del servidor | Restaurar desde la última instantánea y las órdenes confirmadas posteriores. Congelar el tiempo durante la caída. |

Una partida cerrada es inmutable. La rendición se procesa antes de la simulación y la destrucción antes del desempate por tiempo. Probar expresamente una mejora en el instante de una oleada, una desconexión tras el pago y un doble derribo al límite.

## B · Mapa clásico y crecimiento

Cada base ocupa un punto cardinal y mira hacia el centro. Los barracones laterales conectan vecinos a través de los campamentos de esquina. El frontal atraviesa el campamento central hacia el opuesto. Dos torretas cubren la entrada de la base. El oro es común a los tres carriles de un jugador. Cada barracón mejora solo su carril.

- **Control.** Probar captura tras cinco segundos consecutivos con tropas de un único bando dentro del perímetro. La disputa reinicia el progreso y suspende el efecto. Al quedar vacío, el propietario conserva el punto. Sortear cinco efectos distintos por semilla.
- **Eliminación.** Al final del paso retirar tropas, producción y efectos del eliminado. Neutralizar sus campamentos. Desde la siguiente oleada los laterales continúan por el perímetro en su sentido original hasta el siguiente rival vivo. Si falta el opuesto, el frontal continúa desde el centro hacia el rival vivo más próximo al destino original, con desempate horario.
- **Final.** Gana el último centro vivo. Si todos los restantes caen juntos, empatan los eliminados en ese paso. Los 15 minutos son una meta de duración. Medir antes de fijar un límite.
- **Especialización.** Infantería sostiene el frente, arqueros aportan alcance, arcanos alteran atributos y asedio presiona edificios. Cada baja concede +1 a un atributo aleatorio. A la tercera, sumar +1 a todos y reiniciar el contador. Los héroes conservan progresión al reaparecer.
- **Prioridad.** Invertir en un carril es una decisión económica. Marcar una unidad o nación da preferencia a la IA entre objetivos válidos sin abandonar la ruta.

### Naciones y elenco

| Nación | Ventaja prevista | Infantería | Arqueros | Arcanos | Asedio |
| --- | --- | --- | --- | --- | --- |
| Humanos | Infantería | Bastian | Helena | Reynard | Cedric |
| Orcos | Asedio | Draka | Azghar | Zendara | Thara |
| Elfos | Arqueros | Adarath | Zu | Ritz | Selene |
| Androides | Economía | A1 | A4 | A3 | A2 |
| Exiliados | Ventajas mixtas temporales | Nolan | Elara | Durok | Isabela |
| Consejo Superior del Fénix | Facción no jugable | Kargath | Seraphine | Grimjaw | Vespera |

### Quince efectos para probar

| Grupo | Efectos de referencia |
| --- | --- |
| Economía | Pillaje otorga 1 de oro por baja y 5 por héroe. Mina añade 1/s. Académicos descuenta 10 % en mejoras. |
| Tropas | Motivación suma 1 a movimiento y velocidad de ataque. Último en pie suma 1 a cada atributo de una unidad sola. Escudos de buena calidad suma 1 a defensa. |
| Especialización | Arco curvo añade 1 a alcance y daño de arqueros. Especialistas añade 2 de daño de asedio. Reclutamiento añade un infante por oleada. |
| Héroes | Linaje añade 5 de vida. Entrenamiento suma 2 a cada atributo. Cueva del Fénix desbloquea al héroe Fénix. |
| Eventos | Berserker vuelve hostil a una tropa común al azar con +5 a todos los atributos. Intervención divina presta todos los efectos durante 30 s al capturar, sin reactivar eventos. Diligencia acelera investigación y mejoras un 50 %. |

En B, contrastar 30 y 60 s de Intervención. Ensayar por separado el aumento de oro y la amplificación de efectos cada cinco minutos. Antes de activar Diligencia se necesitan tiempos de investigación. También quedan por medir los radios de captura, el alcance de torretas y el coste de héroes.

## C y D · Modos públicos

Clásico admite IA y humanos. Duelo público enfrenta a dos humanos en unos 10 min. Rápida propone cuatro jugadores, oro ×4 y 5 min. Clasificatoria añade ELO al formato de cuatro. Extra grande reserva el mapa hexagonal de seis para eventos de unos 20 min.

## Fuentes y decisiones

[Concepto, pp. 2–7](../Battelfront%20-%20concept.pdf) y [diseño, pp. 1–7](../Battlefront.pdf) aportan mapa, sistemas, modos y personajes. El [alcance de producto](../../prompt.md) determina el acceso online y la secuencia A–D. Presión, desempate, reconexión y rutas tras eliminación son decisiones de diseño propuestas en esta revisión.
