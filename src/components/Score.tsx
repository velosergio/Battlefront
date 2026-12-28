import { time } from './time';
import type { NationId } from '../App';
import { type Duel, income, limit, sides, centerLife } from '../game/core/duel';
import { Emblem } from './Emblem';

export function Score({ game, name, nation }: { game: Duel; name: string; nation: NationId }) {
  const rival = nation === 'humanos' ? 'orcos' : 'humanos';
  return (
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
  );
}

export function Resources({ game }: { game: Duel }) {
  const home = game.bases[0];
  return (
    <>
      <strong>Battlefront</strong>
      <b className="gold">
        <span>
          <span aria-hidden="true">⬡ </span>
          {home.gold} oro
        </span>
        <span>+{income(home.levels.Centro)}/s</span>
      </b>
      <span>
        <span className="visually-hidden">Tiempo restante </span>
        <time dateTime={`PT${limit - game.second}S`}>{time(limit - game.second)}</time>
      </span>
    </>
  );
}
