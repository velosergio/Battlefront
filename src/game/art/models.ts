import type { AssetContainer } from '@babylonjs/core/assetContainer';
import { LoadAssetContainerAsync } from '@babylonjs/core/Loading/sceneLoader';
import type { Material } from '@babylonjs/core/Materials/material';
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import type { Scene } from '@babylonjs/core/scene';
import '@babylonjs/loaders/glTF/2.0';
import '@babylonjs/loaders/glTF/glTFFileLoader';
import type { Side } from '../core/duel';

export type Models = Awaited<ReturnType<typeof loadModels>>;

export async function loadModels(scene: Scene) {
  const load = (name: string) => LoadAssetContainerAsync(`./art/humanos/${name}.glb`, scene);
  const [barracks, infantry] = await Promise.all([load('barracon'), load('infanteria')]);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function place(source: AssetContainer, side: Side, accent: Material) {
    const copy = source.instantiateModelsToScene((name) => name, false, { doNotInstantiate: true });
    const root = copy.rootNodes[0] as TransformNode;
    // El cargador gira el eje X al convertir de glTF a la escena zurda.
    root.rotationQuaternion = null;
    root.rotation.y = side ? Math.PI : 0;
    for (const mesh of root.getChildMeshes()) {
      if (mesh.material?.name === 'bando') mesh.material = accent;
    }
    return { root, groups: copy.animationGroups };
  }

  return {
    barracks(side: Side, accent: Material, x: number, z: number) {
      const { root } = place(barracks, side, accent);
      root.position.set(x, 0, z);
      const modules = root.getChildTransformNodes();
      const plates = modules.find((node) => node.name === 'placas');
      const crown = modules.find((node) => node.name === 'remate');
      if (!plates || !crown) throw new Error('Faltan módulos del barracón');
      return (level: number) => {
        plates.setEnabled(level >= 2);
        crown.setEnabled(level >= 3);
      };
    },
    soldier(parent: TransformNode, side: Side, accent: Material) {
      const { root, groups } = place(infantry, side, accent);
      root.parent = parent;
      for (const group of groups) group.start(true).pause();
      root.onDisposeObservable.addOnce(() => {
        for (const group of groups) group.dispose();
      });
      return (t: number, walking: boolean) => {
        const phase = walking && !reduced.matches ? t : 0.25;
        for (const group of groups) group.goToFrame(group.from + phase * (group.to - group.from));
      };
    },
  };
}
