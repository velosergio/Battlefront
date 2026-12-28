import { lazy, Suspense, useState } from 'react';
import { LobbyScreen } from './components/LobbyScreen';
const CameraStudy = lazy(() => import('./components/CameraStudy'));
const GameScreen = lazy(() => import('./components/GameScreen'));
export type NationId = 'humanos' | 'orcos';
export default function App() {
  const [player, setPlayer] = useState({
    name: 'Comandante',
    nation: 'humanos' as NationId,
    pilot: false,
  });
  const [match, setMatch] = useState(0);
  if (new URLSearchParams(window.location.search).has('camaras'))
    return (
      <Suspense fallback={<main>Preparando el diorama…</main>}>
        <CameraStudy />
      </Suspense>
    );
  if (!match)
    return (
      <LobbyScreen
        {...player}
        onStart={(name, nation, pilot) => {
          setPlayer({ name, nation, pilot });
          setMatch(1);
        }}
      />
    );
  return (
    <Suspense fallback={<main>Preparando el frente…</main>}>
      <GameScreen
        key={match}
        {...player}
        restart={() => setMatch(match + 1)}
        leave={() => setMatch(0)}
      />
    </Suspense>
  );
}
