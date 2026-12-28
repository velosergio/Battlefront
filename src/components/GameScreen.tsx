import { lazy, Suspense, useLayoutEffect, useReducer, useRef, useState } from 'react';
import type { NationId } from '../App';
import {
  type Building,
  type Side,
  createDuel,
  lanes,
  sides,
  buildings,
  waveInterval,
  pulseInterval,
  pressureDamage,
  surrender,
} from '../game/core/duel';
import { Resources, Score } from './Score';
import { GameHUD } from './GameHUD';
import { Emblem } from './Emblem';

import { time } from './time';
import { targetPosition } from '../game/art/layout';

const PixiGameCanvas = lazy(() => import('./PixiGameCanvas'));
const BabylonCanvas = lazy(() => import('./BabylonCanvas'));
type Props = {
  pilot: boolean;
  name: string;
  nation: NationId;
  restart: () => void;
  leave: () => void;
};
export default function GameScreen({ pilot, name, nation, restart, leave }: Props) {
  const [game] = useState(() => {
    const seed = new URLSearchParams(window.location.search).get('semilla');
    return createDuel(seed && /^[012]$/.test(seed) ? Number(seed) : Math.floor(Math.random() * 3));
  });
  const [, update] = useReducer((n) => n + 1, 0);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [building, select] = useState<Building>('Centro');
  const [owner, setOwner] = useState<Side>(0);
  const [home, away] = game.bases;
  const rival = nation === 'humanos' ? 'orcos' : 'humanos';
  const stopped = paused || confirm || !!game.reason;
  const dialog = useRef<HTMLDialogElement>(null);
  const surrenderButton = useRef<HTMLButtonElement>(null);
  function cancelSurrender() {
    dialog.current?.close();
    setConfirm(false);
    surrenderButton.current?.focus();
  }
  const result = !!game.reason;
  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!modal || (!confirm && !result)) return;
    modal.showModal();
    return () => modal.close();
  }, [confirm, result]);
  const Canvas = pilot ? BabylonCanvas : PixiGameCanvas;
  return (
    <main className="battle">
      <header>
        <Resources game={game} />
        <nav aria-label="Velocidad del duelo">
          {[1, 2, 4].map((n) => (
            <button type="button" key={n} aria-pressed={n === speed} onClick={() => setSpeed(n)}>
              {n}×
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Reanudar' : 'Pausa'}
        </button>
        <button ref={surrenderButton} type="button" onClick={() => setConfirm(true)}>
          Rendirse
        </button>
      </header>
      <div className="layout">
        <article>
          <Score game={game} name={name} nation={nation} />
          <div className={pilot ? 'board miniature' : 'board'}>
            <Suspense fallback={<p>Preparando el tablero…</p>}>
              <Canvas
                game={game}
                nation={nation}
                speed={speed}
                paused={stopped}
                update={update}
                leave={leave}
              />
            </Suspense>
            {sides.map((side) =>
              buildings.map((key) => {
                const center = key === 'Centro';
                const x = center ? 4.3 : 11.3;
                return (
                  <button
                    key={side + key}
                    type="button"
                    className={`base ${side ? 'enemy ' : ''}${center ? 'city' : ''}`}
                    aria-label={
                      (center ? 'Centro urbano' : `Barracón ${key}`) + (side ? ' rival' : ' propio')
                    }
                    aria-pressed={building === key && owner === side}
                    style={
                      pilot
                        ? targetPosition(side, key)
                        : {
                            left: `${side ? 100 - x : x}%`,
                            top: `${center ? 50 : 20.4 + 29.3 * lanes.indexOf(key)}%`,
                          }
                    }
                    onClick={() => {
                      select(key);
                      setOwner(side);
                    }}
                  >
                    {center ? (
                      <Emblem nation={side ? rival : nation} />
                    ) : (
                      <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
                        <path d="M3 32V13L20 4L37 13V32H30V18H10V32ZM13 22H27V25H13ZM13 29H27V32H13Z" />
                      </svg>
                    )}
                    <span>
                      {key} · {game.bases[side].levels[key]}
                    </span>
                  </button>
                );
              }),
            )}
            {paused && (
              <button className="resume" type="button" onClick={() => setPaused(false)}>
                Reanudar partida
              </button>
            )}
          </div>
          <footer>
            <b>Oleada en {waveInterval - (game.second % waveInterval)} s</b>
            <span role="status" className={home.pressure || away.pressure ? 'pressure' : ''}>
              {home.pressure || away.pressure
                ? `Presión · ${home.pressure ? `−${home.pressure} a tu centro ` : ''}${away.pressure ? `−${away.pressure} al rival` : ''}`
                : `Cruza la línea central para infligir ${pressureDamage} de daño cada ${pulseInterval} s.`}
            </span>
            <b>Pulso en {pulseInterval - (game.second % pulseInterval)} s</b>
          </footer>
        </article>
        <GameHUD
          game={game}
          owner={owner}
          building={building}
          nation={nation}
          update={update}
          stopped={stopped}
          choose={(key) => {
            select(key);
            setOwner(0);
          }}
        />
      </div>
      {(confirm || game.reason) && (
        <dialog
          key={result ? 'resultado' : 'rendicion'}
          ref={dialog}
          className="overlay"
          aria-labelledby="decision"
          onCancel={(event) => {
            event.preventDefault();
            if (!result) cancelSurrender();
          }}
        >
          <section>
            {game.reason ? (
              <>
                <small>{game.reason}</small>
                <h2 id="decision">
                  {game.winner === null ? 'Empate' : game.winner === 0 ? 'Victoria' : 'Derrota'}
                </h2>
                <p>
                  Duración {time(game.second)} · {home.spent} de oro invertido
                </p>
                <p>
                  Tu centro {home.hp} PV　 /　 Rival {away.hp} PV
                </p>
                <button type="button" className="primary" onClick={restart}>
                  Otra partida
                </button>
                <button type="button" onClick={leave}>
                  Volver al lobby
                </button>
              </>
            ) : (
              <>
                <h2 id="decision">¿Rendirte?</h2>
                <p>Perderás esta partida.</p>
                <button type="button" className="primary" onClick={cancelSurrender}>
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    surrender(game);
                    setConfirm(false);
                  }}
                >
                  Confirmar rendición
                </button>
              </>
            )}
          </section>
        </dialog>
      )}
    </main>
  );
}
