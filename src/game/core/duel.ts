export const lanes = ['Norte', 'Frente', 'Sur'] as const;
export type Lane = (typeof lanes)[number];
export type Building = Lane | 'Centro';
export type Side = 0 | 1;
export const sides = [0, 1] as const;
export const limit = 600;
export const stepMs = 50;
export const income = (level: number) => 2 ** (level - 1);
export const damage = (level: number) => 10 + 15 * level;
export const price = (building: Building, level: number) =>
  (building === 'Centro' ? 100 : 50) * income(level);
export const ticksPerRound = 1000 / stepMs;
export const maxLevel = 3;
export const centerLife = 1500;
export const waveInterval = 10;
export const pulseInterval = 5;
export const pressureDamage = 25;
export const heroLife = 250;
export const heroBonus = 20;
export const buildings = ['Centro', ...lanes] as const;
export const heroCost = 75;

function base() {
  return {
    hp: centerLife,
    gold: 100,
    spent: 0,
    levels: { Centro: 1, Norte: 1, Frente: 1, Sur: 1 },
    hero: null as Lane | null,
    pressure: 0,
  };
}
type Unit = {
  id: number;
  side: Side;
  lane: Lane;
  x: number;
  from: number;
  hp: number;
  max: number;
  power: number;
  hero: boolean;
  hit: boolean;
};
export function createDuel(seed: number) {
  return {
    tick: 0,
    second: 0,
    seed,
    bases: [base(), base()],
    units: [] as Unit[],
    nextId: 1,
    reason: '',
    winner: null as Side | null,
  };
}
export type Duel = ReturnType<typeof createDuel>;
export type Order = { owner: Side; building: Building; level: number; hero?: boolean };

export function buy(game: Duel, actor: Side, order: Order) {
  const { owner, building, level, hero } = order;
  const b = game.bases[actor];
  if (game.reason || actor !== owner || b.levels[building] !== level) return false;
  const cost = hero ? heroCost : price(building, level);
  if (b.gold < cost) return false;
  if (hero) {
    if (building === 'Centro' || b.hero || game.units.some((u) => u.side === actor && u.hero))
      return false;
    b.hero = building;
  } else {
    if (level >= maxLevel) return false;
    b.levels[building]++;
  }
  b.gold -= cost;
  b.spent += cost;
  return true;
}

function investment(game: Duel): Order {
  const { levels } = game.bases[1];
  const index = ((game.seed % lanes.length) + lanes.length) % lanes.length;
  const focus = lanes[index];
  const other = lanes.filter((lane) => lane !== focus);
  const priorities: Building[] = [
    focus,
    'Centro',
    focus,
    ...other,
    'Centro',
    ...other,
  ];
  const upgrades = Object.values(levels).reduce((count, level) => count + level - 1, 0);
  const hero = upgrades >= priorities.length;
  const building = hero
    ? lanes[(index + Math.floor(game.second / waveInterval)) % lanes.length]
    : priorities[upgrades];
  return { owner: 1, building, level: levels[building], hero };
}

function invest(game: Duel) {
  buy(game, 1, investment(game));
}

function spawn(game: Duel, side: Side, lane: Lane, hero = false) {
  const x = side === 0 ? 0 : 20;
  const max = hero ? heroLife : 100;
  game.units.push({
    id: game.nextId++,
    side,
    lane,
    x,
    from: x,
    hp: max,
    max,
    hero,
    power: damage(game.bases[side].levels[lane]) + (hero ? heroBonus : 0),
    hit: false,
  });
}

function combat(game: Duel) {
  const hits = new Map<Unit, number>();
  const centerHits = [0, 0];
  for (const u of game.units) {
    u.from = u.x;
    u.hit = false;
  }
  for (const u of game.units) {
    let enemy: Unit | undefined;
    for (const v of game.units) {
      if (v.side === u.side || v.lane !== u.lane || Math.abs(v.from - u.from) > 1) continue;
      if (!enemy || v.id < enemy.id) enemy = v;
    }
    const dir = u.side === 0 ? 1 : -1;
    if (enemy) hits.set(enemy, (hits.get(enemy) ?? 0) + u.power);
    else if (u.from === 10 + 10 * dir) {
      centerHits[1 - u.side] += u.power;
      hits.set(u, (hits.get(u) ?? 0) + 20);
    } else u.x += dir;
  }
  for (const [u, value] of hits) {
    u.hp -= value;
    u.hit = true;
  }
  game.units = game.units.filter((u) => u.hp > 0);
  return centerHits;
}

function finish(game: Duel, reason: string, winner: Side | null) {
  if (game.reason) return;
  game.reason = reason;
  game.winner = winner;
}

export function surrender(game: Duel) {
  finish(game, 'Rendición', 1);
}

export function step(game: Duel, orders: Order[] = []) {
  if (game.reason) return;
  for (const order of orders) buy(game, 0, order);
  if (!game.tick) invest(game);
  if (++game.tick % ticksPerRound) return;
  game.second++;
  for (const b of game.bases) b.gold += income(b.levels.Centro);
  invest(game);
  const centerHits = combat(game);
  for (const side of sides) {
    const b = game.bases[side];
    if (game.second % waveInterval === 0) {
      for (const lane of lanes) spawn(game, side, lane);
      if (b.hero) spawn(game, side, b.hero, true);
      b.hero = null;
    }
    b.pressure =
      game.second % pulseInterval === 0 &&
      game.units.some((u) => u.side !== side && (side === 0 ? u.x < 10 : u.x > 10))
        ? pressureDamage
        : 0;
    b.hp = Math.max(0, b.hp - centerHits[side] - b.pressure);
  }
  const [a, b] = game.bases;
  if (!a.hp && !b.hp) return finish(game, 'Ambos centros destruidos', null);
  if (!a.hp || !b.hp) return finish(game, 'Centro urbano destruido', a.hp ? 0 : 1);
  if (game.second >= limit)
    finish(game, 'Tiempo agotado · vida de los centros', a.hp === b.hp ? null : a.hp > b.hp ? 0 : 1);
}
