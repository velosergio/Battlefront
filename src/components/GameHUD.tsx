import { useEffect, useState } from 'react';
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
  const stat = center ? income : damage;
  const unit = center ? 'oro/s' : 'PV';
  const canUpgrade = !owner && level < maxLevel;
  const [receipt, setReceipt] = useState('');
  useEffect(() => {
    if (!receipt) return;
    const timer = window.setTimeout(() => setReceipt(''), 3500);
    return () => window.clearTimeout(timer);
  }, [receipt]);

  function purchase(summon = false) {
    if (stopped || !buy(game, 0, { owner, building, level, hero: summon })) return;
    setReceipt(
      summon
        ? `${hero} irá a ${building} · −${heroCost} oro`
        : `${building} subió a nivel ${level + 1} · −${cost} oro`,
    );
    update();
  }
  return (
    <aside aria-label="Gestión de edificios">
      <div className="base-title">
        <small>Tu base</small>
        <span>{game.bases[0].spent} oro invertido</span>
      </div>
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
        <div className="comparison">
          <span>{center ? 'Ingreso' : 'Daño por soldado'}</span>
          <b>
            {stat(level)} {unit}
            {canUpgrade && (
              <strong>
                {' '}
                → {stat(level + 1)} {unit}
              </strong>
            )}
          </b>
        </div>
        {owner ? (
          <p>Selecciona un edificio de tu base para mejorarlo.</p>
        ) : (
          <>
            <button
              className="primary"
              type="button"
              aria-disabled={stopped || !canUpgrade || base.gold < cost}
              onClick={() => purchase()}
            >
              {!canUpgrade ? 'Nivel máximo' : `Mejorar · ${cost} oro`}
            </button>
            {canUpgrade && (
              <div className="forecast">
                <span>{center ? 'Desde el próximo segundo' : 'Desde la próxima oleada'}</span>
                {base.gold < cost ? (
                  <b>Faltan {cost - base.gold} de oro</b>
                ) : (
                  <b>Saldo tras mejorar · {base.gold - cost} oro</b>
                )}
              </div>
            )}
            {!center && (
              <div className="hero">
                <b>
                  {hero} · {heroLife} PV
                </b>
                <em>Próxima oleada · +{heroBonus} de daño frente a un soldado.</em>
                <button
                  type="button"
                  aria-disabled={stopped || !!base.hero || !!active || base.gold < heroCost}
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
      <div className="receipt" role="status">
        {receipt}
      </div>
    </aside>
  );
}
