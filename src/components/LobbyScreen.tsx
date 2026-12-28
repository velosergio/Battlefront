import { infantryHero, randomCommander } from '../game/heroes';
import { useState } from 'react';
import type { NationId } from '../App';
import { Emblem } from './Emblem';
type Props = {
  account?: React.ReactNode;
  name: string;
  nation: NationId;
  pilot: boolean;
  onStart: (name: string, nation: NationId, pilot: boolean) => void;
};

export function LobbyScreen(props: Props) {
  const [name, setName] = useState(props.name);
  const [nation, setNation] = useState(props.nation);
  const [pilot, setPilot] = useState(props.pilot);
  return (
    <main className="lobby">
      {props.account}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          props.onStart(name.trim() || 'Comandante', nation, pilot);
        }}
      >
        <small>Duelo contra IA　 /　10 min</small>
        <h1>Battlefront</h1>
        <p>
          Destruye el centro rival o termina con más vida. Tus tropas avanzan solas por tres
          carriles. Tú decides dónde invertir el oro.
        </p>
        <label htmlFor="name">Nombre del comandante</label>
        <div className="commander">
          <input
            id="name"
            maxLength={20}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Comandante"
          />
          <button
            type="button"
            title="Nombre de héroe al azar"
            aria-label="Nombre de héroe al azar"
            onClick={() => setName(randomCommander(name))}
          >
            <svg
              aria-hidden="true"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h2c5 0 9 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3.5M14 9.5C16 7 17 6 19 6h2m-3-3 3 3-3 3" />
            </svg>
          </button>
        </div>
        <fieldset>
          <legend>Nación</legend>
          <div className="choices">
            {(['humanos', 'orcos'] as const).map((n) => (
              <button
                type="button"
                key={n}
                aria-pressed={nation === n}
                onClick={() => setNation(n)}
              >
                <Emblem nation={n} />
                <span>
                  {n === 'humanos' ? 'Humanos' : 'Orcos'}
                  <em>{infantryHero[n]}</em>
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        {!props.account && (
          <label className="pilot">
            <input type="checkbox" checked={pilot} onChange={(e) => setPilot(e.target.checked)} />
            Usar tablero 3D experimental
          </label>
        )}
        <button className="primary" type="submit">
          Iniciar batalla <span aria-hidden="true">››</span>
        </button>
      </form>
    </main>
  );
}
