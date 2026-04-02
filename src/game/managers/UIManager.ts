import * as PIXI from 'pixi.js';
import { BASE_COORDS, COLORS, UI_CONFIG, type BuildingId } from '../constants';
import type { BuildingManager } from './BuildingManager';
import type { UnitManager } from './UnitManager';

export class UIManager {
  private app: PIXI.Application | null = null;
  private buildingManager: BuildingManager | null = null;
  private unitManager: UnitManager | null = null;
  private healthBarLayer: PIXI.Graphics | null = null;

  initialize(app: PIXI.Application, buildingManager: BuildingManager, unitManager: UnitManager): void {
    this.app = app;
    this.buildingManager = buildingManager;
    this.unitManager = unitManager;
    this.createStaticDecor();
    this.healthBarLayer = new PIXI.Graphics();
    this.app.stage.addChild(this.healthBarLayer);
  }

  private createStaticDecor(): void {
    if (!this.app) return;
    const linea = new PIXI.Graphics();
    linea.lineStyle(4, 0x222222, 0.3);
    linea.moveTo(this.app.screen.width / 2, 0);
    linea.lineTo(this.app.screen.width / 2, this.app.screen.height);
    this.app.stage.addChild(linea);

    const ayuda = new PIXI.Text('Base jugador (izq) vs IA (der)', {
      fontFamily: 'Arial',
      fontSize: 16,
      fill: 0xffffff,
      align: 'center',
    });
    ayuda.anchor.set(0.5, 0);
    ayuda.x = this.app.screen.width / 2;
    ayuda.y = 10;
    this.app.stage.addChild(ayuda);
  }

  updateHealthBars(): void {
    if (!this.healthBarLayer || !this.buildingManager || !this.app || !this.unitManager) return;

    this.healthBarLayer.clear();
    const edificios = this.buildingManager.getAllEdificios();
    for (const id of Object.keys(edificios) as BuildingId[]) {
      const edificio = edificios[id];
      if (!edificio) continue;
      const pos = this.getBuildingPosition(id);
      this.drawBuildingBarOnLayer(this.healthBarLayer, pos.x, pos.y, edificio.vida, edificio.maxVida);
    }

    const last = this.app.stage.children.length - 1;
    const idx = this.app.stage.getChildIndex(this.healthBarLayer);
    if (idx < last) {
      this.app.stage.setChildIndex(this.healthBarLayer, last);
    }

    this.unitManager.updateUnits();
  }

  private getBuildingPosition(id: BuildingId): { x: number; y: number } {
    if (!this.app) return { x: 0, y: 0 };
    const w = this.app.screen.width;
    const m = BASE_COORDS.BASE_MARGIN;
    const y = BASE_COORDS.BASE_Y;

    if (id.startsWith('player')) {
      if (id.includes('centro')) return { x: m, y };
      if (id.includes('barracon')) return { x: m - BASE_COORDS.BARRACON_OFFSET_Y, y };
      if (id.includes('torreta1')) return { x: m, y: y - BASE_COORDS.TORRETA_OFFSET_Y };
      if (id.includes('torreta2')) return { x: m, y: y + BASE_COORDS.TORRETA_OFFSET_Y };
    } else {
      if (id.includes('centro')) return { x: w - m, y };
      if (id.includes('barracon')) return { x: w - m + BASE_COORDS.BARRACON_OFFSET_Y, y };
      if (id.includes('torreta1')) return { x: w - m, y: y - BASE_COORDS.TORRETA_OFFSET_Y };
      if (id.includes('torreta2')) return { x: w - m, y: y + BASE_COORDS.TORRETA_OFFSET_Y };
    }
    return { x: 0, y: 0 };
  }

  private drawBuildingBarOnLayer(
    g: PIXI.Graphics,
    x: number,
    y: number,
    vida: number,
    maxVida: number
  ): void {
    const ancho = UI_CONFIG.HEALTH_BAR_WIDTH;
    const alto = UI_CONFIG.HEALTH_BAR_HEIGHT;
    const barX = x - ancho / 2;
    const barY = y - UI_CONFIG.HEALTH_BAR_OFFSET_Y;
    const pct = maxVida > 0 ? vida / maxVida : 0;
    const color = this.getHealthColor(pct);

    g.beginFill(0x222222);
    g.drawRect(barX, barY, ancho, alto);
    g.endFill();

    g.beginFill(color);
    g.drawRect(barX, barY, ancho * pct, alto);
    g.endFill();

    g.lineStyle(1, 0xffffff);
    g.drawRect(barX, barY, ancho, alto);
  }

  private getHealthColor(percentage: number): number {
    if (percentage > 0.5) return COLORS.HEALTH_GOOD;
    if (percentage > 0.25) return COLORS.HEALTH_WARNING;
    return COLORS.HEALTH_DANGER;
  }
}
