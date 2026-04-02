import type { NationId } from '../App';

const NATION_LABEL: Record<NationId, string> = {
  humanos: 'Humanos',
  orcos: 'Orcos',
};

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

type Props = {
  playerName: string;
  nation: NationId;
  gold: number;
  timeLeftSec: number;
  onSurrender: () => void;
};

export function GameHUD({ playerName, nation, gold, timeLeftSec, onSurrender }: Props) {
  return (
    <div className="row bg-dark battlefront-game-header text-white p-2 m-0 flex-shrink-0">
      <div className="col-md-3">
        <h5 className="mb-0 text-truncate">
          {playerName} ({NATION_LABEL[nation]})
        </h5>
      </div>
      <div className="col-md-3">
        <h5 className="mb-0">
          Oro: <span>{gold}</span>
        </h5>
      </div>
      <div className="col-md-3">
        <h5 className="mb-0">Tiempo: {formatTime(timeLeftSec)}</h5>
      </div>
      <div className="col-md-3 text-md-end">
        <button type="button" className="btn btn-danger btn-sm" onClick={onSurrender}>
          Rendirse
        </button>
      </div>
    </div>
  );
}
