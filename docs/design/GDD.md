# Battlefront · Diseño de juego 0.1

**Fase 0 · 15 de diciembre de 2026 · Especificación para prototipado.** Las reglas de A son la referencia propuesta para construir y probar el duelo. El cliente Vite aún usa valores distintos. Las reglas de B en adelante orientan el diseño y admiten revisión.

[Balance y ensayos](balance.md) · [Prototipo de pantallas](ux/index.html) · [Dirección visual](../art/direccion.md) · [Roadmap](../../plan/design-roadmap-1.md)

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
