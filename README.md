# Battlefront - RTS Multijugador

**Battlefront** es un videojuego de estrategia en tiempo real (RTS) donde actúas como comandante militar que solo gestiona edificios y mejoras, mientras que las unidades son controladas automáticamente por IA.

## 🎮 Fase 0 - MVP Básico (Duelo vs IA)

### Características Implementadas

- ✅ **Lobby Simple**: Interfaz para iniciar partida vs IA
- ✅ **Mapa Básico**: 2 bases (jugador vs IA)
- ✅ **Sistema de Edificios**: Centro Urbano, Barracón, Torreta
- ✅ **IA Básica**: Movimiento automático de unidades por carriles
- ✅ **Sistema Económico**: Oro +1/s
- ✅ **2 Naciones**: Humanos vs Orcos
- ✅ **Modo Duelo**: Jugador vs IA (10 minutos)
- ✅ **Sistema de Combate**: Unidades atacan automáticamente
- ✅ **Condición de Victoria**: Destruir centro urbano enemigo

### Cómo Jugar

1. **Abre el juego**: Abre `index.html` en tu navegador
2. **Configura tu partida**:
   - Ingresa tu nombre de comandante
   - Selecciona tu nación (Humanos u Orcos)
   - Haz clic en "Iniciar Batalla"
3. **Gestiona tu base**:
   - Haz clic en edificios para ver sus controles
   - Mejora edificios con oro para aumentar su efectividad
   - La IA controla automáticamente todas las unidades
4. **Objetivo**: Destruye el Centro Urbano enemigo antes de que destruya el tuyo

### Controles

- **Clic en edificios**: Seleccionar y ver opciones de mejora
- **Botón "Mejorar"**: Subir nivel del edificio (cuesta oro)
- **Botón "Rendirse"**: Terminar la partida

### Edificios

#### 🏛️ Centro Urbano
- **Función**: Edificio principal, si se destruye pierdes
- **Mejoras**: Más salud (1000 → 2000 → 3000)
- **Costo**: 100, 200, 300 oro

#### ⚔️ Barracón
- **Función**: Genera infantería automáticamente cada 10 segundos
- **Mejoras**: Más salud y unidades más fuertes
- **Costo**: 50, 100, 150 oro

#### 🏹 Torreta
- **Función**: Defensa estática que ataca unidades enemigas
- **Mejoras**: Más daño y alcance
- **Costo**: 75, 125, 175 oro

### Unidades

#### ⚔️ Infantería
- **Generación**: Automática desde barracones
- **Función**: Combate cuerpo a cuerpo
- **IA**: Ataca enemigos cercanos, se retira cuando salud baja

### Estrategias

#### Para el Jugador
1. **Inicio**: Mejora el barracón para más unidades
2. **Defensa**: Mejora torretas para proteger tu base
3. **Economía**: Mejora el centro urbano para más oro
4. **Timing**: Gasta oro eficientemente, no lo acumules

#### IA del Enemigo
- **Estrategias**: Agresiva, Defensiva, Balanceada
- **Adaptación**: Cambia estrategia según el estado del juego
- **Decisiones**: Mejora edificios cada 5 segundos

## 🚀 Instalación y Ejecución

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor web (funciona localmente)

### Pasos
1. Descarga o clona el proyecto
2. Abre `index.html` en tu navegador
3. ¡Disfruta del juego!

### Estructura del Proyecto
```
Battlefront/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos del juego
├── js/
│   ├── main.js         # Lógica principal y lobby
│   ├── game.js         # Motor del juego
│   ├── buildings.js    # Sistema de edificios
│   ├── units.js        # Sistema de unidades
│   └── ai.js           # Controlador de IA
├── prompt.md           # Especificaciones completas
└── README.md           # Este archivo
```

## 🎯 Próximas Fases

### Fase 1 - Multijugador Básico
- Sistema de lobby y matchmaking para humanos
- Mapa con 4 bases y 5 bonificaciones
- Modo Clásico (4 jugadores)

### Fase 2 - Gameplay Completo
- 5 naciones completas
- Sistema de heroes
- 15 bonificaciones
- Sistema de veteranía

### Fase 3 - Features Avanzadas
- Sistema de ranking/ELO
- Espectador en partidas
- Replay system
- Estadísticas detalladas

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **UI Framework**: Bootstrap 5
- **Notificaciones**: SweetAlert2
- **Gráficos**: Canvas API
- **IA**: Algoritmos de pathfinding y toma de decisiones

## 🎨 Características Técnicas

- **Game Loop**: 60 FPS
- **IA Adaptativa**: Cambia estrategia según situación
- **Sistema de Combate**: Automático con retirada inteligente
- **Efectos Visuales**: Animaciones de daño y mejora
- **Responsive**: Funciona en diferentes tamaños de pantalla

## **Principio de Responsabilidad Única**
Cada manager tiene una responsabilidad específica y bien definida:

- **GameManager**: Coordina todos los managers y maneja el ciclo de vida del juego
- **EconomyManager**: Gestiona el oro del jugador y la generación pasiva
- **BuildingManager**: Maneja la creación, mejora y vida de los edificios
- **UnitManager**: Controla la creación, movimiento y vida de las tropas
- **CombatManager**: Gestiona colisiones entre tropas y ataques a edificios
- **UIManager**: Maneja la interfaz visual (barras de vida, elementos UI)

## **Flujo de Dependencias**
```
GameManager
├── EconomyManager
├── BuildingManager (depende de EconomyManager)
├── UnitManager (depende de BuildingManager)
├── CombatManager (depende de UnitManager + BuildingManager)
└── UIManager (depende de BuildingManager + UnitManager)
```

## 🔧 Configuración

### **Constants.js**
Centraliza todas las configuraciones del juego:
- Dimensiones y colores del juego
- Configuración de edificios
- Configuración de unidades
- Colores y estilos de UI

### **Inicialización**
```javascript
// En pixiScene.js
gameManager = new GameManager();
gameManager.initialize();
```

## 🎮 Funcionalidades por Manager

### **EconomyManager**
- ✅ Generación pasiva de oro
- ✅ Cálculo de costos de mejora
- ✅ Gestión de compras
- ✅ Sincronización con UI

### **BuildingManager**
- ✅ Creación de edificios visuales
- ✅ Sistema de mejora de edificios
- ✅ Gestión de vida de edificios
- ✅ Botones contextuales de mejora

### **UnitManager**
- ✅ Generación automática de tropas
- ✅ Movimiento de unidades
- ✅ Barras de vida dinámicas
- ✅ Gestión de vida de tropas

### **CombatManager**
- ✅ Detección de colisiones
- ✅ Sistema de daño entre tropas
- ✅ Ataques a edificios
- ✅ Verificación de fin de partida

### **UIManager**
- ✅ Barras de vida de edificios
- ✅ Elementos visuales del juego
- ✅ Mensajes de fin de partida
- ✅ Actualización dinámica de UI

## 🚀 Ventajas de la Refactorización

1. **Mantenibilidad**: Código organizado por responsabilidades
2. **Escalabilidad**: Fácil agregar nuevas funcionalidades
3. **Testabilidad**: Cada manager puede ser probado independientemente
4. **Reutilización**: Managers pueden ser reutilizados en otros contextos
5. **Legibilidad**: Código más claro y fácil de entender

## 🔄 Ciclo de Vida del Juego

1. **Inicialización**: Se crean todos los managers en orden
2. **Game Loop**: CombatManager y UIManager se actualizan cada frame
3. **Fin de Partida**: GameManager maneja el estado final
4. **Limpieza**: Todos los managers se destruyen correctamente

## 📝 Convenciones

- **Nomenclatura**: PascalCase para clases, camelCase para métodos
- **Imports**: Usar imports ES6 con rutas relativas
- **Comentarios**: Documentar métodos públicos importantes
- **Error Handling**: Manejar errores en cada manager 

## 🤝 Contribuir

Este es un proyecto en desarrollo. Las contribuciones son bienvenidas:

1. Prueba el MVP y reporta bugs
2. Sugiere mejoras de gameplay
3. Contribuye código para las próximas fases

## 📝 Licencia

Proyecto educativo - Uso libre para aprendizaje y desarrollo.

---

**¡Disfruta comandando tu ejército en Battlefront!** ⚔️ 