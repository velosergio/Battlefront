import * as PIXI from 'pixi.js';
import { BASE_COORDS, COLORS, UNIT_CONFIG, type BuildingId } from '../constants';
import type { BuildingManager } from './BuildingManager';

export type UnitOwner = 'player' | 'ia';

export interface Tropa {
  owner: UnitOwner;
  sprite: PIXI.Graphics;
  objetivo: { x: number; y: number };
  daño: number;
  vida: number;
  vidaMax: number;
  actualizarBarraVida: () => void;
  barraVida: PIXI.Graphics;
}

export class UnitManager {
  private tropas: Tropa[] = [];
  private app: PIXI.Application | null = null;
  private buildingManager: BuildingManager | null = null;
  private unitInterval: ReturnType<typeof setInterval> | null = null;

  initialize(app: PIXI.Application, buildingManager: BuildingManager): void {
    this.app = app;
    this.buildingManager = buildingManager;
    this.startUnitGeneration();
  }

  private startUnitGeneration(): void {
    this.unitInterval = setInterval(() => {
      this.createTropa('player');
      this.createTropa('ia');
    }, UNIT_CONFIG.TIEMPO_GENERACION);
  }

  private createTropa(owner: UnitOwner): void {
    if (!this.app || !this.buildingManager) return;
    const coords = this.getUnitCoordinates(owner);
    const start = coords.barracon;
    const end = coords.objetivo;

    const barraconId: BuildingId = owner === 'player' ? 'player_barracon' : 'ia_barracon';
    const barracon = this.buildingManager.getEdificio(barraconId);
    const nivelBarracon = barracon?.nivel ?? 1;
    const daño = UNIT_CONFIG.DAÑO_BASE + (nivelBarracon - 1) * UNIT_CONFIG.DAÑO_INCREMENTO;

    const circle = this.createUnitSprite(owner, start);
    this.createUnitLabel(circle);
    const barraVida = this.createHealthBar(circle);

    const tropa: Tropa = {
      owner,
      sprite: circle,
      objetivo: end,
      daño,
      vida: UNIT_CONFIG.VIDA_MAX,
      vidaMax: UNIT_CONFIG.VIDA_MAX,
      actualizarBarraVida: () => this.updateUnitHealthBar(barraVida, tropa.vida, tropa.vidaMax),
      barraVida,
    };

    this.tropas.push(tropa);
  }

  private getUnitCoordinates(owner: UnitOwner): {
    barracon: { x: number; y: number };
    objetivo: { x: number; y: number };
  } {
    if (!this.app) {
      return {
        barracon: { x: 0, y: 0 },
        objetivo: { x: 0, y: 0 },
      };
    }
    const w = this.app.screen.width;
    const m = BASE_COORDS.BASE_MARGIN;
    const y = BASE_COORDS.BASE_Y;
    if (owner === 'player') {
      return {
        barracon: { x: m - BASE_COORDS.BARRACON_OFFSET_Y, y },
        objetivo: { x: w - m, y },
      };
    }
    return {
      barracon: { x: w - m + BASE_COORDS.BARRACON_OFFSET_Y, y },
      objetivo: { x: m, y },
    };
  }

  private createUnitSprite(owner: UnitOwner, start: { x: number; y: number }): PIXI.Graphics {
    if (!this.app) throw new Error('App not initialized');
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

  private createUnitLabel(circle: PIXI.Graphics): void {
    const txt = new PIXI.Text('INF', {
      fontFamily: 'Arial',
      fontSize: 13,
      fill: 0xffffff,
      fontWeight: 'bold',
    });
    txt.anchor.set(0.5);
    txt.x = 0;
    txt.y = 0;
    circle.addChild(txt);
  }

  private createHealthBar(circle: PIXI.Graphics): PIXI.Graphics {
    const barraVida = new PIXI.Graphics();
    barraVida.y = -UNIT_CONFIG.RADIO - 8;
    circle.addChild(barraVida);
    return barraVida;
  }

  private updateUnitHealthBar(barraVida: PIXI.Graphics, vida: number, vidaMax: number): void {
    barraVida.clear();
    barraVida.beginFill(0x222222);
    barraVida.drawRect(-16, 0, 32, 5);
    barraVida.endFill();

    const pct = vida / vidaMax;
    const color =
      pct > 0.5 ? COLORS.HEALTH_GOOD : pct > 0.25 ? COLORS.HEALTH_WARNING : COLORS.HEALTH_DANGER;
    barraVida.beginFill(color);
    barraVida.drawRect(-16, 0, 32 * pct, 5);
    barraVida.endFill();

    barraVida.lineStyle(1, 0xffffff);
    barraVida.drawRect(-16, 0, 32, 5);
  }

  updateUnits(): void {
    for (const tropa of this.tropas) {
      tropa.actualizarBarraVida();
    }
  }

  moveUnit(tropa: Tropa): void {
    const dx = tropa.objetivo.x - tropa.sprite.x;
    const dy = tropa.objetivo.y - tropa.sprite.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 0) {
      tropa.sprite.x += (dx / dist) * UNIT_CONFIG.VELOCIDAD;
      tropa.sprite.y += (dy / dist) * UNIT_CONFIG.VELOCIDAD;
    }
  }

  damageUnit(tropa: Tropa, damage: number): void {
    tropa.vida -= damage;
    if (tropa.vida < 0) tropa.vida = 0;
  }

  removeUnit(tropa: Tropa): void {
    if (tropa.sprite.parent) {
      tropa.sprite.parent.removeChild(tropa.sprite);
    }
    const index = this.tropas.indexOf(tropa);
    if (index > -1) this.tropas.splice(index, 1);
  }

  getTropas(): Tropa[] {
    return this.tropas;
  }

  flashUnit(tropa: Tropa): void {
    tropa.sprite.tint = COLORS.ATTACK_FLASH;
    setTimeout(() => {
      tropa.sprite.tint = 0xffffff;
    }, 300);
  }

  destroy(): void {
    if (this.unitInterval) {
      clearInterval(this.unitInterval);
      this.unitInterval = null;
    }
  }
}
