# Prompt para Cursor: Desarrollo de Battlefront - RTS Multijugador en Navegador

## Descripción del Proyecto

Desarrolla **Battlefront**, un videojuego de estrategia en tiempo real (RTS) multijugador para navegador web. El jugador actúa como comandante militar que solo gestiona edificios y mejoras, mientras que las unidades son controladas automáticamente por IA.

## Especificaciones del Juego

### Mecánicas Core
- **Jugadores**: 2-6 jugadores según modo de juego
- **Objetivo**: Ser el último jugador en pie con centro urbano activo
- **Control**: El jugador solo actualiza edificios; la IA controla todas las unidades
- **Economía**: Sistema basado en oro (+1/s base, mejorable)
- **Combate**: 3 carriles (Frontal, Izquierdo, Derecho)
- **Duración**: 5-20 minutos según modo

### Estructura de Base
```
Centro Urbano (1)
├── Barracones (3) - Generan unidades cada 10s
└── Torretas (2) - Defensa estática

Unidades: Infantería, Arqueros, Arcanos, Asedio
Heroes: Unidades especiales reclutables que mantienen veteranía
```

### 5 Naciones Jugables
1. **Humanos** - Mejoras de infantería
2. **Elfos** - Mejoras de arqueros  
3. **Orcos** - Mejoras de asedio
4. **Androides** - Mejoras económicas
5. **Exiliados** - Mejoras mixtas temporales

### Sistema de Bonificaciones (15 tipos)
Bonificaciones aleatorias en 5 puntos del mapa:
- Pillaje, Motivación, Último en pie, Linaje, Entrenamiento
- Arco curvo, Escudos, Especialistas, Berserker, Intervención
- Académicos, Reclutamiento, Mina, Cueva del Fénix, Diligencia

### Modos de Juego
- **Clásico**: 4 jugadores, 15min
- **Clasificatoria**: 4 jugadores, 15min, sistema ELO
- **Rápida**: 4 jugadores, 5min, oro x4
- **Duelo**: 2 jugadores, 10min
- **Extra Grande**: 6 jugadores, mapa hexagonal, 20min

## Stack Tecnológico Recomendado

### Frontend
- **Bootstrap 5**
- **Sweet Alert 2**
- **JavaScript**

### Backend
- **PHP**
- **Python**
- **MySQL**

### DevOps
- **Docker** para containerización


## Implementación Clave

### 1. Sistema de IA para Unidades
```typescript
class AIController {
  private gameState: GameState;
  
  updateUnits(deltaTime: number): void {
    // Lógica de movimiento automático por carriles
    // Detección de enemigos y combate
    // Sistema de veteranía (+1 atributo aleatorio por kill)
    // Ascensión a especialista (nivel 3 veteranía)
  }
  
  handleFocus(playerId: string, target: string): void {
    // Priorizar objetivos marcados por jugador
  }
}
```

### 2. Sistema de WebSockets
```typescript
// Eventos principales
interface GameEvents {
  'player:upgrade-building': (buildingId: string, upgradeType: string) => void;
  'player:recruit-hero': (heroType: string, barracksId: string) => void;
  'player:set-focus': (targetId: string) => void;
  'game:state-update': (gameState: GameState) => void;
  'game:player-eliminated': (playerId: string) => void;
  'game:match-end': (winnerId: string) => void;
}
```

### 3. Sistema de Game Loop
```typescript
class GameEngine {
  private tickRate = 1000 / 60; // 60 FPS
  
  start(): void {
    setInterval(() => {
      this.updateEconomy();        // +1 oro/s, bonificaciones
      this.updateUnits();          // IA movement, combat
      this.updateBuildings();      // Spawn unidades cada 10s
      this.checkBonifications();   // Control de bonificaciones
      this.applyGlobalMultiplier(); // Cada 5 minutos
      this.checkWinCondition();   // Último jugador en pie
      this.broadcastState();
    }, this.tickRate);
  }
}
```

### 4. Base de Datos Schema
```prisma
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  email     String   @unique
  elo       Int      @default(1000)
  matches   Match[]
  createdAt DateTime @default(now())
}

model Match {
  id           String    @id @default(cuid())
  mode         GameMode
  players      User[]
  winner       String?
  duration     Int
  startedAt    DateTime
  endedAt      DateTime?
}

model GameState {
  id          String @id @default(cuid())
  matchId     String
  playerData  Json   // Bases, recursos, unidades
  mapState    Json   // Bonificaciones activas
  turn        Int
  timestamp   DateTime @default(now())
}
```

### 5. Sistema de Matchmaking
```typescript
class MatchmakingService {
  async findMatch(userId: string, mode: GameMode): Promise<Match> {
    // Buscar jugadores con ELO similar (±100)
    // Crear sala cuando se alcance el número requerido
    // Inicializar estado del juego
  }
  
  async createPrivateRoom(hostId: string): Promise<string> {
    // Generar código de sala único
    // Permitir invitaciones
  }
}
```

## Funcionalidades Específicas a Implementar

### Phase 0 - MVP Básico (Duelo vs IA)
- [ ] Sistema básico de lobby para iniciar partida
- [ ] Mapa simple con 2 bases (jugador vs IA)
- [ ] Sistema básico de edificios (Centro Urbano, 1 Barracón, 1 Torreta)
- [ ] IA básica para movimiento de unidades por carriles
- [ ] Sistema económico simple (oro +1/s)
- [ ] 2 naciones: Humanos vs Orcos
- [ ] 3 bonificaciones básicas implementadas
- [ ] Modo Duelo: Jugador vs IA (10 minutos)
- [ ] Sistema de combate básico
- [ ] Condición de victoria: destruir centro urbano enemigo

### Phase 1 - Core MVP Multijugador
- [ ] Sistema de lobby y matchmaking para humanos
- [ ] Mapa con 4 bases y 5 bonificaciones
- [ ] Sistema completo de edificios y mejoras
- [ ] IA mejorada para movimiento de unidades
- [ ] Sistema económico completo (oro + mejoras)
- [ ] Modo Duelo (2 jugadores humanos)
- [ ] Modo Clásico (4 jugadores)

### Phase 2 - Gameplay Completo  
- [ ] Todos los modos de juego (Clasificatoria, Rápida, Extra Grande)
- [ ] Sistema completo de heroes (20+ heroes)
- [ ] 15 bonificaciones implementadas
- [ ] Sistema de veteranía y especialistas
- [ ] Sistema de focus y prioridades de IA
- [ ] Multiplicador global temporal
- [ ] 5 naciones completas

### Phase 3 - Features Avanzadas
- [ ] Sistema de ranking/ELO
- [ ] Espectador en partidas
- [ ] Replay system
- [ ] Estadísticas detalladas
- [ ] Sistema de temporadas
- [ ] Optimizaciones de performance

## Consideraciones Técnicas

### Performance
- Optimizar rendering con Canvas/WebGL para 60 FPS
- Implementar object pooling para unidades
- Usar delta compression para updates de estado
- Caché inteligente en Redis

### Escalabilidad  
- Arquitectura de microservicios para growth
- Load balancer para múltiples instancias de juego
- Database sharding por regiones
- CDN para assets estáticos

### Anti-Cheat
- Validación server-side de todas las acciones
- Rate limiting en requests
- Detección de patrones anómalos
- Logs detallados de gameplay

## Notas de Implementación

1. **Prioriza la funcionalidad core** antes que gráficos avanzados
2. **Implementa el sistema de IA robusto** - es el corazón del juego
3. **Testea extensively el balance** de naciones y bonificaciones
4. **Optimiza para latencia baja** en el multijugador
5. **Diseña UI/UX intuitiva** para gestión rápida de edificios

¿Por dónde empezar? Te recomiendo:

### Phase 0 - MVP Básico (Prioridad Alta)
1. Setup inicial del proyecto con estructura básica
2. Implementar lobby simple para iniciar partida vs IA
3. Crear mapa básico con 2 bases (jugador vs IA)
4. Sistema de edificios básico (Centro Urbano, Barracón, Torreta)
5. IA mínima para movimiento de unidades por carriles
6. Sistema económico básico (+1 oro/s)
7. Sistema de combate simple
8. Condición de victoria (destruir centro urbano)

### Phase 1 - Multijugador (Después del MVP)
1. Sistema de lobby y matchmaking para humanos
2. Expandir a 4 jugadores y 5 bonificaciones
3. Sistema completo de edificios y mejoras
4. IA mejorada y sistema de heroes
5. Todos los modos de juego básicos

---

## Especificaciones Adicionales de IA y Balance

### Sistema de IA por Niveles

#### IA para Unidades Regulares
- **Movimiento Básico**: Las unidades regulares (infantería, arqueros, arcanos, asedio) tendrán IA de movimiento básico
- **Comportamiento Simple**: Seguir carriles, atacar enemigos cercanos, retirarse cuando salud baja
- **Sin Decisiones Tácticas**: No realizarán maniobras complejas ni estrategias avanzadas

#### IA para Heroes
- **IA Estratégica Avanzada**: Los heroes tendrán IA mucho más sofisticada
- **Decisiones Tácticas**: Posicionamiento inteligente, uso de habilidades especiales
- **Adaptación**: Los heroes pueden cambiar estrategia según el estado del combate
- **Veteranía**: Aprovechan mejor sus bonificaciones de vetería

#### IA para Jugadores Controlados por IA
- **Niveles de Dificultad**:
  - **Fácil**: Estrategias básicas, reacciones lentas, errores frecuentes
  - **Medio**: Balance entre agresividad y defensa, mejor gestión de recursos
  - **Difícil**: Estrategias complejas, adaptación rápida, uso eficiente de bonificaciones

### Sistema de Balance entre Naciones

#### Balance por Bonificaciones
- **Bonificaciones Específicas**: Cada nación tiene acceso a bonificaciones únicas que compensan sus debilidades
- **Contra-Balance**: Las bonificaciones de una nación están diseñadas para contrarrestar las fortalezas de otras
- **Ejemplos**:
  - **Humanos** (infantería fuerte) vs **Elfos** (bonificación de arco curvo para contrarrestar)
  - **Orcos** (asedio poderoso) vs **Androides** (bonificación económica para compensar)
  - **Exiliados** (bonificaciones temporales) vs todas las demás (estrategia de timing)

#### Estrategias de IA por Nación
- **Inicio Aleatorio**: La IA selecciona estrategia inicial de forma aleatoria entre:
  - **Defensa**: Enfoque en torretas y unidades defensivas
  - **Mejora**: Priorizar upgrades de edificios y tecnologías
  - **Ataque**: Enfoque agresivo en producción de unidades ofensivas

#### Adaptación Dinámica
- **Análisis de Oponentes**: La IA evalúa las estrategias de otros jugadores
- **Cambio de Estrategia**: Puede cambiar de defensa a ataque según el estado del juego
- **Uso de Bonificaciones**: Aprovecha las bonificaciones disponibles según la situación

### Target de Jugadores Simultáneos

#### Escalabilidad Inicial
- **Objetivo**: Soportar 100-500 jugadores simultáneos en partidas activas
- **Arquitectura**: Preparada para escalar horizontalmente
- **Optimización**: Sistema de matchmaking eficiente para reducir tiempos de espera

#### Gestión de Recursos
- **Servidores**: Múltiples instancias de juego para distribuir carga
- **Base de Datos**: Optimización para consultas frecuentes de estado de juego
- **WebSockets**: Gestión eficiente de conexiones simultáneas

### Monetización

#### Estado Actual
- **Sin Monetización**: El juego no implementará sistema de monetización por ahora
- **Enfoque**: Desarrollo centrado en gameplay y experiencia de usuario
- **Futuro**: Posibilidad de implementar sistema de cosméticos o battle pass en versiones posteriores

---

**Objetivo**: Crear un RTS único que sea accesible para jugadores casuales pero estratégicamente profundo, aprovechando la automatización de unidades para enfocarse en decisiones macro-estratégicas.