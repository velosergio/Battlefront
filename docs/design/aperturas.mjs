// Ensayo de diseño, independiente de Pixi. Una ronda lógica por segundo.
import assert from 'node:assert/strict';

function duel(rate, period, reverse, pressure) {
  const players = ['CBBC', 'BBCC'].map(order => ({
    order, gold: 100, C: 1, B: 1, hp: 1500, buys: [],
  }));
  if (reverse) players.reverse();
  let units = [];
  let firstLoss;
  let meeting;
  for (let t = 0; t <= 120; t++) {
    players.forEach((p, side) => {
      if (t) p.gold += rate * 2 ** (p.C - 1);
      const key = p.order[p.buys.length];
      if (key) {
        const price = (key === 'C' ? 100 : 50) * 2 ** (p[key] - 1);
        if (p.gold >= price) {
          p.gold -= price;
          p[key]++;
          p.buys.push(key + t);
        }
      }
      if (t && t % period === 0) {
        units.push({ side, x: 20 * side, hp: 100, damage: 25 + 15 * (p.B - 1), born: t });
      }
    });
    const hits = new Map();
    const hit = (target, damage) => hits.set(target, (hits.get(target) ?? 0) + damage);
    for (const u of units) {
      if (u.born === t) continue;
      const dir = 1 - 2 * u.side;
      const target = units.find(v => v.side !== u.side && Math.abs(v.x - u.x) <= 1);
      if (target) {
        meeting ??= t;
        hit(target, u.damage);
      } else if (u.x === 20 * (1 - u.side)) {
        hit(players[1 - u.side], u.damage);
        hit(u, 20);
      } else {
        u.next = u.x + dir;
      }
    }
    for (const [target, damage] of hits) target.hp = Math.max(0, target.hp - damage);
    for (const u of units) {
      u.x = u.next ?? u.x;
      delete u.next;
    }
    if (units.some(u => !u.hp)) firstLoss ??= t;
    units = units.filter(u => u.hp);
    if (pressure && t && t % 5 === 0) {
      for (const side of [0, 1]) {
        const advanced = units.some(u => u.side === side && (u.x - 10) * (1 - side * 2) > 0);
        const base = players[1 - side];
        if (advanced) base.hp = Math.max(0, base.hp - 25);
      }
    }
    if (players.some(p => !p.hp) || t === 120) {
      if (reverse) players.reverse();
      return { rate, period, pressure, t, meeting, firstLoss,
        results: players.map(p => [p.buys.join(' '), p.gold, p.hp]) };
    }
  }
}

for (const [rate, period] of [[1, 10], [5, 5], [2, 10]]) {
  for (const pressure of [false, true]) {
    const result = duel(rate, period, false, pressure);
    assert.deepEqual(result, duel(rate, period, true, pressure));
    console.log(JSON.stringify(result));
  }
}
