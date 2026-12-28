import { Engine } from '@babylonjs/core/Engines/engine';
import { Scene } from '@babylonjs/core/scene';
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Camera } from '@babylonjs/core/Cameras/camera';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color4 } from '@babylonjs/core/Maths/math.color';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight';
import type { Building, Duel } from '../core/duel';
import type { NationId } from '../../App';
import { fieldWidth } from './layout';
import { buildDiorama } from './diorama';

export type View = 'Isométrica' | 'Cenital';

export function mountStudy(
  canvas: HTMLCanvasElement,
  game: Duel,
  live?: {
    nation: NationId;
    frame: (ms: number) => number | null;
  },
) {
  const engine = new Engine(canvas, true, { preserveDrawingBuffer: !live });
  try {
    const scene = new Scene(engine);
    scene.clearColor = new Color4(0.035, 0.091, 0.124, 1);
    const camera = new FreeCamera('Cámara', new Vector3(0, 40, 0), scene);
    camera.mode = Camera.ORTHOGRAPHIC_CAMERA;
    new HemisphericLight('Ambiente', Vector3.Up(), scene).intensity = 0.54;
    new DirectionalLight('Sol', new Vector3(0.5, -1, 0.65), scene).intensity = 0.56;
    let board: ReturnType<typeof buildDiorama> | undefined;
    let selected: Building = 'Norte';
    let view: View = 'Cenital';
    let ready = false;
    function draw() {
      engine.resize();
      const iso = view === 'Isométrica';
      camera.position.set(iso ? 30 : 0, 30, iso ? -30 : 0);
      camera.upVector = iso ? Vector3.Up() : new Vector3(0, 0, 1);
      camera.setTarget(Vector3.Zero());
      const aspect = engine.getRenderWidth() / engine.getRenderHeight();
      const width = Math.max(iso ? 26 : fieldWidth, (iso ? 17.6 : 12) * aspect);
      camera.orthoRight = width / 2;
      camera.orthoLeft = -width / 2;
      camera.orthoTop = width / (2 * aspect);
      camera.orthoBottom = -width / (2 * aspect);
      if (ready) scene.render();
    }
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    async function prepare() {
      const useModels = live || new URLSearchParams(window.location.search).has('modelos');
      const loader = useModels ? await import('./models') : undefined;
      if (scene.isDisposed) return;
      const models = await loader?.loadModels(scene);
      if (scene.isDisposed) return;
      board = buildDiorama(scene, game, live?.nation, models);
      board.select(selected);
      scene.executeWhenReady(() => {
        if (scene.isDisposed) return;
        ready = true;
        draw();
        canvas.dataset.ready = 'true';
        if (live) {
          engine.runRenderLoop(() => {
            const t = live.frame(engine.getDeltaTime());
            if (t === null) return;
            board?.sync(t);
            scene.render();
          });
        }
      });
    }
    const prepared = prepare();
    return {
      prepared,
      update(next: View, building: Building) {
        view = next;
        selected = building;
        board?.select(building);
        draw();
      },
      dispose() {
        if (scene.isDisposed) return;
        engine.stopRenderLoop();
        observer.disconnect();
        delete canvas.dataset.ready;
        engine.dispose();
      },
    };
  } catch (error) {
    engine.dispose();
    throw error;
  }
}
