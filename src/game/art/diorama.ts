import type { Models } from './models';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import type { NationId } from '../../App';
import { laneZ, keepX, barracksX } from './layout';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { CreateBox } from '@babylonjs/core/Meshes/Builders/boxBuilder';
import { CreateCylinder } from '@babylonjs/core/Meshes/Builders/cylinderBuilder';
import type { Scene } from '@babylonjs/core/scene';
import { type Building, type Duel, lanes, sides, step, createDuel } from '../core/duel';

export function sampleDuel() {
  const game = createDuel(2);
  step(game, [{ owner: 0, building: 'Norte', level: 1 }]);
  while (game.second < 25 && !game.reason) step(game);
  return game;
}

const teal = '#60E5CC';
const coral = '#FFA778';
const stone = '#657985';
const dark = '#243746';
const ivory = '#FFE2AF';
const steel = '#BCCED4';

export function buildDiorama(scene: Scene, game: Duel, nation?: NationId, models?: Models) {
  const paints = new Map<string, StandardMaterial>();
  function paint(hex: string) {
    let material = paints.get(hex);
    if (!material) {
      material = new StandardMaterial(hex, scene);
      material.diffuseColor = Color3.FromHexString(hex);
      material.specularColor = Color3.Black();
      if ([teal, coral, ivory].includes(hex))
        material.emissiveColor = material.diffuseColor.scale(0.13);
      paints.set(hex, material);
    }
    return material;
  }

  let parent: TransformNode | null = null;
  function block(
    x: number,
    y: number,
    z: number,
    width: number,
    height: number,
    depth: number,
    color: string,
    rotation = 0,
  ) {
    const mesh = CreateBox('Pieza', { width, height, depth }, scene);
    mesh.position.set(x, y + height / 2, z);
    mesh.parent = parent;
    mesh.rotation.y = rotation;
    mesh.material = paint(color);
    return mesh;
  }
  function cone(
    x: number,
    y: number,
    z: number,
    diameter: number,
    height: number,
    color: string,
    sides = 6,
  ) {
    const mesh = CreateCylinder(
      'Remate',
      { diameterBottom: diameter, diameterTop: 0, height, tessellation: sides },
      scene,
    );
    mesh.position.set(x, y + height / 2, z);
    mesh.parent = parent;
    mesh.material = paint(color);
    return mesh;
  }

  // Cada camino sigue el eje X. La superficie transitable queda a altura cero.
  block(0, -0.85, 0, 23.8, 0.56, 10.9, dark);
  block(0, -0.34, 0, 24, 0.12, 11, '#A78757');
  block(0, -0.22, 0, 24, 0.19, 11, '#385757');
  for (const z of laneZ) {
    block(0, -0.04, z, 23.8, 0.03, 1.93, '#9D967B');
    for (let i = -11; i <= 11; i++)
      block(i, -0.01, z, 0.985, 0.01, 1.8, i % 2 ? '#707D7D' : '#778584');
  }
  for (let i = -13; i <= 13; i++) block(0, 0.01, i * 0.4, 0.065, 0.02, 0.21, ivory);
  for (const z of [-4.9, -1.7, 1.7, 4.9]) {
    for (const x of [-8, -4, 4, 8]) {
      const offset = Math.sin(x * 7 + z) * 0.48;
      for (const j of [-1, 0, 1]) {
        const size = 0.52 + 0.15 * Math.cos(x + z + j);
        const px = x + offset + j * 0.52;
        block(px, -0.04, z, size, size * 0.48, size, stone, px);
        if (j !== 1) {
          cone(px, 0.1, z, 0.77, size * 1.55, '#174746');
          cone(px, 0.36, z, 0.6, size * 1.32, '#307267');
        }
      }
    }
  }

  const upgrades: (() => void)[] = [];
  const isOrc = (side: number) => (nation === 'orcos') !== Boolean(side);
  const locations = new Map<Building, [number, number]>();
  for (const side of sides) {
    const dir = side ? 1 : -1;
    const accent = side ? coral : teal;
    const orc = isOrc(side);
    const wall = orc ? '#914F3F' : '#476B91';
    const angle = side ? Math.PI / 4 : 0;
    const keep = dir * keepX;
    if (!side) locations.set('Centro', [keep, 0]);
    block(keep, 0, 0, 1.54, 0.18, 1.54, accent, angle);
    block(keep, 0.18, 0, 1.32, 1.24, 1.32, wall, angle);
    block(keep, 1.42, 0, 1.46, 0.16, 1.46, accent, angle);
    cone(keep, 1.58, 0, 1.86, 1.04, wall, orc ? 7 : 4).rotation.y = Math.PI / 4;
    block(keep, 2.52, 0, 0.12, 0.7, 0.12, ivory);
    block(keep - dir * 0.34, 3, 0, 0.65, 0.32, 0.08, accent);
    for (const dz of [-1, 1]) {
      block(keep, 0, dz, 0.64, 1.05, 0.64, stone, angle);
      cone(keep, 1.05, dz, 0.86, 0.74, accent, orc ? 5 : 4);
    }
    if (nation) {
      // Torreta de exposición, sin colisión ni ataques.
      const tx = dir * 10.6;
      const tz = 3.4;
      block(tx, 0, tz, 1, 0.25, 1, dark, angle);
      block(tx, 0.25, tz, 0.83, 0.42, 0.83, accent, angle);
      block(tx, 0.67, tz, 0.62, 0.33, 0.62, wall);
      block(tx - dir * 0.43, 0.8, tz, 0.83, 0.21, 0.24, dark);
      const towers = [-1, 1].map((sign) => block(keep, 1.82, sign * 0.96, 0.34, 0.15, 0.34, ivory));
      upgrades.push(() => {
        for (const [i, part] of towers.entries()) {
          part.setEnabled(game.bases[side].levels.Centro > i + 1);
        }
      });
    }
    for (const [i, lane] of lanes.entries()) {
      const z = laneZ[i];
      const x = dir * barracksX;
      if (!side) locations.set(lane, [x, z]);
      if (models && !orc) {
        const showLevel = models.barracks(side, paint(accent), x, z);
        upgrades.push(() => showLevel(game.bases[side].levels[lane]));
        continue;
      }
      block(x, 0, z, 1.2, 0.14, 1.2, accent, angle);
      block(x, 0.14, z, 1, 0.7, 1.12, wall);
      block(x - dir * 0.51, 0.15, z, 0.08, 0.52, 0.48, dark);
      block(x, 0.84, z, 1.18, 0.15, 1.24, accent);
      if (orc) {
        for (const dz of [-0.44, 0, 0.44])
          cone(x, 0.99, z + dz, 0.42, dz === 0 ? 0.67 : 0.42, ivory);
      } else {
        for (const dx of [-0.38, 0.38]) block(x + dx, 0.99, z, 0.25, 0.19, 1.22, wall);
      }
      const plates = [-0.67, 0.67].map((dz) => block(x, 0, z + dz, 1, 1.12, 0.15, ivory));
      const cap = block(x - dir * 0.47, 1.19, z, 0.19, 0.1, 1.48, ivory);
      upgrades.push(() => {
        const level = game.bases[side].levels[lane];
        for (const plate of plates) plate.setEnabled(level >= 2);
        cap.setEnabled(level >= 3);
      });
    }
  }

  type Unit = Duel['units'][number];
  function soldier({ side, lane, hero }: Unit) {
    const root = new TransformNode('Infantería', scene);
    parent = root;
    const accent = side ? coral : teal;
    const dir = side ? -1 : 1;
    const angle = side ? Math.PI / 4 : 0;
    const orc = isOrc(side);
    const size = nation ? 0.69 : 1;
    root.scaling.setAll(size);
    root.position.z = laneZ[lanes.indexOf(lane)] + (nation ? (hero ? 0.48 : -0.15) : 0);
    if (hero) block(0, -0.01, 0, 1.06, 0.05, 1.06, ivory, angle);
    block(0, 0, 0, 0.9, 0.07, 0.9, dark, angle);
    const base = block(0, 0.07, 0, 0.73, 0.08, 0.73, accent, angle);
    const march = !orc && !hero && models?.soldier(root, side, paint(accent));
    if (!march) {
      block(0, 0.15, 0, 0.44, 0.43, 0.49, orc ? '#783C2C' : '#264E77');
      for (const dz of [-0.3, 0.3]) {
        block(0, 0.46, dz, 0.44, 0.23, 0.22, accent);
        if (orc) cone(0, 0.69, dz, 0.21, 0.29, ivory);
      }
      block(0, 0.59, 0, 0.41, 0.36, 0.39, orc ? '#AAC56B' : steel);
      block(dir * 0.21, 0.68, 0, 0.04, 0.1, 0.31, dark);
      if (!orc || hero) block(0, 0.95, 0, 0.42, 0.14, 0.11, hero ? ivory : dark);
    }
    if (nation) block(0, 1.1, 0.6, 1, 0.04, 0.15, dark);
    const bar = nation ? block(0, 1.15, 0.6, 0.94, 0.03, 0.09, hero ? ivory : accent) : null;
    parent = null;
    const normal = base.material;
    const flash = paint('#FFFFFF');
    return {
      root,
      move(u: Unit, t: number) {
        const pos = u.from + (u.x - u.from) * t;
        root.position.x = nation ? (pos - 10) * 0.72 - dir * 0.34 : (u.x - 10) * 0.86;
        if (march) march(t, u.from !== u.x);
        if (!bar) return;
        bar.scaling.x = u.hp / u.max;
        bar.position.x = (bar.scaling.x - 1) * 0.47;
        const hit = u.hit && t < 0.3;
        base.material = hit ? flash : normal;
      },
    };
  }
  const troops = new Map<number, ReturnType<typeof soldier>>();
  let second = -1;
  function sync(t: number) {
    for (const upgrade of upgrades) upgrade();
    if (second !== game.second) {
      second = game.second;
      const ids = new Set(game.units.map((unit) => unit.id));
      for (const [id, model] of troops) {
        if (ids.has(id)) continue;
        model.root.dispose();
        troops.delete(id);
      }
      for (const unit of game.units) {
        if (!troops.has(unit.id)) troops.set(unit.id, soldier(unit));
      }
    }
    for (const unit of game.units) troops.get(unit.id)?.move(unit, t);
  }
  sync(1);
  const outline = [-1, 1].flatMap((sign) => [
    block(sign * 0.96, 0.03, 0, 0.09, 0.05, 2, '#FFFFFF'),
    block(0, 0.03, sign * 0.96, 2, 0.05, 0.09, '#FFFFFF'),
  ]);
  function select(building: Building) {
    const location = locations.get(building);
    if (!location) return;
    for (const [i, part] of outline.entries()) {
      const offset = i < 2 ? -0.96 : 0.96;
      part.position.x = location[0] + (i % 2 ? 0 : offset);
      part.position.z = location[1] + (i % 2 ? offset : 0);
    }
  }
  for (const part of outline) part.setEnabled(!nation);
  return { select, sync };
}
