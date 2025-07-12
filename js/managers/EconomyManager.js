// Battlefront - Gestor de Economía

import { BUILDING_CONFIG } from '../constants.js';

export class EconomyManager {
    constructor() {
        this.oroJugador = 100;
        this.edificios = null;
        this.oroText = null;
        this.goldInterval = null;
    }

    initialize(app, buildingManager) {
        this.buildingManager = buildingManager;
        this.createOroUI(app);
        this.startGoldGeneration();
    }

    createOroUI(app) {
        this.oroText = new PIXI.Text('Oro: ' + this.oroJugador, {
            fontFamily: 'Arial', 
            fontSize: 18, 
            fill: 0xffffff, 
            fontWeight: 'bold'
        });
        this.oroText.anchor = { x: 1, y: 0 };
        this.oroText.x = app.screen.width - 20;
        this.oroText.y = 10;
        app.stage.addChild(this.oroText);
    }

    costoMejora(edificio) {
        return edificio.base * Math.pow(2, edificio.nivel - 1);
    }

    actualizarOroUI() {
        this.oroText.text = 'Oro: ' + this.oroJugador;
        const goldDisplay = document.getElementById('gold-display');
        if (goldDisplay) goldDisplay.textContent = this.oroJugador;
    }

    oroPorSegundoCentro() {
        const edificio = this.buildingManager.getEdificio('player_centro');
        if (!edificio) return 5;
        
        const nivel = edificio.nivel;
        if (nivel === 1) return 5;
        if (nivel === 2) return 10;
        if (nivel === 3) return 20;
        return 5;
    }

    startGoldGeneration() {
        this.goldInterval = setInterval(() => {
            this.oroJugador += this.oroPorSegundoCentro();
            this.actualizarOroUI();
        }, 1000);
    }

    canAfford(costo) {
        return this.oroJugador >= costo;
    }

    spendOro(cantidad) {
        if (this.canAfford(cantidad)) {
            this.oroJugador -= cantidad;
            this.actualizarOroUI();
            return true;
        }
        return false;
    }

    getOro() {
        return this.oroJugador;
    }

    destroy() {
        if (this.goldInterval) {
            clearInterval(this.goldInterval);
        }
    }
} 