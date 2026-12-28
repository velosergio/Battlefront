import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

function readModel(name) {
  const data = readFileSync(new URL(`../public/art/humanos/${name}.glb`, import.meta.url));
  expect(data.toString('ascii', 0, 4)).toBe('glTF');
  expect(data.readUInt32LE(8)).toBe(data.length);
  return JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
}

test.each(['barracon', 'infanteria'])('%s exporta una paleta y un material de bando', (name) => {
  const { materials } = readModel(name);
  expect(materials.map((mat) => mat.name)).toContain('bando');
  const colors = materials.map((mat) => mat.pbrMetallicRoughness.baseColorFactor.join());
  expect(new Set(colors).size).toBeGreaterThan(1);
});

test('Los tres módulos del barracón comparten origen y se pueden activar por separado', () => {
  const model = readModel('barracon');
  const roots = model.scenes[model.scene].nodes.map((id) => model.nodes[id]);
  expect(roots.map((node) => node.name).sort()).toEqual(['base', 'placas', 'remate']);
  for (const node of roots) {
    expect(node.translation ?? [0, 0, 0]).toEqual([0, 0, 0]);
    expect(node.children.length).toBeGreaterThan(0);
  }
});

test('La marcha anima ambos brazos y las dos articulaciones de cada pierna', () => {
  const { nodes, animations } = readModel('infanteria');
  const targets = animations.flatMap((clip) => clip.channels
    .filter(({ target }) => target.path === 'rotation')
    .map(({ target }) => nodes[target.node].name));
  for (const joint of ['hombro', 'cadera', 'rodilla']) {
    expect(targets.filter((name) => name.startsWith(joint))).toHaveLength(2);
  }
});
