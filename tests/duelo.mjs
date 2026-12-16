import assert from 'node:assert/strict';
import test from 'node:test';
import { createDuel, step, buy, surrender, stepMs, limit } from '../src/game/core/duel.ts';

test('Solo se cobra una mejora válida de un edificio propio', () => {
  const g = createDuel(1);
  const order = { owner: 0, building: 'Centro', level: 1 };
  assert.equal(buy(g, 0, { ...order, owner: 1 }), false);
  assert.equal(g.bases[0].gold, 100);
  assert.ok(buy(g, 0, order));
  assert.equal(buy(g, 0, order), false);
  assert.equal(buy(g, 0, { ...order, level: 2 }), false);
  assert.equal(g.bases[0].gold, 0);
  for (let i = 0; i < 200; i++) step(g);
  assert.equal(g.bases[0].gold, 20);
  assert.equal(g.units.length, 6);
});

test('El héroe llega en la siguiente oleada y no se duplica', () => {
  const g = createDuel(0);
  const order = { owner: 0, building: 'Sur', hero: true, level: 1 };
  assert.ok(buy(g, 0, order));
  g.bases[0].gold = 100;
  assert.equal(buy(g, 0, order), false);
  for (let i = 0; i < 200; i++) step(g);
  assert.equal(g.units.filter(u => u.hero).length, 1);
  assert.equal(buy(g, 0, order), false);
});

test('El doble derribo prevalece sobre el reloj y cierra la partida', () => {
  const g = createDuel(2);
  for (let i = 0; i < 200; i++) step(g);
  for (const u of g.units) u.x = u.side === 0 ? 20 : 0;
  for (const b of g.bases) b.hp = 20;
  g.tick = limit * 1000 / stepMs - 1;
  g.second = limit - 1;
  step(g);
  assert.equal(g.winner, null);
  assert.match(g.reason, /Ambos/);
  const end = structuredClone(g);
  surrender(g);
  step(g);
  assert.deepEqual(g, end);
});

test('La IA vence a un rival inactivo a 30, 60 y 120 FPS', () => {
  function play(fps) {
    const g = createDuel(1);
    for (let frame = 1; frame <= fps * limit && !g.reason; frame++) {
      const ticks = Math.floor(frame * 1000 / (fps * stepMs));
      while (g.tick < ticks && !g.reason) step(g);
    }
    assert.equal(g.winner, 1);
    return g;
  }
  const reference = play(30);
  for (const fps of [60, 120]) assert.deepEqual(play(fps), reference);
});
