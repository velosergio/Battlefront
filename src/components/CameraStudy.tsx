import { useEffect, useRef, useState } from 'react';
import type { Building } from '../game/core/duel';
import { sampleDuel } from '../game/art/diorama';
import { mountStudy, type View } from '../game/art/study';
import { GameHUD } from './GameHUD';
import { Resources, Score } from './Score';

export default function CameraStudy() {
  const [game] = useState(() => {
    const sample = sampleDuel();
    if (new URLSearchParams(window.location.search).has('modelos')) {
      Object.assign(sample.bases[0].levels, { Norte: 1, Frente: 2, Sur: 3 });
    }
    return sample;
  });
  const [view, setView] = useState<View>('Cenital');
  const [building, select] = useState<Building>('Norte');
  const [gray, setGray] = useState(false);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const study = useRef<ReturnType<typeof mountStudy> | null>(null);
  useEffect(() => {
    if (!canvas.current) return;
    try {
      const board = mountStudy(canvas.current, game);
      study.current = board;
      board.prepared.catch((error) => {
        if (study.current !== board) return;
        console.error(error);
        board.dispose();
        setFailed(true);
      });
    } catch (error) {
      console.error(error);
      setFailed(true);
    }
    return () => {
      study.current?.dispose();
      study.current = null;
    };
  }, [game]);
  useEffect(() => study.current?.update(view, building), [view, building]);

  return (
    <main className="battle" style={{ filter: gray ? 'grayscale(1)' : undefined }}>
      <header>
        <Resources game={game} />
        <nav aria-label="Cámara">
          {(['Isométrica', 'Cenital'] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {v}
            </button>
          ))}
        </nav>
        <button type="button" aria-pressed={gray} onClick={() => setGray(!gray)}>
          Escala de grises
        </button>
        <button type="button" onClick={() => window.location.assign(window.location.pathname)}>
          Volver al lobby
        </button>
      </header>
      <div className="layout">
        <article>
          <Score game={game} name="Comandante" nation="humanos" />
          <div className="board" style={{ background: '#091720' }}>
            {failed ? (
              <p role="alert">No se pudo abrir el diorama. Comprueba WebGL 2 o vuelve al lobby.</p>
            ) : (
              <canvas
                ref={canvas}
                style={{ height: '100%', position: 'absolute' }}
                aria-label="Diorama de Humanos y Orcos en tres carriles"
              />
            )}
          </div>
          <footer>
            <b>Vista fija · {game.second} s</b>
            <span>La línea punteada marca el límite de presión.</span>
            <b>Marco blanco · {building}</b>
          </footer>
        </article>
        <GameHUD
          game={game}
          owner={0}
          building={building}
          nation="humanos"
          update={() => {}}
          stopped
          choose={select}
        />
      </div>
    </main>
  );
}
