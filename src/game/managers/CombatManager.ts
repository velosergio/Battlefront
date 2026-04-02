import type { Application } from 'pixi.js';
import { BASE_COORDS, UNIT_CONFIG, type BuildingId } from '../constants';
import type { GameManager } from './GameManager';
import type { BuildingManager } from './BuildingManager';
import type { Tropa, UnitManager } from './UnitManager';

export class CombatManager {
  private app: Application | null = null;
  private unitManager: UnitManager | null = null;
  private buildingManager: BuildingManager | null = null;
  private gameManager: GameManager | null = null;

  initialize(
    app: Application,
    unitManager: UnitManager,
    buildingManager: BuildingManager,
    gameManager: GameManager
  ): void {
    this.app = app;
    this.unitManager = unitManager;
    this.buildingManager = buildingManager;
    this.gameManager = gameManager;
  }

  update(): void {
    this.handleUnitCollisions();
    this.handleBuildingAttacks();
  }

  private handleUnitCollisions(): void {
    if (!this.unitManager) return;
    const tropas = this.unitManager.getTropas();

    for (let i = tropas.length - 1; i >= 0; i--) {
      for (let j = i - 1; j >= 0; j--) {
        const a = tropas[i];
        const b = tropas[j];
        if (a && b && a.owner !== b.owner && this.checkCollision(a, b)) {
          this.handleUnitCombat(a, b);
        }
      }
    }
  }

  private checkCollision(tropa1: Tropa, tropa2: Tropa): boolean {
    const dx = tropa1.sprite.x - tropa2.sprite.x;
    const dy = tropa1.sprite.y - tropa2.sprite.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < UNIT_CONFIG.RADIO * 2;
  }

  private handleUnitCombat(tropa1: Tropa, tropa2: Tropa): void {
    if (!this.unitManager) return;
    this.unitManager.damageUnit(tropa1, tropa2.daño);
    this.unitManager.damageUnit(tropa2, tropa1.daño);
    if (tropa1.vida <= 0) this.unitManager.removeUnit(tropa1);
    if (tropa2.vida <= 0) this.unitManager.removeUnit(tropa2);
  }

  private handleBuildingAttacks(): void {
    if (!this.unitManager) return;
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

  private isUnitAtTarget(tropa: Tropa): boolean {
    if (!this.app) return false;
    const objetivoPos = this.getTargetPosition(tropa.owner);
    return (
      Math.abs(tropa.sprite.x - objetivoPos.x) < UNIT_CONFIG.RADIO + 30 &&
      Math.abs(tropa.sprite.y - objetivoPos.y) < UNIT_CONFIG.RADIO + 30
    );
  }

  private getTargetPosition(owner: Tropa['owner']): { x: number; y: number } {
    if (!this.app) return { x: 0, y: 0 };
    const w = this.app.screen.width;
    const m = BASE_COORDS.BASE_MARGIN;
    const y = BASE_COORDS.BASE_Y;
    return owner === 'player' ? { x: w - m, y } : { x: m, y };
  }

  private handleBuildingAttack(tropa: Tropa): void {
    if (!this.unitManager || !this.buildingManager || !this.gameManager) return;

    const objetivoId: BuildingId = tropa.owner === 'player' ? 'ia_centro' : 'player_centro';
    const objetivo = this.buildingManager.getEdificio(objetivoId);
    if (!objetivo) return;

    this.buildingManager.damageEdificio(objetivoId, tropa.daño);
    this.unitManager.damageUnit(tropa, UNIT_CONFIG.DAÑO_REFLETADO);
    this.unitManager.flashUnit(tropa);

    if (tropa.vida <= 0) {
      this.unitManager.removeUnit(tropa);
    }

    if (this.buildingManager.isEdificioDestroyed(objetivoId)) {
      this.gameManager.endGame(tropa.owner === 'player' ? 'victory' : 'defeat');
    }
  }
}
