import { type Duel, step, stepMs, ticksPerRound } from '../core/duel.ts';

export function createClock(game: Duel, update: () => void) {
  let elapsed = 0;
  return (ms: number, speed: number) => {
    elapsed += Math.min(ms, 250) * speed;
    const before = game.second;
    while (elapsed >= stepMs && !game.reason) {
      step(game);
      elapsed -= stepMs;
    }
    if (before !== game.second) update();
    return game.reason ? 1 : ((game.tick % ticksPerRound) + elapsed / stepMs) / ticksPerRound;
  };
}
