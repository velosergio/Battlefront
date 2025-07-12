// Battlefront - Gestor Principal del Juego

import { GAME_CONFIG } from '../constants.js';
import { EconomyManager } from './EconomyManager.js';
import { BuildingManager } from './BuildingManager.js';
import { UnitManager } from './UnitManager.js';
import { CombatManager } from './CombatManager.js';
import { UIManager } from './UIManager.js';

export class GameManager {
    constructor() {
        this.app = null;
        this.economyManager = null;
        this.buildingManager = null;
        this.unitManager = null;
        this.combatManager = null;
        this.uiManager = null;
        this.gameEnded = false;
    }

    initialize() {
        this.createPixiApp();
        this.initializeManagers();
        this.setupGameLoop();
    }

    createPixiApp() {
        this.app = new PIXI.Application({
            width: GAME_CONFIG.WIDTH,
            height: GAME_CONFIG.HEIGHT,
            backgroundColor: GAME_CONFIG.BACKGROUND_COLOR,
            antialias: GAME_CONFIG.ANTIALIAS
        });
        document.getElementById('pixi-container').appendChild(this.app.view);
    }

    initializeManagers() {
        // Crear managers
        this.economyManager = new EconomyManager();
        this.buildingManager = new BuildingManager();
        this.unitManager = new UnitManager();
        this.combatManager = new CombatManager();
        this.uiManager = new UIManager();

        // Inicializar en orden de dependencias
        this.buildingManager.initialize(this.app, this.economyManager, this.handleBuildingUpgrade.bind(this));
        this.economyManager.initialize(this.app, this.buildingManager);
        this.unitManager.initialize(this.app, this.buildingManager);
        this.combatManager.initialize(this.app, this.unitManager, this.buildingManager, this);
        this.uiManager.initialize(this.app, this.buildingManager, this.unitManager);
    }

    setupGameLoop() {
        this.app.ticker.add(() => {
            if (this.gameEnded) return;
            
            this.combatManager.update();
            this.uiManager.updateHealthBars();
        });
    }

    handleBuildingUpgrade(buildingId) {
        // Callback cuando se mejora un edificio
        console.log(`Edificio ${buildingId} mejorado`);
    }

    endGame(result) {
        if (this.gameEnded) return;
        
        this.gameEnded = true;
        
        const message = result === 'victory' 
            ? '¡Victoria! Has destruido la base enemiga'
            : '¡Derrota! Tu base ha sido destruida';
            
        this.uiManager.showGameEndMessage(message);
    }

    destroy() {
        if (this.economyManager) this.economyManager.destroy();
        if (this.unitManager) this.unitManager.destroy();
        
        if (this.app) {
            this.app.destroy(true);
        }
    }
} 