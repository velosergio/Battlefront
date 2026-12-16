import { infantryHero } from '../game/heroes';
import type { NationId } from '../App';
import {
  type Building,
  type Duel,
  type Side,
  buy,
  damage,
  income,
  price,
  buildings,
  maxLevel,
  heroLife,
  heroBonus,
  heroCost,
} from '../game/core/duel';
type Props = {
  game: Duel;
  owner: Side;
  building: Building;
  nation: NationId;
  update: () => void;
  stopped: boolean;
  choose: (key: Building) => void;
};

export function GameHUD({ game, owner, building, nation, update, stopped, choose }: Props) {
  const base = game.bases[owner];
  const level = base.levels[building];
  const center = building === 'Centro';
  const cost = price(building, level);
  const hero = infantryHero[nation];
  const active = game.units.find((u) => u.side === 0 && u.hero);
  function purchase(hero = false) {
    if (!stopped && buy(game, 0, { owner, building, level, hero })) update();
  }
  return (
    <aside>
      <small>Tu base</small>
      <div className="list">
        {buildings.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={!owner && building === key}
            onClick={() => choose(key)}
          >
            {key === 'Centro' ? 'Centro urbano' : `Barracón · ${key}`}
            <span>Nv. {game.bases[0].levels[key]}</span>
          </button>
        ))}
      </div>
      <section className={owner ? 'enemy' : ''}>
        <small>
          {owner ? 'Rival · Solo lectura' : 'Edificio propio'}　/　Nv. {level}
        </small>
        <h3>{center ? 'Centro urbano' : `Barracón · ${building}`}</h3>
        <p>
          {center ? 'Ingreso por segundo' : 'Daño por soldado'}
          <br />
          <b>
            {center ? income(level) : damage(level)}
            {level < maxLevel && !owner
              ? ` → ${center ? income(level + 1) : damage(level + 1)}`
              : ''}
            {center ? ' oro' : ' PV'}
          </b>
        </p>
        {owner ? (
          <p>Selecciona un edificio de tu base para mejorarlo.</p>
        ) : (
          <>
            <button
              className="primary"
              type="button"
              disabled={stopped || level >= maxLevel || base.gold < cost}
              onClick={() => purchase()}
            >
              {level >= maxLevel
                ? 'Nivel máximo'
                : base.gold < cost
                  ? `Faltan ${cost - base.gold} de oro`
                  : `Mejorar · ${cost} oro`}
            </button>
            {level < maxLevel && (
              <em>
                {center ? 'Desde el próximo segundo' : 'Desde la próxima oleada'} · Coste {cost}
              </em>
            )}
            {!center && (
              <div className="hero">
                <b>
                  {hero} · {heroLife} PV
                </b>
                <em>
                  Refuerza la próxima oleada con un héroe que inflige {heroBonus} más de daño que un
                  soldado.
                </em>
                <button
                  type="button"
                  disabled={stopped || !!base.hero || !!active || base.gold < heroCost}
                  onClick={() => purchase(true)}
                >
                  {active
                    ? `En combate · ${active.lane}`
                    : base.hero
                      ? `En espera · ${base.hero}`
                      : `Invocar · ${heroCost} oro`}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </aside>
  );
}
