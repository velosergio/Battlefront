'use client';

import dynamic from 'next/dynamic';

const Game = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => <main className="lobby">Preparando el frente…</main>,
});

export default function GameClient({ children }: { children: React.ReactNode }) {
  return <Game account={children} />;
}
