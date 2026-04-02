import * as PIXI from 'pixi.js';
import {
  BASE_COORDS,
  BUILDING_CONFIG,
  BUILDING_TYPES,
  type BuildingId,
} from '../constants';
import type { EconomyManager } from './EconomyManager';

export type BuildingState = (typeof BUILDING_CONFIG)[BuildingId] & {
  vida: number;
  maxVida: number;
};

const isUpgradeButton = (c: PIXI.Container): boolean =>
  'isUpgradeButton' in c && (c as { isUpgradeButton?: boolean }).isUpgradeButton === true;

export class BuildingManager {
  private edificios: Partial<Record<BuildingId, BuildingState>> = {};
  private app: PIXI.Application | null = null;
  private economyManager: EconomyManager | null = null;
  private onUpgradeCallback: ((id: BuildingId) => void) | null = null;
  private onInsufficientGold: (() => void) | null = null;

  initialize(
    app: PIXI.Application,
    economyManager: EconomyManager,
    onUpgradeCallback: (id: BuildingId) => void,
    onInsufficientGold?: () => void
  ): void {
    this.app = app;
    this.economyManager = economyManager;
    this.onUpgradeCallback = onUpgradeCallback;
    this.onInsufficientGold = onInsufficientGold ?? null;
    this.createBuildings();
    this.initializeBuildingHealth();
  }

  private createBuildings(): void {
    if (!this.app) return;
    const w = this.app.screen.width;
    const m = BASE_COORDS.BASE_MARGIN;
    const y = BASE_COORDS.BASE_Y;

    this.createEdificio(m, y, BUILDING_TYPES.CENTRO_URBANO, BUILDING_CONFIG.player_centro.color, 'player_centro');
    this.createEdificio(
      m - BASE_COORDS.BARRACON_OFFSET_Y,
      y,
      BUILDING_TYPES.BARRACON,
      BUILDING_CONFIG.player_barracon.color,
      'player_barracon'
    );
    this.createEdificio(m, y - BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.player_torreta1.color, 'player_torreta1');
    this.createEdificio(m, y + BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.player_torreta2.color, 'player_torreta2');

    this.createEdificio(w - m, y, BUILDING_TYPES.CENTRO_URBANO, BUILDING_CONFIG.ia_centro.color, 'ia_centro');
    this.createEdificio(
      w - m + BASE_COORDS.BARRACON_OFFSET_Y,
      y,
      BUILDING_TYPES.BARRACON,
      BUILDING_CONFIG.ia_barracon.color,
      'ia_barracon'
    );
    this.createEdificio(w - m, y - BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.ia_torreta1.color, 'ia_torreta1');
    this.createEdificio(w - m, y + BASE_COORDS.TORRETA_OFFSET_Y, BUILDING_TYPES.TORRETA, BUILDING_CONFIG.ia_torreta2.color, 'ia_torreta2');
  }

  private createEdificio(
    x: number,
    y: number,
    tipo: string,
    color: number,
    id: BuildingId
  ): PIXI.Graphics {
    if (!this.app) throw new Error('App not initialized');

    this.edificios[id] = { ...BUILDING_CONFIG[id] } as BuildingState;

    const shape =
      tipo === BUILDING_TYPES.TORRETA ? this.createTorretaShape(x, y, color) : this.createRectangularShape(x, y, color);

    shape.eventMode = 'static';
    shape.cursor = 'pointer';
    (shape as PIXI.Graphics & { buildingType?: string; buildingId?: BuildingId }).buildingType = tipo;
    (shape as PIXI.Graphics & { buildingId?: BuildingId }).buildingId = id;
    this.app.stage.addChild(shape);

    this.createBuildingLabel(x, y, tipo);

    shape.on('pointerdown', () => this.mostrarBotonesMejora(x, y, tipo, id));

    return shape;
  }

  private createTorretaShape(x: number, y: number, color: number): PIXI.Graphics {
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

  private createRectangularShape(x: number, y: number, color: number): PIXI.Graphics {
    const shape = new PIXI.Graphics();
    shape.beginFill(color);
    shape.lineStyle(3, 0x222222);
    shape.drawRect(x - 40, y - 30, 80, 60);
    shape.endFill();
    return shape;
  }

  private createBuildingLabel(x: number, y: number, tipo: string): void {
    if (!this.app) return;
    const label = new PIXI.Text(tipo.toUpperCase(), {
      fontFamily: 'Arial',
      fontSize: 18,
      fill: 0x222222,
      fontWeight: 'bold',
      align: 'center',
    });
    label.anchor.set(0.5, 1);
    label.x = x;
    label.y = y - 38;
    this.app.stage.addChild(label);
  }

  private mostrarBotonesMejora(x: number, y: number, tipo: string, id: BuildingId): void {
    if (!this.economyManager || !this.app) return;
    this.removeUpgradeButtons();

    const edificio = this.edificios[id];
    if (!edificio) return;

    const nivel = edificio.nivel;
    const max = edificio.max;
    const costo = this.economyManager.costoMejora(edificio);

    const btn = this.createUpgradeButton(x, y, nivel, max, costo);
    this.createUpgradeButtonText(btn, nivel, max, costo);

    btn.on('pointerdown', () => this.handleUpgrade(id, nivel, max, costo, x, y, tipo));
  }

  private removeUpgradeButtons(): void {
    if (!this.app) return;
    const toRemove = this.app.stage.children.filter(isUpgradeButton);
    for (const b of toRemove) {
      this.app.stage.removeChild(b);
    }
  }

  private createUpgradeButton(x: number, y: number, nivel: number, max: number, _costo: number): PIXI.Graphics {
    if (!this.app) throw new Error('App not initialized');
    const btn = new PIXI.Graphics();
    btn.beginFill(nivel < max ? 0x222222 : 0x888888);
    btn.drawRoundedRect(0, 0, 120, 40, 8);
    btn.endFill();
    btn.x = x + 45;
    btn.y = y - 16;
    btn.eventMode = nivel < max ? 'static' : 'auto';
    btn.cursor = nivel < max ? 'pointer' : 'default';
    (btn as PIXI.Graphics & { isUpgradeButton?: boolean }).isUpgradeButton = true;
    this.app.stage.addChild(btn);
    return btn;
  }

  private createUpgradeButtonText(btn: PIXI.Graphics, nivel: number, max: number, costo: number): PIXI.Text {
    if (!this.app) throw new Error('App not initialized');
    const txtStr = nivel < max ? `Mejorar (Nv.${nivel}→${nivel + 1})\n${costo} oro` : 'Nivel Máximo';
    const txt = new PIXI.Text(txtStr, {
      fontFamily: 'Arial',
      fontSize: 15,
      fill: 0xffffff,
      fontWeight: 'bold',
      align: 'center',
    });
    txt.anchor.set(0.5);
    txt.x = btn.x + 60;
    txt.y = btn.y + 20;
    (txt as PIXI.Text & { isUpgradeButton?: boolean }).isUpgradeButton = true;
    this.app.stage.addChild(txt);
    return txt;
  }

  private handleUpgrade(
    id: BuildingId,
    nivel: number,
    max: number,
    costo: number,
    x: number,
    y: number,
    tipo: string
  ): void {
    if (!this.economyManager) return;
    if (nivel < max && this.economyManager.spendOro(costo)) {
      const e = this.edificios[id];
      if (e) e.nivel++;
      this.setVidaMaximaEdificio(id);
      this.onUpgradeCallback?.(id);
      this.mostrarBotonesMejora(x, y, tipo, id);
    } else if (nivel < max) {
      this.onInsufficientGold?.();
    }
  }

  private setVidaMaximaEdificio(id: BuildingId): void {
    const e = this.edificios[id];
    if (!e) return;
    e.maxVida = 100 * e.nivel;
    e.vida = e.maxVida;
  }

  private initializeBuildingHealth(): void {
    for (const id of Object.keys(this.edificios) as BuildingId[]) {
      this.setVidaMaximaEdificio(id);
    }
  }

  getEdificio(id: BuildingId): BuildingState | undefined {
    return this.edificios[id];
  }

  getAllEdificios(): Partial<Record<BuildingId, BuildingState>> {
    return this.edificios;
  }

  damageEdificio(id: BuildingId, damage: number): void {
    const e = this.edificios[id];
    if (e) {
      e.vida -= damage;
      if (e.vida < 0) e.vida = 0;
    }
  }

  isEdificioDestroyed(id: BuildingId): boolean {
    const e = this.edificios[id];
    return !!e && e.vida <= 0;
  }
}
