import { type FormEvent, useState } from 'react';
import type { NationId } from '../App';

type Props = {
  onStart: (name: string, nation: NationId) => void;
};

export function LobbyScreen({ onStart }: Props) {
  const [name, setName] = useState('Comandante');
  const [nation, setNation] = useState<NationId>('humanos');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim() || 'Comandante';
    onStart(trimmed, nation);
  }

  return (
    <div className="battlefront-lobby container-fluid vh-100 d-flex align-items-center justify-content-center">
      <div className="text-center">
        <h1 className="display-1 text-white mb-4">Battlefront</h1>
        <p className="lead text-white mb-4">
          RTS — Comanda tu ejército; la IA controla las unidades
        </p>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Iniciar partida vs IA</h5>
                <p className="card-text text-muted">Modo duelo — 10 minutos</p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3 text-start">
                    <label htmlFor="player-name" className="form-label">
                      Tu nombre
                    </label>
                    <input
                      id="player-name"
                      type="text"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Comandante"
                      autoComplete="username"
                    />
                  </div>

                  <div className="mb-3 text-start">
                    <label htmlFor="nation-select" className="form-label">
                      Nación
                    </label>
                    <select
                      id="nation-select"
                      className="form-select"
                      value={nation}
                      onChange={(e) => setNation(e.target.value as NationId)}
                    >
                      <option value="humanos">Humanos — mejoras de infantería</option>
                      <option value="orcos">Orcos — mejoras de asedio</option>
                    </select>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg">
                    Iniciar batalla
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
