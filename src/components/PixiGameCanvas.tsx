import { useEffect, useRef, useState } from 'react';
import { GameManager } from '../game/managers/GameManager';
import type { NationId } from '../App';
import type { Duel } from '../game/core/duel';
export type CanvasProps = {
  game: Duel;
  nation: NationId;
  paused: boolean;
  speed: number;
  update: () => void;
  leave: () => void;
};
export default function PixiGameCanvas({ game, nation, paused, speed, update, leave }: CanvasProps) {
  const host = useRef<HTMLDivElement>(null);
  const manager = useRef<GameManager | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!host.current) return;
    const gm = new GameManager(game, nation, update);
    manager.current = gm;
    gm.initialize(host.current).catch((err) => {
      if (manager.current === gm) {
        console.error(err);
        setError(true);
      }
    });
    return () => {
      manager.current = null;
      gm.destroy();
    };
  }, [game, nation, update]);
  useEffect(() => {
    if (manager.current) {
      manager.current.paused = paused;
      manager.current.speed = speed;
    }
  }, [speed, paused]);
  return (
    <>
      <div ref={host} />
      {error && (
        <div className="overlay">
          <section>
            No se pudo iniciar el mapa. Comprueba WebGL.
            <button type="button" onClick={leave}>
              Volver al lobby
            </button>
          </section>
        </div>
      )}
    </>
  );
}
