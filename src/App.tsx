import { lazy, Suspense, useCallback, useState } from 'react';
import Swal from 'sweetalert2';
import { LobbyScreen } from './components/LobbyScreen';

const GameScreen = lazy(() => import('./components/GameScreen'));

export type NationId = 'humanos' | 'orcos';

export default function App() {
  const [phase, setPhase] = useState<'lobby' | 'game'>('lobby');
  const [gameKey, setGameKey] = useState(0);
  const [playerName, setPlayerName] = useState('Comandante');
  const [nation, setNation] = useState<NationId>('humanos');

  const handleStart = useCallback((name: string, selectedNation: NationId) => {
    setPlayerName(name);
    setNation(selectedNation);
    setGameKey((k) => k + 1);
    setPhase('game');
  }, []);

  const handleGameEnd = useCallback(
    (result: 'victory' | 'defeat') => {
      const title = result === 'victory' ? 'Victoria' : 'Derrota';
      const text =
        result === 'victory'
          ? 'Has destruido la base enemiga.'
          : 'Tu base ha sido destruida o se acabó el tiempo.';
      void Swal.fire({
        title,
        text,
        icon: result === 'victory' ? 'success' : 'error',
        confirmButtonText: 'Volver al lobby',
      }).then(() => setPhase('lobby'));
    },
    []
  );

  return (
    <>
      {phase === 'lobby' && <LobbyScreen onStart={handleStart} />}
      {phase === 'game' && (
        <Suspense
          fallback={
            <div className="vh-100 d-flex align-items-center justify-content-center text-white battlefront-loading">
              Cargando partida…
            </div>
          }
        >
          <GameScreen
            key={gameKey}
            playerName={playerName}
            nation={nation}
            onGameEnd={handleGameEnd}
          />
        </Suspense>
      )}
    </>
  );
}
