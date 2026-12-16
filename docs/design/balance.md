# Duelo A · Balance inicial y ensayo de aperturas

[Diseño de juego](GDD.md) · [Modelo ejecutable](aperturas.mjs)

## Parámetros para A1

| Parámetro | Valor inicial |
| --- | --- |
| Reloj | 20 pasos/s. Resolver una ronda cada 20 pasos. El cliente interpola el desplazamiento. |
| Ruta | Casillas 0 a 20. El punto 10 es neutral. Una casilla por segundo. |
| Centro | 1500 de vida fija. Ingreso por nivel de 1, 2 y 4 oro/s. Mejoras de 100 y 200. |
| Barracón | Cada 10 s desde el segundo 10. Daño por nivel de 25, 40 y 55. Mejoras de 50 y 100. |
| Infantería | 100 de vida. Un ataque por ronda contra un rival a distancia de 0 o 1 casilla. |
| Presión experimental | Cada 5 s, 25 de daño por bando que haya cruzado con tropas vivas. No se acumula por cantidad. |

Ambos bandos empiezan con 100 de oro. Precio = base × 2 elevado a (nivel actual − 1). Máximo nivel 3. El centro es el único edificio atacable en A. Mejorar no cura ni altera tropas existentes. Sin botín ni bonificaciones en este ensayo.

### Orden de resolución

1. En el segundo 0 aceptar una compra por jugador, sin ingresos ni tropas. Después, en cada segundo, acreditar primero el ingreso del nivel anterior.
2. Resolver la primera compra válida por jugador en orden de recepción. Rechazar órdenes adicionales de esa ronda sin cobro. Validar sesión, propietario, partida activa, nivel esperado, saldo y límite. La IA sigue las mismas reglas.
3. Generar la oleada con los niveles nuevos. Las tropas recién creadas pueden recibir daño y actúan desde la ronda siguiente.
4. Con posiciones iniciales de la ronda, cada tropa prioriza al enemigo en alcance con menor identificador de creación. Si no lo hay, ataca al centro en su casilla y recibe 20 de respuesta o avanza una casilla. Se permite compartir posición.
5. Aplicar desplazamientos y daños simultáneos. Retirar bajas, evaluar presión, limitar la vida a cero y resolver el final según el GDD.

## Comparación de los primeros 120 segundos

Ejecutar `node docs/design/aperturas.mjs` desde la raíz. El ensayo enfrenta dos listas de compras. Cada bando espera hasta poder pagar la siguiente. La IA de referencia usa la militar. C significa centro y B barracón. El número indica el segundo de compra. También se intercambian los lados y se exige el mismo resultado.

| Oro/s inicial · oleada | Económica C–B–B–C | Militar B–B–C–C | Saldo económico / militar | Primer ataque / baja | Vida con presión, económica / militar |
| --- | --- | --- | --- | --- | --- |
| 1 · 10 s | C0 B25 B75 | B0 B50 | 90 / 70 | 21 / 23 s | 1125 / 1500 |
| 5 · 5 s | C0 B5 B15 C35 | B0 B10 C30 C50 | 1700 / 1400 | 16 / 18 s | 1500 / 1500 |
| 2 · 10 s | C0 B13 B38 C88 | B0 B25 C75 | 258 / 180 | 21 / 23 s | 1250 / 1500 |

Ambos compran al segundo 0. La primera pareja llega a la casilla central en el segundo 20 con oleadas de 10 s y en el 15 con oleadas de 5 s. Sin presión, ambos centros conservan 1500 de vida en los tres ensayos.

**Elección provisional.** Usar 1 oro/s y 10 s. En el segundo 120, la apertura económica tiene el mismo nivel militar, 20 de oro adicional y el doble de ingreso, a cambio de perder 375 de vida. Con 5 oro/s las cuatro mejoras se agotan en 50 s como máximo. El primer perfil deja más tiempo para reaccionar.

**Límite del ensayo.** Se comparan dos secuencias fijas durante dos minutos. La presión favorece al que avanza primero y el catálogo de compras se agota. Antes de fijarla, medir partidas completas de 600 s, aperturas espejo, gasto tardío y frecuencia de remontadas. Si dominan los empates o gana siempre la primera inversión militar, revisar el pulso y ensayar refuerzos de una sola oleada.
