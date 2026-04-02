import type { BuildingManager, BuildingState } from './BuildingManager';

export class EconomyManager {
  private oroJugador = 100;
  private buildingManager: BuildingManager | null = null;
  private goldInterval: ReturnType<typeof setInterval> | null = null;
  private onGoldChange?: (gold: number) => void;

  constructor(onGoldChange?: (gold: number) => void) {
    this.onGoldChange = onGoldChange;
  }

  initialize(buildingManager: BuildingManager): void {
    this.buildingManager = buildingManager;
    this.emitGold();
    this.startGoldGeneration();
  }

  private emitGold(): void {
    this.onGoldChange?.(this.oroJugador);
  }

  costoMejora(edificio: BuildingState): number {
    return edificio.base * Math.pow(2, edificio.nivel - 1);
  }

  private oroPorSegundoCentro(): number {
    const edificio = this.buildingManager?.getEdificio('player_centro');
    if (!edificio) return 5;
    const nivel = edificio.nivel;
    if (nivel === 1) return 5;
    if (nivel === 2) return 10;
    if (nivel === 3) return 20;
    return 5;
  }

  private startGoldGeneration(): void {
    this.goldInterval = setInterval(() => {
      this.oroJugador += this.oroPorSegundoCentro();
      this.emitGold();
    }, 1000);
  }

  canAfford(costo: number): boolean {
    return this.oroJugador >= costo;
  }

  spendOro(cantidad: number): boolean {
    if (this.canAfford(cantidad)) {
      this.oroJugador -= cantidad;
      this.emitGold();
      return true;
    }
    return false;
  }

  getOro(): number {
    return this.oroJugador;
  }

  destroy(): void {
    if (this.goldInterval) {
      clearInterval(this.goldInterval);
      this.goldInterval = null;
    }
  }
}
