import { useEffect, useRef, useState } from 'react';
import { mountStudy } from '../game/art/study';
import { createClock } from '../game/managers/clock';
import type { CanvasProps } from './PixiGameCanvas';

export default function BabylonCanvas({ game, nation, paused, speed, update, leave }: CanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef({ paused, speed });
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    controls.current = { paused, speed };
  }, [paused, speed]);
  useEffect(() => {
    if (!canvas.current) return;
    const advance = createClock(game, update);
    try {
      const board = mountStudy(canvas.current, game, {
        nation,
        frame(ms) {
          if (controls.current.paused || document.hidden || game.reason) return null;
          return advance(ms, controls.current.speed);
        },
      });
      let active = true;
      board.prepared.catch((error) => {
        if (!active) return;
        console.error(error);
        board.dispose();
        setFailed(true);
      });
      return () => {
        active = false;
        board.dispose();
      };
    } catch (error) {
      console.error(error);
      setFailed(true);
    }
  }, [game, nation, update]);
  if (failed)
    return (
      <div className="overlay">
        <section>
          No se pudo abrir el tablero 3D. Comprueba WebGL o desactiva el modo experimental.
          <button type="button" onClick={leave}>
            Volver al lobby
          </button>
        </section>
      </div>
    );
  return <canvas ref={canvas} aria-label="Duelo 3D en tres carriles" />;
}
