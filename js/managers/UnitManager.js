// Battlefront - Gestor de Unidades

import { UNIT_CONFIG, COLORS, BASE_COORDS } from '../constants.js';

export class UnitManager {
    constructor() {
        this.tropas = [];
        this.app = null;
        this.buildingManager = null;
        this.unitInterval = null;
    }

    initialize(app, buildingManager) {
        this.app = app;
        this.buildingManager = buildingManager;
        this.startUnitGeneration();
    }

    startUnitGeneration() {
        this.unitInterval = setInterval(() => {
            this.createTropa('player');
            this.createTropa('ia');
        }, UNIT_CONFIG.TIEMPO_GENERACION);
    }

    createTropa(owner) {
        const coords = this.getUnitCoordinates(owner);
        const start = coords.barracon;
        const end = coords.objetivo;

        // Calcular daño según nivel del barracón
        const barraconId = owner === 'player' ? 'player_barracon' : 'ia_barracon';
        const nivelBarracon = this.buildingManager.getEdificio(barraconId).nivel;
        const daño = UNIT_CONFIG.DAÑO_BASE + (nivelBarracon - 1) * UNIT_CONFIG.DAÑO_INCREMENTO;

        // Crear sprite de la tropa
        const circle = this.createUnitSprite(owner, start);
        
        // Crear texto de la unidad
        this.createUnitLabel(circle);

        // Crear barra de vida
        const barraVida = this.createHealthBar(circle);
        
        // Función para actualizar barra de vida
        const actualizarBarraVida = () => this.updateUnitHealthBar(barraVida, tropa.vida, tropa.vidaMax);

        // Agregar a la lista de tropas
        const tropa = {
            owner,
            sprite: circle,
            objetivo: end,
            daño,
            vida: UNIT_CONFIG.VIDA_MAX,
            vidaMax: UNIT_CONFIG.VIDA_MAX,
            actualizarBarraVida: () => actualizarBarraVida(),
            barraVida
        };

        this.tropas.push(tropa);
        return tropa;
    }

    getUnitCoordinates(owner) {
        return {
            player: {
                barracon: { x: BASE_COORDS.BASE_MARGIN - BASE_COORDS.BARRACON_OFFSET_Y, y: BASE_COORDS.BASE_Y },
                objetivo: { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y }
            },
            ia: {
                barracon: { x: this.app.screen.width - BASE_COORDS.BASE_MARGIN + BASE_COORDS.BARRACON_OFFSET_Y, y: BASE_COORDS.BASE_Y },
                objetivo: { x: BASE_COORDS.BASE_MARGIN, y: BASE_COORDS.BASE_Y }
            }
        }[owner];
    }

    createUnitSprite(owner, start) {
        const circle = new PIXI.Graphics();
        circle.beginFill(owner === 'player' ? COLORS.PLAYER_UNIT : COLORS.IA_UNIT);
        circle.lineStyle(2, 0x222222);
        circle.drawCircle(0, 0, UNIT_CONFIG.RADIO);
        circle.endFill();
        circle.x = start.x;
        circle.y = start.y;
        this.app.stage.addChild(circle);
        return circle;
    }

    createUnitLabel(circle) {
        const txt = new PIXI.Text('INF', {
            fontFamily: 'Arial',
            fontSize: 13,
            fill: 0xffffff,
            fontWeight: 'bold'
        });
        txt.anchor.set(0.5);
        txt.x = 0;
        txt.y = 0;
        circle.addChild(txt);
    }

    createHealthBar(circle) {
        const barraVida = new PIXI.Graphics();
        barraVida.y = -UNIT_CONFIG.RADIO - 8;
        circle.addChild(barraVida);
        return barraVida;
    }

    updateUnitHealthBar(barraVida, vida, vidaMax) {
        barraVida.clear();
        
        // Fondo
        barraVida.beginFill(0x222222);
        barraVida.drawRect(-16, 0, 32, 5);
        barraVida.endFill();
        
        // Vida
        const pct = vida / vidaMax;
        const color = pct > 0.5 ? COLORS.HEALTH_GOOD : pct > 0.25 ? COLORS.HEALTH_WARNING : COLORS.HEALTH_DANGER;
        barraVida.beginFill(color);
        barraVida.drawRect(-16, 0, 32 * pct, 5);
        barraVida.endFill();
        
        // Borde
        barraVida.lineStyle(1, 0xffffff);
        barraVida.drawRect(-16, 0, 32, 5);
    }

    updateUnits() {
        this.tropas.forEach(tropa => {
            if (tropa.actualizarBarraVida) {
                tropa.actualizarBarraVida();
            }
        });
    }

    moveUnit(tropa) {
        const dx = tropa.objetivo.x - tropa.sprite.x;
        const dy = tropa.objetivo.y - tropa.sprite.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
            tropa.sprite.x += (dx / dist) * UNIT_CONFIG.VELOCIDAD;
            tropa.sprite.y += (dy / dist) * UNIT_CONFIG.VELOCIDAD;
        }
    }

    damageUnit(tropa, damage) {
        tropa.vida -= damage;
        if (tropa.vida < 0) tropa.vida = 0;
    }

    removeUnit(tropa) {
        if (tropa.sprite.parent) {
            this.app.stage.removeChild(tropa.sprite);
        }
        const index = this.tropas.indexOf(tropa);
        if (index > -1) {
            this.tropas.splice(index, 1);
        }
    }

    getTropas() {
        return this.tropas;
    }

    getTropasByOwner(owner) {
        return this.tropas.filter(tropa => tropa.owner === owner);
    }

    flashUnit(tropa) {
        tropa.sprite.tint = COLORS.ATTACK_FLASH;
        setTimeout(() => {
            tropa.sprite.tint = 0xffffff;
        }, 300);
    }

    destroy() {
        if (this.unitInterval) {
            clearInterval(this.unitInterval);
        }
    }
} 