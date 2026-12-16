# Battlefront · Transcripción de los dos documentos

[I. Concepto](#i-concepto) · [II. Battlefront](#ii-battlefront)

> **Nota de transcripción.** Los números de página corresponden a cada PDF. Se conservan la redacción, las repeticiones y las diferencias entre versiones. Se han unido las líneas de los párrafos y adaptado las viñetas y los gráficos a Markdown. Los esquemas son aproximados y no están a escala.

## I. Concepto

[PDF original](Battelfront%20-%20concept.pdf)

### Página 1

**Battlefront**  
*Concepto*

### Página 2 · Mapa de juego (clasico)

Videojuego de estrategia en tiempo real para PC

Disponible para jugar en solitario (vs IA) o multijugador (online)

El juego se centra en la gestión de recursos y estrategias

```text
                         ┌───────────┐
       ╭─────────────────┤  Base p3  ├─────────────────╮
       │    ╭────────────┤           ├────────────╮    │
       │    │            └───────────┘            │    │
       │    │   ◇ Bonificación   ◇ Bonificación   │    │
       │    │       ╭────╯           ╰────╮       │    │
  ┌────┴────┴──┐    │                     │    ┌──┴────┴────┐
  │  Base p2   ├────╯    ◇ Bonificación   ╰────┤  Base p4   │
  │            ├────╮                     ╭────┤            │
  └────┬────┬──┘    │                     │    └──┬────┬────┘
       │    │       ╰────╮           ╭────╯       │    │
       │    │   ◇ Bonificación   ◇ Bonificación   │    │
       │    │            ┌───────────┐            │    │
       │    ╰────────────┤           ├────────────╯    │
       ╰─────────────────┤  Base p1  ├─────────────────╯
                         └───────────┘
```

### Página 3 · La Base

Existen 4 tipos de unidades y heroes (Infanteria, Arqueros, Arcanos y Asedio)

Cada base genera un ingreso pasivo, que puede mejorarse con actualizaciones de la base o farmeo de creeps

Cada edificio de la base puede actualizarse para mejorar las bonificaciones, estas actualizaciones tienen un costo exponencial

```text
                       ┌─────────────────┐
                       │    Barracon     │
                       └─────────────────┘

              ◇ Torreta                 ◇ Torreta

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Barracon     │    │  Centro urbano  │    │    Barracon     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

| Edificio | Texto del gráfico |
| --- | --- |
| Torreta | Actualizaciónes: Mejora de daño, mejora de vida |
| Barracon | Actualizaciónes: Mejora de daño, mejora de vida<br>mejora de ingreso por muerte, invocación de heroes<br>contrato de mercenarios |
| Centro urbano | Actualizaciónes: Mejora de ingreso pasivo, mejora de daño de torretas<br>mejora de ingreso por muerte enemiga, descuento a las actualizaciones<br>mejora de daño del centro urbano, activar poder especial |

### Página 4 · Bonificaciones

Existen varias Bonificaciones pero solo 5 disponibles en el mapa, estas se eligen de forma aleatoria

Cada esquina tiene 1 bonificacion el centro tiene una bonificación tambien, para conseguir una bonificacion debe controlarse militarmente, o con poderes

Las bonificaciones ofrecen mejoras de tipo Economia, Desarrollo “Actualizaciones” Militares, o para heroes

1. **Pillaje:** Genera +1 de oro x unidad militar, +5 x heroe
2. **Motivación:** Aumenta la velocidad de movimiento y ataque en +1 (todos)
3. **Ultimo en pie:** Bonificación de +1 en todos los atributos a unidad solitaria
4. **Linaje:** Aumenta en +5 la vida del heroe
5. **Entrenamiento:** Aumenta en +2 todos los atributos del heroe
6. **Arco curvo:** Arqueros con +1 de distancia y daño
7. **Escudos de buena calidad:** Aumenta la defensa en +1 (todos)
8. **Especialistas:** Aumenta en +2 el daño de asedio
9. **Berseker:** Unidad aleatoria pasa a hostil y adquiere +5 en todos los atributos
10. **Intervención:** Por 1 minuto todos los bonus son para el jugador
11. **Academicos:** 10% de descuento en mejoras
12. **Reclutamiento:** Genera +1 unidad de infanteria más
13. **Mina:** Genera +1 de oro de forma pasiva
14. **Cueva del Fenix:** permite reclutar al heroe Fenix
15. **Diligencia:** Aumenta la velocidad de investigación y mejora en un 50%

> Cada 5 minutos se aplica un bonificador global, que amplifica de forma exponencial cada bonificación, con fin de hacer el juego mas dinamico y rapido

### Página 5 · Otros datos

- Hay 5 naciones jugables con beneficios unicos (Mejora de infanteria, Arqueros, Asedio, Economia, Bonificaciones)

- La moneda del juego es oro, se genera +1/s de forma pasiva, pero se mejora en base o bonificaciones

- El jugador solo controla las bases, las unidades militares son gestionadas por IA

- Si una unidad mata a otra adquiere una bonificacion de veterania (+1 en un atributo aleatorio)

- Al nivel 3 de veterania una unidad asciende a especialista (+1 en todos los atributos) el contador de veterania se reinicia

- El jugador puede marcar focus contra una unidad o nación, asi la IA prioriza acabar con objetivos

- Las unidades salen de los barracones cada 10s

- Los heroes son comprados desde los barracones

- Los heroes conservan el nivel de veterania aun despues de muerte en combate

### Página 6 · Modos de juego

#### Clasico: 4 jugadores

duración estimada: 15m disponible para jugar en solitario o multijugador online

#### Clasificatoria: 4 jugadores

duración estimada: 15m disponible solo en multijugador online (sistema de ELO)

#### Duelo: 2 jugadores

duración estimada: 10m disponible solo en multijugador online

#### Rapida: 4 jugadores

duración estimada: 5m disponible solo en multijugador online (multiplicador x4 en oro)

#### Extra grande: 6 jugadores

mapa hexagonal duración estimada: 20m disponible solo en multijugador online solo disponible en eventos

### Página 7 · Roadmap

```text
●──────────────────●──────────────────●──────────────────●
Alpha              Beta               Beta publica       1x
```

| Alpha | Beta | Beta publica | 1x |
| --- | --- | --- | --- |
| Disponible vs IA<br>Base operativa<br>(centro urbano - torretas)<br>sitema de respawn<br>y mejoras de atributos | Disponible vs IA<br>(niveles)<br>2 jugadores<br>Heroes<br>y Bonificaciones | Sistema de veterania<br>hasta 4 jugadores<br>modos rapido,<br>duelo. | Sistema de clasificatorio<br>Hasta 6 jugadores<br>con el modo de juego<br>extra grande<br>Balanceo de personajes<br>y naciones |

---

## II. Battlefront

[PDF original](Battlefront.pdf)

### Página 1

#### Battlefront:

```text
                         ┌───────────┐
       ╭─────────────────┤  Base p3  ├─────────────────╮
       │    ╭────────────┤           ├────────────╮    │
       │    │            └───────────┘            │    │
       │    │   ◇ Bonificación   ◇ Bonificación   │    │
       │    │       ╭────╯           ╰────╮       │    │
  ┌────┴────┴──┐    │                     │    ┌──┴────┴────┐
  │  Base p2   ├────╯    ◇ Bonificación   ╰────┤  Base p4   │
  │            ├────╮                     ╭────┤            │
  └────┬────┬──┘    │                     │    └──┬────┬────┘
       │    │       ╰────╮           ╭────╯       │    │
       │    │   ◇ Bonificación   ◇ Bonificación   │    │
       │    │            ┌───────────┐            │    │
       │    ╰────────────┤           ├────────────╯    │
       ╰─────────────────┤  Base p1  ├─────────────────╯
                         └───────────┘
```

#### Descripción:

En Battlefront el jugador tomará el rol de un comandante militar de una de 5 naciones jugables con beneficios únicos (Humanos, con mejoras de infantería, Elfos con mejoras de arqueros, Orcos con mejoras de asedio, Androides con mejoras económicas y los exiliados con mejoras mixtas pero temporales).

El jugador es un espectador y solo puede actualizar edificios y mejoras, pues las unidades son controladas por Inteligencia artificial,estas son generadas de manera automática en un lapso de tiempo y estas unidades avanzan por 3 carriles (Frontal, Izquierdo, Derecho), las unidades avanzan hasta confrontar las unidades del siguiente jugador, el jugador tendrá que diseñar estrategias para eliminar a los otros jugadores, gana el último jugador en pie.

#### Género:

Battlefront será un videojuego de estrategia en tiempo real para PC.

### Página 2

#### Argumento Narrativo:

El universo es un lugar realmente abrumador, sus dimensiones casi escapan de la comprensión de la mayoría de los mortales, sin embargo los lugares donde los seres orgánicos pueden habitar son realmente escasos, las razas de seres llamadas a sí mismas como “inteligentes” están sumidas desde generaciones conflictos por los recursos, algunos argumentan que es por supervivencia, otros por simple avaricia.

#### Tiempo narrativo:

La historia se desarrolla en un futuro distópico en el año galáctico 25, aproximadamente el 3623 en el calendario gregoriano humano.

#### Mecánicas de juego:

- **Actualizar edificios / Investigar mejoras:** mejora las estadísticas según el edificio a mejorar:
  - **Centro urbano:** Mejora de ingreso pasivo, mejora de daño de torretas, mejora de ingreso por muerte enemiga, descuento a las actualizaciones, mejora de daño del centro urbano, activar poder especial.
  - **Barracones (x3):** Mejora de daño, mejora de vida, mejora de ingreso por muerte, invocación de héroes, contrato de mercenarios “unidades”.
  - **Torretas (x2):** Mejora de daño, mejora de vida.
- **Invocar heroes:** una serie de unidades especiales que pueden subir de nivel y mejorar sus estadísticas.

#### La Base

Existen 4 tipos de unidades y heroes (Infanteria, Arqueros, Arcanos y Asedio)

Cada base genera un ingreso pasivo, que puede mejorarse con actualizaciones de la base o farmeo de creeps

Cada edificio de la base puede actualizarse para mejorar las bonificaciones, estas actualizaciones tienen un costo exponencial

```text
                       ┌─────────────────┐
                       │    Barracon     │
                       └─────────────────┘

              ◇ Torreta                 ◇ Torreta

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Barracon     │    │  Centro urbano  │    │    Barracon     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

| Edificio | Texto del gráfico |
| --- | --- |
| Torreta | Actualizaciónes: Mejora de daño, mejora de vida |
| Barracon | Actualizaciónes: Mejora de daño, mejora de vida<br>mejora de ingreso por muerte, invocación de heroes<br>contrato de mercenarios |
| Centro urbano | Actualizaciónes: Mejora de ingreso pasivo, mejora de daño de torretas<br>mejora de ingreso por muerte enemiga, descuento a las actualizaciones<br>mejora de daño del centro urbano, activar poder especial |

### Página 3

#### Dinámicas del juego:

- **Oro:** Valor numérico, que permite la adquisición de unidades, mejoras y tecnologías, se adquiere de forma pasiva y es posible aumentar el ingreso por medio de actualizaciones o bonificaciones del mapa.
- **Carriles:** Frontal, izquierdo o derecho, son los 3 caminos por donde pueden caminar las tropas autogeneradas.
- **Campamentos de bonificación:** hay 5 campamentos de bonificaciones que son definidas de manera aleatoria, 4 de estos campamentos están en las esquinas del mapa y una última está en el centro.

#### Sistemas del juego:

1. **Administración de recursos:** el jugador debe administrar las mejoras según el desarrollo de la partida podrá priorizar según sea el caso en una serie de situaciones clave.
2. **Tiempo:** El ingreso en oro se ve modificado según el tiempo, esto para agilizar y dinamizar las partidas.
3. **Bonificaciones:** Las bonificaciones son elegidas de forma aleatoria por el sistema e involucra los siguientes ítems:

- **3.1. Pillaje:** Genera +1 de oro x unidad militar, +5 x heroe
- **3.2. Motivación:** Aumenta la velocidad de movimiento y ataque en +1 (todos)
- **3.3. Último en pie:** Bonificación de +1 en todos los atributos a unidad solitaria
- **3.4. Linaje:** Aumenta en +5 la vida del héroe
- **3.5. Entrenamiento:** Aumenta en +2 todos los atributos del héroe
- **3.6. Arco curvo:** Arqueros con +1 de distancia y daño
- **3.7. Escudos de buena calidad:** Aumenta la defensa en +1 (todos)
- **3.8. Especialistas:** Aumenta en +2 el daño de asedio
- **3.9. Berserker:** Unidad aleatoria (no héroe) pasa a hostil y adquiere +5 en todos los atributos, sigue por la ruta de avance
- **3.10. Intervención divina:** Por 30 segundos todos los bonus del mapa son para el jugador
- **3.11. Académicos:** 10% de descuento en mejoras
- **3.12. Reclutamiento:** Genera +1 unidad de infantería más
- **3.13. Mina:** Genera +1 de oro de forma pasiva
- **3.14. Cueva del Fénix:** permite reclutar al héroe Fenix
- **3.15. Diligencia:** Aumenta la velocidad de investigación y mejora en un 50%

#### Estrategias comunes:

- **Mejorar unidades según carril:** Si un jugador decide hacer “Focus” es decir actualizar un único carril para fortalecer las tropas y la generación de oro.
- **Control del centro de batalla:** El centro del mapa es el lugar más congestionado pues a diferencia del carril izquierdo o el derecho donde el combate es Jugador vs Jugador, el carril del centro es la combinación de todos los jugadores en juego.

### Página 4

- **Economía:** mejorar la base y generación de recursos para poder mejorar las unidades o sus tecnologías después.

#### ¿Existen elementos únicos que diferencian tu juego de otros?

Si, los juegos de estrategia destacan por una acción constante del jugador (“ver escena competitiva de Starcraft: [Starcraft 2. 400 APM](https://www.youtube.com/watch?v=se6vGhOt58g&pp=ygUVa2V5Ym9hcmQgc3RhcmNyYWZ0IDIg) ”), Battlefront se presenta como una opción mucho más pasiva y casual, para un público objetivo menos hardcore

#### Personajes (Heroes):

#### Humanos:

Después de una serie de enfrentamientos de carácter planetario la especie logra comprender que las amenazas del cosmos superan sus propios miedos, es por ello que los humanos se afilian al consejo intergaláctico, buscando tecnologia y desarrollo, son una especie con fortalezas y debilidades muy equilibradas.

##### Bastian (Infantería)\*

Bastian es una persona fria y calculadora, carece de empatía por los demás y le cuesta seguir las reglas, sin embargo su camino cambio cuando se enlistó en las fuerzas unidas humanas, donde consiguió por mérito y destreza ascender en su carrera militar, es muy inteligente, aunque prefiere usar los puños antes que la cabeza.

##### Cedric (Asedio)

Desde pequeño le gustaba jugar destruyendo cosas, eso pronto se saldría de control y le llevaría algunos problemas con la justicia humana, fue un reclutador quien lo saca de prisión para unirse a las fuerzas unidas humanas, no le interesa mucho la carrera militar, solo volar cosas en pedazos.

##### Helena (Arquero)

A Helena no le gusta la guerra, su familia es de hecho activistas por la defensa y derechos de las especies, sin embargo Helena es técnicamente chantajeada por las fuerzas unidas humanas para estar en el frente, le guste o no sus habilidades con armas de fuego y arcos son superiores.

##### Reynard (Arcano)

Descendiente de una de las familias aristócratas más relevantes de los humanos, Reynard le interesa el conocimiento más allá de lo teórico de la ciencia, usa sus recursos e influencia para estudiar y convivir con diferentes razas, los elfos le enseñaron el control arcano, los orcos el vudú y tiene vínculos cuestionados con los exiliados, pese a que su influencia le permitía estar

### Página 5

fuera del frente de batalla, él decidió voluntariamente enlistarse, sin embargo su influencia es incluso superior a la de muchos de sus superiores.

#### Orcos:

Las condiciones difíciles son muy atractivas para los Orcos, han logrado domar los terrenos más áridos del universo, encontrando consigo la belleza de lo escasez, son guerreros y no les importa mucho la diplomacia, han entendido que con el estómago vacío no siempre se toma las mejores decisiones, es por ello que se unen al consejo intergaláctico, para explorar la otra cara de la moneda, la de la abundancia.

##### Draka (Infantería):

El rey Draka está realmente sobrecualificado, ha guiado a los orcos de una especie violenta y primitiva a una especie prospera en expansión, Draka es sabio, y sabe que de la guerra nada bueno queda, su gente lo respeta y admira, sin embargo, una serie de sucesos en contra de su voluntad lo llevan a liderar su civilización en el campo de batalla.

##### Thara (Asedio)\*:

Thara esta demente, es erratica, no suele tener muchos amigos y realmente muchos orcos no comprenden como Draka confia en ella, sin embargo algo si tiene, sabe como destruir a lo grande, huerfana de la guerra es bastante joven y su salud mental es evidente que no pasa por un buen momento.

##### Azghar (Arquero):

Azghar es reclutado cuando intento robar a Draka, su ingenio y sigilo destacaron rápidamente en el frente de batalla y conforme pasa el tiempo su experiencia lo hace una pieza clave en el tablero estratégico de los Orcos, se rehúsa a usar rifles de asalto o tecnologia, prefiere lo rudimentario y básico.

##### Zendara (Arcano):

Zendara es la hija mayor de una dinastía prestigiosa de brujas vudú, existen muchos mitos y leyendas sobre ella, y en cada batalla ella misma crea más, es arrogante y supremamente poderosa, sus historias recorren el universo.

#### Elfos:

Los elfos son la raza más antigua conocida, de naturaleza pacifista pero con largos historiales de guerras prolongadas y dolorosas, las naciones élficas enfrentan la decadencia, se sienten superadas en número, tecnologia y recursos por sus competidoras, así que han forzado su entrada a la guerra como una forma de unificar y progresar la raza.

### Página 6

##### Adarath (Infantería):

Hermana gemela de Ritz, es joven, valiente y audaz, no le teme a los retos, lidera el frente de batalla élfico pese a las advertencias de su padre que se opone a la guerra, tiene un gran poder pero aún está en proceso de controlarlo.

##### Selene (Asedio):

Una destacada erudita elfa, que domina las ciencias, siente que la guerra desperdicia su tiempo, pero se entretiene compitiendo con su rival Ritz.

##### Zu (Arquero):

Se unió a las fuerzas élficas cuando su hija fue asesinada en la guerra, Zu, prefiere es capaz de dominar cualquier arma de distancia, su agilidad y velocidad de disparo son temidos en el campo de batalla

##### Ritz (Arcano)\*:

Hermana gemela de Adarath es la persona más inteligente que los registros tengan del largo reinado de los elfos, es fría, no toma riesgos, y sus conocimientos han guiado a los elfos a estar un paso adelante que las otras razas.

#### Exiliados:

Criminales, desertores, enfermos o cualquier ser no deseado en las civilizaciones es bienvenido en esta facción, son xenofilos, así que destacan por su intercambio cultural, social e incluso racial entre especies

##### Nolan - Humano (Infantería):

Solía ser un destacado soldado humano, sin embargo la crueldad de la guerra lo llevó a desertar, huyó cuanto pudo, pero la guerra siempre corre más rápido, ahora solo lucha por defender a los exiliados.

##### Isabela - Humano (Asedio):

Se unió a los exiliados cuando la guerra destruyó su pueblo natal y familia, la ira la convirtió en algo que incluso ella repudia, logró encontrar paz con la tutela y cuidado de Durok de quien está profundamente enamorada.

##### Durok Humano/Orco (Arcano):

Durok es un híbrido entre un humano y una orca, producto de una violación, no era lo suficientemente Orco para ser aceptado, y su piel verde es discriminada por los humanos, fue abandonado de bebe y criado por una tribu elfa muy remota, sus origenes y crianza le permite entender y comprender las diferencias, pero tambien las similitudes de las diferentes razas, es el lider de los Exiliados y su formación elfica le brindo poderes arcanos superiores.

### Página 7

##### Elara - Elfa (Arquero)\*:

Elara cuido y protegió a Durok cuando apenas era un bebe, es su mentora y asesora de confianza, Elara es hábil con el un rifle arcano de muy larga distancia y ha jurado seguir a Durok hasta las últimas consecuencias.

#### Androides:

Cuando las inteligencias artificiales de cada civilización empezaron a interactuar entre ellas, cosas muy malas pasaron, rápidamente fueron corrompiendo hasta forzar a naciones enteras a entablar guerras o relaciones hostiles, los androides ocupan granjas de fertilidad de todas las especies y las modifican para crear soldados con piezas o mejoras por hardware o software

##### A1 (Infantería)

Unidad especializada en combate por infantería

##### A2 (Asedio)

Unidad especializada en combate por asedio

##### A3 (Arcano)

Unidad especializada en combate arcano

##### A4 (Arquero)

Unidad especializada en combate a distancia

#### Consejo superior del Fénix (facción no jugable):

- Kargath (Infantería)
- Vespera (Asedio)
- Grimjaw (Arcano)
- Seraphine (Arquero)

#### Objetivos del juego:

Ser el último jugador en pie con un centro urbano
