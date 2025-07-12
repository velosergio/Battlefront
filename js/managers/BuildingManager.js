// Battlefront - Gestor de Edificios

import { BUILDING_CONFIG, BUILDING_TYPES, BASE_COORDS } from '../constants.js';

export class BuildingManager {
    constructor() {
        this.edificios = {};
        this.app = null;
        this.economyManager = null;
        this.onUpgradeCallback = null;
    }

    initialize(app, economyManager, onUpgradeCallback) {
        this.app = app;
        this.economyManager = economyManager;
        this.onUpgradeCallback = onUpgradeCallback;
        this.createBuildings();
        this.initializeBuildingHealth();
    }

    createBuildings() {
        // Crear edificios del jugador (izquierda)
        this.createEdificio(BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y, BUILDING_TYPES.CENTRO_URBANO, BUILDING_CONFIG.player_centro.color, 'player_centro');
        this.createEdificio(BASE_COORDS.BASE_MARGIN - BASE_COORDS.BARRACON_OFFSET_Y, BASE_COORDS.BASE_Y, BUILDING_TYPES.BARRACON, BUILDING_CONFIG.player_barracon.color, 'player_barracon');
        this.createEdificio(BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y - BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.player_torreta1.color, 'player_torreta1');
        this.createEdificio(BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y + BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.player_torreta2.color, 'player_torreta2');

        // Crear edificios de la IA (derecha)
        this.createEdificio(this.app.screen.width - BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y, BUILDING_TYPES.CENTRO_URBANO, BUILDING_CONFIG.ia_centro.color, 'ia_centro');
        this.createEdificio(this.app.screen.width - BASE_COORDS.BASE_MARGIN + BASE_COORDS.BARRACON_OFFSET_Y, BASE_COORDS.BASE_Y, BUILDING_TYPES.BARRACON, BUILDING_CONFIG.ia_barracon.color, 'ia_barracon');
        this.createEdificio(this.app.screen.width - BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y - BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.ia_torreta1.color, 'ia_torreta1');
        this.createEdificio(this.app.screen.width - BASE_COORDS.BASE_MARGIN, BASE_COORDS.BASE_Y + BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.ia_torreta2.color, 'ia_torreta2');
    }

    createEdificio(x, y, tipo, color, id) {
        // Crear configuración del edificio
        this.edificios[id] = { ...BUILDING_CONFIG[id] };

        // Crear forma visual
        let shape;
        if (tipo === BUILDING_TYPES.TORRETA) {
            shape = this.createTorretaShape(x, y, color);
        } else {
            shape = this.createRectangularShape(x, y, color);
        }

        shape.interactive = true;
        shape.buttonMode = true;
        shape.buildingType = tipo;
        shape.buildingId = id;
        this.app.stage.addChild(shape);

        // Crear etiqueta
        this.createBuildingLabel(x, y, tipo);

        // Evento para mostrar botones de mejora
        shape.on('pointerdown', () => this.mostrarBotonesMejora(x, y, tipo, id));

        return shape;
    }

    createTorretaShape(x, y, color) {
        const shape = new PIXI.Graphics();
        shape.beginFill(color);
        shape.lineStyle(3, 0x222222);
        shape.moveTo(x, y - 30);
        shape.lineTo(x + 30, y);
        shape.lineTo(x, y + 30);
        shape.lineTo(x - 30, y);
        shape.lineTo(x, y - 30);
        shape.endFill();
        return shape;
    }

    createRectangularShape(x, y, color) {
        const shape = new PIXI.Graphics();
        shape.beginFill(color);
        shape.lineStyle(3, 0x222222);
        shape.drawRect(x - 40, y - 30, 80, 60);
        shape.endFill();
        return shape;
    }

    createBuildingLabel(x, y, tipo) {
        const label = new PIXI.Text(tipo.toUpperCase(), {
            fontFamily: 'Arial',
            fontSize: 18,
            fill: 0x222222,
            fontWeight: 'bold',
            align: 'center'
        });
        label.anchor.set(0.5, 1);
        label.x = x;
        label.y = y - 38;
        this.app.stage.addChild(label);
    }

    mostrarBotonesMejora(x, y, tipo, id) {
        // Eliminar botones previos
        this.removeUpgradeButtons();

        const edificio = this.edificios[id];
        const nivel = edificio.nivel;
        const max = edificio.max;
        const costo = this.economyManager.costoMejora(edificio);

        // Crear botón de mejora
        const btn = this.createUpgradeButton(x, y, nivel, max, costo);
        const txt = this.createUpgradeButtonText(btn, nivel, max, costo);

        // Evento de mejora
        btn.on('pointerdown', () => this.handleUpgrade(id, nivel, max, costo, x, y, tipo));
    }

    removeUpgradeButtons() {
        for (let b of this.app.stage.children.filter(c => c.isUpgradeButton)) {
            this.app.stage.removeChild(b);
        }
    }

    createUpgradeButton(x, y, nivel, max, costo) {
        const btn = new PIXI.Graphics();
        btn.beginFill(nivel < max ? 0x222222 : 0x888888);
        btn.drawRoundedRect(0, 0, 120, 40, 8);
        btn.endFill();
        btn.x = x + 45;
        btn.y = y - 16;
        btn.interactive = nivel < max;
        btn.buttonMode = nivel < max;
        btn.isUpgradeButton = true;
        this.app.stage.addChild(btn);
        return btn;
    }

    createUpgradeButtonText(btn, nivel, max, costo) {
        let txtStr = nivel < max ? `Mejorar (Nv.${nivel}→${nivel+1})\n${costo} oro` : 'Nivel Máximo';
        const txt = new PIXI.Text(txtStr, {
            fontFamily: 'Arial', 
            fontSize: 15, 
            fill: 0xffffff, 
            fontWeight: 'bold', 
            align: 'center'
        });
        txt.anchor.set(0.5);
        txt.x = btn.x + 60;
        txt.y = btn.y + 20;
        txt.isUpgradeButton = true;
        this.app.stage.addChild(txt);
        return txt;
    }

    handleUpgrade(id, nivel, max, costo, x, y, tipo) {
        if (nivel < max && this.economyManager.spendOro(costo)) {
            this.edificios[id].nivel++;
            this.setVidaMaximaEdificio(id);
            if (this.onUpgradeCallback) {
                this.onUpgradeCallback(id);
            }
            this.mostrarBotonesMejora(x, y, tipo, id);
        } else if (nivel < max) {
            alert('No tienes suficiente oro');
        }
    }

    setVidaMaximaEdificio(id) {
        this.edificios[id].vida = this.edificios[id].maxVida = 100 * this.edificios[id].max;
        this.edificios[id].vida = this.edificios[id].maxVida;
    }

    initializeBuildingHealth() {
        for (const id in this.edificios) {
            this.setVidaMaximaEdificio(id);
        }
    }

    getEdificio(id) {
        return this.edificios[id];
    }

    getAllEdificios() {
        return this.edificios;
    }

    damageEdificio(id, damage) {
        if (this.edificios[id]) {
            this.edificios[id].vida -= damage;
            if (this.edificios[id].vida < 0) {
                this.edificios[id].vida = 0;
            }
        }
    }

    isEdificioDestroyed(id) {
        return this.edificios[id] && this.edificios[id].vida <= 0;
    }
} 