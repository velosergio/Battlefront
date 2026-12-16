import { useReducer, useState } from 'react';
import type { NationId } from '../App';
import {
  type Building,
  type Side,
  createDuel,
  lanes,
  sides,
  limit,
  buildings,
  centerLife,
  waveInterval,
  pulseInterval,
  pressureDamage,
  income,
  surrender,
} from '../game/core/duel';
import { PixiGameCanvas } from './PixiGameCanvas';
import { GameHUD } from './GameHUD';
import { Emblem } from './Emblem';

function time(s: number) {
  return [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}
type Props = { name: string; nation: NationId; restart: () => void; leave: () => void };
export default function GameScreen({ name, nation, restart, leave }: Props) {
  const [game] = useState(() => createDuel(Math.floor(Math.random() * 3)));
  const [, update] = useReducer((n) => n + 1, 0);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [building, select] = useState<Building>('Centro');
  const [owner, setOwner] = useState<Side>(0);
  const [home, away] = game.bases;
  const rival = nation === 'humanos' ? 'orcos' : 'humanos';
  const stopped = paused || confirm || !!game.reason;
  return (
    <main className="battle">
      <header>
        <strong>Battlefront</strong>
        <b className="gold">
          ⬡ {home.gold} oro　+{income(home.levels.Centro)}/s
        </b>
        <time>{time(limit - game.second)}</time>
        <nav>
          {[1, 2, 4].map((n) => (
            <button type="button" key={n} aria-pressed={n === speed} onClick={() => setSpeed(n)}>
              {n}×
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Reanudar' : 'Pausa'}
        </button>
        <button type="button" onClick={() => setConfirm(true)}>
          Rendirse
        </button>
      </header>
      <div className="layout">
        <article>
          <div className="score">
            {sides.map((side) => (
              <div key={side} className={side ? 'enemy' : ''}>
                <Emblem nation={side ? rival : nation} />
                <div>
                  <div>
                    <b>
                      {side ? 'IA' : name} · {side ? rival : nation}
                    </b>
                    <span>
                      {game.bases[side].hp} / {centerLife}
                    </span>
                  </div>
                  <div className="bar">
                    <div style={{ width: `${(game.bases[side].hp * 100) / centerLife}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="board">
            <PixiGameCanvas
              game={game}
              nation={nation}
              speed={speed}
              paused={stopped}
              update={update}
              leave={leave}
            />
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
                    style={{
                      left: `${side ? 100 - x : x}%`,
                      top: `${center ? 50 : 20.4 + 29.3 * lanes.indexOf(key)}%`,
                    }}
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
            <span>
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
        <div className="overlay">
          <section>
            {game.reason ? (
              <>
                <small>{game.reason}</small>
                <h2>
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
                <h2>¿Rendirte?</h2>
                <p>Perderás esta partida.</p>
                <button type="button" className="primary" onClick={() => setConfirm(false)}>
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
        </div>
      )}
    </main>
  );
}
