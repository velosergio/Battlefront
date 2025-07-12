// Battlefront - Gestor de Interfaz de Usuario

import { UI_CONFIG, COLORS, BASE_COORDS } from '../constants.js';

export class UIManager {
    constructor() {
        this.app = null;
        this.buildingManager = null;
        this.unitManager = null;
    }

    initialize(app, buildingManager, unitManager) {
        this.app = app;
        this.buildingManager = buildingManager;
        this.unitManager = unitManager;
        this.createUIElements();
    }

    createUIElements() {
        this.createCenterLine();
        this.createHelpText();
    }

    createCenterLine() {
        const linea = new PIXI.Graphics();
        linea.lineStyle(4, 0x222222, 0.3);
        linea.moveTo(this.app.screen.width / 2, 0);
        linea.lineTo(this.app.screen.width / 2, this.app.screen.height);
        this.app.stage.addChild(linea);
    }

    createHelpText() {
        const ayuda = new PIXI.Text('MVP Visual: Base Jugador (izq) vs IA (der)', {
            fontFamily: 'Arial',
            fontSize: 16,
            fill: 0xffffff,
            align: 'center'
        });
        ayuda.anchor.set(0.5, 0);
        ayuda.x = this.app.screen.width / 2;
        ayuda.y = 10;
        this.app.stage.addChild(ayuda);
    }

    updateHealthBars() {
        this.clearHealthBars();
        this.drawBuildingHealthBars();
        this.updateUnitHealthBars();
    }

    clearHealthBars() {
        for (let c of this.app.stage.children.filter(c => c.isHealthBar)) {
            this.app.stage.removeChild(c);
        }
    }

    drawBuildingHealthBars() {
        const edificios = this.buildingManager.getAllEdificios();
        
        for (const id in edificios) {
            const edificio = edificios[id];
            const pos = this.getBuildingPosition(id);
            this.drawHealthBar(pos.x, pos.y, edificio.vida, edificio.maxVida);
        }
    }

    getBuildingPosition(id) {
        if (id.startsWith('player')) {
            if (id.includes('centro')) return { x: BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y };
            if (id.includes('barracon')) return { x: BASE_COORDS.BASE_MARGIN - BASE_COORDS.BARRACON_OFFSET_Y, y: BASE_COORDS.BASE_Y };
            if (id.includes('torreta1')) return { x: BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y - BASE_COORDS.TORRETA_OFFSET_Y };
            if (id.includes('torreta2')) return { x: BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y + BASE_COORDS.TORRETA_OFFSET_Y };
        } else {
            if (id.includes('centro')) return { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y };
            if (id.includes('barracon')) return { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN + BASE_COORDS.BARRACON_OFFSET_Y, y: BASE_COORDS.BASE_Y };
            if (id.includes('torreta1')) return { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y - BASE_COORDS.TORRETA_OFFSET_Y };
            if (id.includes('torreta2')) return { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y + BASE_COORDS.TORRETA_OFFSET_Y };
        }
        return { x: 0, y: 0 };
    }

    drawHealthBar(x, y, vida, maxVida) {
        const ancho = UI_CONFIG.HEALTH_BAR_WIDTH;
        const alto = UI_CONFIG.HEALTH_BAR_HEIGHT;
        const barX = x - ancho / 2;
        const barY = y - UI_CONFIG.HEALTH_BAR_OFFSET_Y;
        const pct = vida / maxVida;
        const color = this.getHealthColor(pct);

        // Fondo
        const fondo = new PIXI.Graphics();
        fondo.beginFill(0x222222);
        fondo.drawRect(barX, barY, ancho, alto);
        fondo.endFill();
        this.app.stage.addChild(fondo);

        // Vida
        const barra = new PIXI.Graphics();
        barra.beginFill(color);
        barra.drawRect(barX, barY, ancho * pct, alto);
        barra.endFill();
        this.app.stage.addChild(barra);

        // Borde
        const borde = new PIXI.Graphics();
        borde.lineStyle(1, 0xffffff);
        borde.drawRect(barX, barY, ancho, alto);
        this.app.stage.addChild(borde);

        // Marcar para limpiar después
        fondo.isHealthBar = barra.isHealthBar = borde.isHealthBar = true;
    }

    getHealthColor(percentage) {
        if (percentage > 0.5) return COLORS.HEALTH_GOOD;
        if (percentage > 0.25) return COLORS.HEALTH_WARNING;
        return COLORS.HEALTH_DANGER;
    }

    updateUnitHealthBars() {
        this.unitManager.updateUnits();
    }

    showGameEndMessage(text) {
        const overlay = new PIXI.Graphics();
        overlay.beginFill(0x000000, 0.7);
        overlay.drawRect(0, 0, this.app.screen.width, this.app.screen.height);
        overlay.endFill();
        this.app.stage.addChild(overlay);

        const msg = new PIXI.Text(text, {
            fontFamily: 'Arial',
            fontSize: 40,
            fill: 0xffffff,
            fontWeight: 'bold',
            align: 'center'
        });
        msg.anchor.set(0.5);
        msg.x = this.app.screen.width / 2;
        msg.y = this.app.screen.height / 2;
        this.app.stage.addChild(msg);
    }
} 