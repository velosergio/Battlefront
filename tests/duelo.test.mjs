import { createClock } from '../src/game/managers/clock.ts';
import { expect, test } from 'vitest';
import {
  buy, createDuel, lanes, limit, pressureDamage, step, surrender, ticksPerRound, waveInterval,
} from '../src/game/core/duel.ts';

function advance(game, second) {
  while (!game.reason && game.tick < second * ticksPerRound) step(game);
}

function firstWave() {
  const game = createDuel(1);
  advance(game, waveInterval);
  return game;
}

function checkClosed(game) {
  const end = structuredClone(game);
  const order = { owner: 0, building: 'Norte', level: 1 };
  expect(buy(game, 0, order)).toBe(false);
  surrender(game);
  step(game, [order]);
  expect(game).toEqual(end);
}

test.each(lanes)('La IA ahorra para el centro tras invertir en %s', (lane) => {
  const game = createDuel(lanes.indexOf(lane));
  const [player, ai] = game.bases;
  step(game);
  expect(ai.levels[lane]).toBe(2);
  expect(ai).toMatchObject({ gold: 50, spent: 50 });
  expect(player).toMatchObject({ gold: 100, spent: 0 });
  advance(game, 49);
  expect(ai).toMatchObject({ gold: 99, spent: 50 });
  advance(game, 50);
  expect(ai).toMatchObject({ gold: 0, spent: 150, levels: { Centro: 2 } });
  advance(game, 100);
  expect(ai.levels[lane]).toBe(3);
  expect(ai).toMatchObject({ gold: 0, spent: 250 });
  expect(player).toMatchObject({ gold: 200, spent: 0 });
});

test('Dos tropas con daño letal se eliminan mutuamente', () => {
  const game = firstWave();
  game.units = game.units.filter((unit) => unit.lane === 'Norte');
  for (const unit of game.units) {
    unit.x = 10;
    unit.hp = 1;
  }
  advance(game, waveInterval + 1);
  expect(game.units).toHaveLength(0);
});

test('La prioridad depende del identificador y se acumulan los impactos', () => {
  const game = firstWave();
  const [first, second, , enemy] = game.units;
  game.units = [second, enemy, first];
  for (const unit of game.units) {
    unit.lane = 'Norte';
    unit.x = 10;
  }
  advance(game, waveInterval + 1);
  expect(first.hp).toBe(first.max - enemy.power);
  expect(second.hp).toBe(second.max);
  expect(enemy.hp).toBe(enemy.max - first.power - second.power);
});

test('Ataque y presión pueden destruir ambos centros al expirar el reloj', () => {
  const game = firstWave();
  const [attacker, , , , rival] = game.units;
  game.units = [attacker, rival];
  attacker.x = 20;
  attacker.hp = 1;
  rival.x = 9;
  game.bases[0].hp = pressureDamage;
  game.bases[1].hp = attacker.power;
  game.tick = limit * ticksPerRound - 1;
  game.second = limit - 1;
  step(game);
  expect(game.bases.map((base) => base.hp)).toEqual([0, 0]);
  expect(game.bases.map((base) => base.pressure)).toEqual([pressureDamage, 0]);
  expect(game).toMatchObject({ winner: null, reason: 'Ambos centros destruidos' });
  checkClosed(game);
});

test.each([0, 1])('La destrucción del centro del bando %i cierra el duelo', (side) => {
  const game = firstWave();
  const unit = game.units.find((u) => u.side !== side);
  game.units = [unit];
  unit.x = side ? 20 : 0;
  game.bases[side].hp = 1;
  advance(game, waveInterval + 1);
  expect(game.bases[side].hp).toBe(0);
  expect(game).toMatchObject({ winner: unit.side, reason: 'Centro urbano destruido' });
  checkClosed(game);
});

test.each([[50, 50, null], [51, 50, 0], [50, 51, 1]])(
  'Al agotarse el tiempo se compara la vida de los centros (%i frente a %i)',
  (left, right, winner) => {
    const game = createDuel(0);
    game.bases[0].hp = left;
    game.bases[1].hp = right;
    game.tick = limit * ticksPerRound - 1;
    game.second = limit - 1;
    step(game);
    expect(game.reason).toMatch(/Tiempo agotado/);
    expect(game.winner).toBe(winner);
    checkClosed(game);
  },
);

test('La rendición impide ejecutar la ronda pendiente', () => {
  const game = firstWave();
  surrender(game);
  expect(game).toMatchObject({ reason: 'Rendición', winner: 1 });
  checkClosed(game);
});

test.each([30, 60, 120])('El reloj a %i FPS reproduce el duelo completo', (fps) => {
  const reference = createDuel(2);
  const game = createDuel(2);
  const order = { owner: 0, building: 'Centro', level: 1 };
  step(reference, [order]);
  advance(reference, limit);
  expect(buy(game, 0, order)).toBe(true);
  let updates = 0;
  const frame = createClock(game, () => { updates++; });
  for (let i = 0; !game.reason && i <= fps * limit; i++) {
    frame(1000 / fps, 4);
  }
  expect(game).toEqual(reference);
  expect(updates).toBe(reference.second);
});
