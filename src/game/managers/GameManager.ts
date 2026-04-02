import * as PIXI from 'pixi.js';
import { GAME_CONFIG, type BuildingId } from '../constants';
import { EconomyManager } from './EconomyManager';
import { BuildingManager } from './BuildingManager';
import { UnitManager } from './UnitManager';
import { CombatManager } from './CombatManager';
import { UIManager } from './UIManager';

export type GameEndResult = 'victory' | 'defeat';

export interface GameManagerOptions {
  onGameEnd?: (result: GameEndResult) => void;
  onGoldChange?: (gold: number) => void;
  onInsufficientGold?: () => void;
}

export class GameManager {
  private app: PIXI.Application | null = null;
  private economyManager: EconomyManager | null = null;
  private buildingManager: BuildingManager | null = null;
  private unitManager: UnitManager | null = null;
  private combatManager: CombatManager | null = null;
  private uiManager: UIManager | null = null;
  private gameEnded = false;
  private host: HTMLElement | null = null;
  private options: GameManagerOptions;

  constructor(options: GameManagerOptions = {}) {
    this.options = options;
  }

  initialize(host: HTMLElement): void {
    this.host = host;
    this.gameEnded = false;
    this.createPixiApp(host);
    if (!this.app) return;
    this.initializeManagers();
    this.setupGameLoop();
  }

  private createPixiApp(host: HTMLElement): void {
    this.app = new PIXI.Application({
      width: GAME_CONFIG.WIDTH,
      height: GAME_CONFIG.HEIGHT,
      backgroundColor: GAME_CONFIG.BACKGROUND_COLOR,
      antialias: GAME_CONFIG.ANTIALIAS,
    });
    host.appendChild(this.app.view as HTMLCanvasElement);
  }

  private initializeManagers(): void {
    if (!this.app) return;

    this.economyManager = new EconomyManager(this.options.onGoldChange);
    this.buildingManager = new BuildingManager();
    this.unitManager = new UnitManager();
    this.combatManager = new CombatManager();
    this.uiManager = new UIManager();

    this.buildingManager.initialize(
      this.app,
      this.economyManager,
      this.handleBuildingUpgrade.bind(this),
      this.options.onInsufficientGold
    );
    this.economyManager.initialize(this.buildingManager);
    this.unitManager.initialize(this.app, this.buildingManager);
    this.combatManager.initialize(this.app, this.unitManager, this.buildingManager, this);
    this.uiManager.initialize(this.app, this.buildingManager, this.unitManager);
  }

  private setupGameLoop(): void {
    if (!this.app) return;
    this.app.ticker.add(() => {
      if (this.gameEnded) return;
      this.combatManager?.update();
      this.uiManager?.updateHealthBars();
    });
  }

  private handleBuildingUpgrade(_buildingId: BuildingId): void {
    /* hook futuro */
  }

  endGame(result: GameEndResult): void {
    if (this.gameEnded) return;
    this.gameEnded = true;
    this.options.onGameEnd?.(result);
  }

  surrender(): void {
    this.endGame('defeat');
  }

  destroy(): void {
    this.economyManager?.destroy();
    this.unitManager?.destroy();
    this.economyManager = null;
    this.unitManager = null;
    this.buildingManager = null;
    this.combatManager = null;
    this.uiManager = null;

    if (this.app) {
      this.app.destroy(true);
      this.app = null;
    }

    if (this.host) {
      this.host.innerHTML = '';
      this.host = null;
    }
  }
}
