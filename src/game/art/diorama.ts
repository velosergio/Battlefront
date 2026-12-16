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
const laneZ = [3.4, 0, -3.4];

export function buildDiorama(scene: Scene, game: Duel) {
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

  const locations = new Map<Building, [number, number]>();
  for (const side of sides) {
    const dir = side ? 1 : -1;
    const accent = side ? coral : teal;
    const wall = side ? '#914F3F' : '#476B91';
    const angle = side ? Math.PI / 4 : 0;
    const keep = dir * 10.85;
    if (!side) locations.set('Centro', [keep, 0]);
    block(keep, 0, 0, 1.54, 0.18, 1.54, accent, angle);
    block(keep, 0.18, 0, 1.32, 1.24, 1.32, wall, angle);
    block(keep, 1.42, 0, 1.46, 0.16, 1.46, accent, angle);
    cone(keep, 1.58, 0, 1.86, 1.04, wall, side ? 7 : 4).rotation.y = Math.PI / 4;
    block(keep, 2.52, 0, 0.12, 0.7, 0.12, ivory);
    block(keep - dir * 0.34, 3, 0, 0.65, 0.32, 0.08, accent);
    for (const dz of [-1, 1]) {
      block(keep, 0, dz, 0.64, 1.05, 0.64, stone, angle);
      cone(keep, 1.05, dz, 0.86, 0.74, accent, side ? 5 : 4);
    }
    for (const [i, lane] of lanes.entries()) {
      const z = laneZ[i];
      const x = dir * 8.7;
      if (!side) locations.set(lane, [x, z]);
      block(x, 0, z, 1.2, 0.14, 1.2, accent, angle);
      block(x, 0.14, z, 1, 0.7, 1.12, wall);
      block(x - dir * 0.51, 0.15, z, 0.08, 0.52, 0.48, dark);
      block(x, 0.84, z, 1.18, 0.15, 1.24, accent);
      if (side) {
        for (const dz of [-0.44, 0, 0.44])
          cone(x, 0.99, z + dz, 0.42, dz === 0 ? 0.67 : 0.42, ivory);
      } else {
        for (const dx of [-0.38, 0.38]) block(x + dx, 0.99, z, 0.25, 0.19, 1.22, wall);
      }
      if (game.bases[side].levels[lane] > 1)
        for (const dz of [-0.67, 0.67]) block(x, 0, z + dz, 1, 1.12, 0.15, ivory);
    }
  }
  for (const { side, lane, x: position } of game.units) {
    const x = (position - 10) * 0.86;
    const z = laneZ[lanes.indexOf(lane)];
    const accent = side ? coral : teal;
    const dir = side ? -1 : 1;
    const angle = side ? Math.PI / 4 : 0;
    block(x, 0, z, 0.9, 0.07, 0.9, dark, angle);
    block(x, 0.07, z, 0.73, 0.08, 0.73, accent, angle);
    block(x, 0.15, z, 0.44, 0.43, 0.49, side ? '#783C2C' : '#264E77');
    for (const dz of [-0.3, 0.3]) {
      block(x, 0.46, z + dz, 0.44, 0.23, 0.22, accent);
      if (side) cone(x, 0.69, z + dz, 0.21, 0.29, ivory);
    }
    block(x, 0.59, z, 0.41, 0.36, 0.39, side ? '#AAC56B' : steel);
    block(x + dir * 0.21, 0.68, z, 0.04, 0.1, 0.31, dark);
    if (!side) block(x, 0.95, z, 0.42, 0.14, 0.11, dark);
  }

  const outline = [-1, 1].flatMap((sign) => [
    block(sign * 0.96, 0.03, 0, 0.09, 0.05, 2, '#FFFFFF'),
    block(0, 0.03, sign * 0.96, 2, 0.05, 0.09, '#FFFFFF'),
  ]);
  return (building: Building) => {
    const location = locations.get(building);
    if (!location) return;
    for (const [i, part] of outline.entries()) {
      const offset = i < 2 ? -0.96 : 0.96;
      part.position.x = location[0] + (i % 2 ? 0 : offset);
      part.position.z = location[1] + (i % 2 ? offset : 0);
    }
  };
}
