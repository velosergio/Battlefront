import { Application, Graphics } from 'pixi.js';
import { lanes, step, stepMs, ticksPerRound, type Duel } from '../core/duel';
import type { NationId } from '../../App';

function terrain() {
  const g = new Graphics();
  for (let y = 0; y < 540; y += 14) g.rect(499, y, 2, 7).fill(0x849ba1);
  return g;
}

export class GameManager {
  private app = new Application();
  private disposed = false;
  private ready = false;
  private elapsed = 0;
  private troops!: Graphics;
  private game: Duel;
  private nation: NationId;
  private update: () => void;
  speed = 1;
  paused = false;
  constructor(game: Duel, nation: NationId, update: () => void) {
    this.game = game;
    this.nation = nation;
    this.update = update;
  }
  async initialize(host: HTMLElement) {
    const app = this.app;
    await app.init({
      width: 1000,
      height: 540,
      backgroundAlpha: 0,
      antialias: true,
      resolution: 1.5,
    });
    if (this.disposed) {
      app.destroy(true, { children: true });
      return;
    }
    this.troops = new Graphics();
    this.ready = true;
    host.appendChild(app.canvas);
    app.stage.addChild(terrain(), this.troops);
    app.ticker.add((ticker) => {
      if (this.paused || this.game.reason || document.hidden) return;
      this.elapsed += Math.min(ticker.elapsedMS, 250) * this.speed;
      const before = this.game.second;
      while (this.elapsed >= stepMs && !this.game.reason) {
        step(this.game);
        this.elapsed -= stepMs;
      }
      this.draw();
      if (before !== this.game.second) this.update();
    });
  }
  destroy() {
    this.disposed = true;
    if (this.ready) this.app.destroy(true, { children: true });
  }
  private draw() {
    const g = this.troops.clear();
    const t = ((this.game.tick % ticksPerRound) + this.elapsed / stepMs) / ticksPerRound;
    for (const u of this.game.units) {
      const dir = u.side === 0 ? 1 : -1;
      const human = (this.nation === 'humanos') === (u.side === 0);
      const x = 160 + 34 * (u.from + (u.x - u.from) * t) - dir * 9;
      const y = 110 + lanes.indexOf(u.lane) * 160 + (u.hero ? -17 : 6);
      const color = u.hit && t < 0.3 ? 0xffffff : u.side === 0 ? 0x60e5cc : 0xffa778;
      g.ellipse(x, y + 4, 15, 11).fill({ color: 0, alpha: 0.48 });
      if (u.side === 0) g.rect(x - 11, y - 10, 22, 20).fill(color);
      else g.poly([x - 16, y, x, y - 14, x + 16, y, x, y + 14]).fill(color);
      if (human) g.roundRect(x - 8, y - 7, 16, 14, 3).fill(0x163044);
      else
        g.poly([
          x - dir * 10,
          y - 11,
          x + dir * 9,
          y - 5,
          x + dir * 9,
          y + 5,
          x - dir * 10,
          y + 11,
          x - dir * 6,
          y,
        ]).fill(0x312033);
      g.rect(x + dir * 3 - 2, y - 5, 4, 10).fill(color);
      g.rect(x - 12, y - 18, 24, 3).fill(0x081018);
      g.rect(x - 12, y - 18, (24 * u.hp) / u.max, 3).fill(u.hero ? 0xffce66 : color);
      if (u.hero)
        g.poly([
          x - 8,
          y - 30,
          x - 3,
          y - 26,
          x,
          y - 32,
          x + 3,
          y - 26,
          x + 8,
          y - 30,
          x + 6,
          y - 22,
          x - 6,
          y - 22,
        ]).fill(0xffce66);
      if (u.hit && t < 0.65) g.circle(x, y, 12 + t * 21).stroke({ color, width: 2, alpha: 1 - t });
    }
  }
}
