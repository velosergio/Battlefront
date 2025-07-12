// Battlefront - Gestor de Combate

import { UNIT_CONFIG, BASE_COORDS } from '../constants.js';

export class CombatManager {
    constructor() {
        this.app = null;
        this.unitManager = null;
        this.buildingManager = null;
        this.gameManager = null;
    }

    initialize(app, unitManager, buildingManager, gameManager) {
        this.app = app;
        this.unitManager = unitManager;
        this.buildingManager = buildingManager;
        this.gameManager = gameManager;
    }

    update() {
        this.handleUnitCollisions();
        this.handleBuildingAttacks();
    }

    handleUnitCollisions() {
        const tropas = this.unitManager.getTropas();
        
        for (let i = tropas.length - 1; i >= 0; i--) {
            for (let j = i - 1; j >= 0; j--) {
                if (tropas[i] && tropas[j] && tropas[i].owner !== tropas[j].owner) {
                    if (this.checkCollision(tropas[i], tropas[j])) {
                        this.handleUnitCombat(tropas[i], tropas[j]);
                    }
                }
            }
        }
    }

    checkCollision(tropa1, tropa2) {
        const dx = tropa1.sprite.x - tropa2.sprite.x;
        const dy = tropa1.sprite.y - tropa2.sprite.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < UNIT_CONFIG.RADIO * 2;
    }

    handleUnitCombat(tropa1, tropa2) {
        // Hacer daño mutuo
        this.unitManager.damageUnit(tropa1, tropa2.daño);
        this.unitManager.damageUnit(tropa2, tropa1.daño);
        
        // Eliminar tropas si mueren
        if (tropa1.vida <= 0) {
            this.unitManager.removeUnit(tropa1);
        }
        if (tropa2.vida <= 0) {
            this.unitManager.removeUnit(tropa2);
        }
    }

    handleBuildingAttacks() {
        const tropas = this.unitManager.getTropas();
        
        for (let i = tropas.length - 1; i >= 0; i--) {
            const tropa = tropas[i];
            
            if (this.isUnitAtTarget(tropa)) {
                this.handleBuildingAttack(tropa);
            } else {
                this.unitManager.moveUnit(tropa);
            }
        }
    }

    isUnitAtTarget(tropa) {
        const objetivoPos = this.getTargetPosition(tropa.owner);
        return Math.abs(tropa.sprite.x - objetivoPos.x) < UNIT_CONFIG.RADIO + 30 && 
               Math.abs(tropa.sprite.y - objetivoPos.y) < UNIT_CONFIG.RADIO + 30;
    }

    getTargetPosition(owner) {
        return owner === 'player' 
            ? { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y }
            : { x: BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y };
    }

    handleBuildingAttack(tropa) {
        const objetivoId = tropa.owner === 'player' ? 'ia_centro' : 'player_centro';
        const objetivo = this.buildingManager.getEdificio(objetivoId);
        
        if (!objetivo) return;

        // Hacer daño al edificio
        this.buildingManager.damageEdificio(objetivoId, tropa.daño);
        
        // La tropa recibe daño reflejado
        this.unitManager.damageUnit(tropa, UNIT_CONFIG.DAÑO_REFLETADO);
        
        // Efecto visual de ataque
        this.unitManager.flashUnit(tropa);
        
        // Eliminar tropa si muere
        if (tropa.vida <= 0) {
            this.unitManager.removeUnit(tropa);
        }
        
        // Verificar fin de partida
        if (this.buildingManager.isEdificioDestroyed(objetivoId)) {
            this.gameManager.endGame(tropa.owner === 'player' ? 'victory' : 'defeat');
        }
    }
} 