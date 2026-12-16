import { Engine } from '@babylonjs/core/Engines/engine';
import { Scene } from '@babylonjs/core/scene';
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Camera } from '@babylonjs/core/Cameras/camera';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color4 } from '@babylonjs/core/Maths/math.color';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight';
import type { Building, Duel } from '../core/duel';
import { buildDiorama } from './diorama';

export type View = 'Isométrica' | 'Cenital';

export function mountStudy(canvas: HTMLCanvasElement, game: Duel) {
  const engine = new Engine(canvas, true, { preserveDrawingBuffer: true });
  try {
    const scene = new Scene(engine);
    scene.clearColor = new Color4(0.035, 0.091, 0.124, 1);
    const camera = new FreeCamera('Cámara', new Vector3(0, 40, 0), scene);
    camera.mode = Camera.ORTHOGRAPHIC_CAMERA;
    new HemisphericLight('Ambiente', Vector3.Up(), scene).intensity = 0.54;
    new DirectionalLight('Sol', new Vector3(0.5, -1, 0.65), scene).intensity = 0.56;
    const select = buildDiorama(scene, game);
    let view: View = 'Cenital';
    let ready = false;
    function draw() {
      engine.resize();
      const iso = view === 'Isométrica';
      camera.position.set(iso ? 30 : 0, 30, iso ? -30 : 0);
      camera.upVector = iso ? Vector3.Up() : new Vector3(0, 0, 1);
      camera.setTarget(Vector3.Zero());
      const aspect = engine.getRenderWidth() / engine.getRenderHeight();
      const width = Math.max(iso ? 26 : 25, (iso ? 17.6 : 12) * aspect);
      camera.orthoRight = width / 2;
      camera.orthoLeft = -width / 2;
      camera.orthoTop = width / (2 * aspect);
      camera.orthoBottom = -width / (2 * aspect);
      if (ready) scene.render();
    }
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    scene.executeWhenReady(() => {
      if (scene.isDisposed) return;
      ready = true;
      draw();
      canvas.dataset.ready = 'true';
    });
    return {
      update(next: View, building: Building) {
        view = next;
        select(building);
        draw();
      },
      dispose() {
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
