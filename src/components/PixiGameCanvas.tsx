import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { GameManager, type GameEndResult } from '../game/managers/GameManager';

export type PixiGameCanvasHandle = {
  surrender: () => void;
};

type Props = {
  onGameEnd: (result: GameEndResult) => void;
  onGoldChange: (gold: number) => void;
  onInsufficientGold: () => void;
};

export const PixiGameCanvas = forwardRef<PixiGameCanvasHandle, Props>(function PixiGameCanvas(
  { onGameEnd, onGoldChange, onInsufficientGold },
  ref
) {
  const containerRef = useRef<HTMLElement>(null);
  const gameRef = useRef<GameManager | null>(null);

  useImperativeHandle(ref, () => ({
    surrender: () => {
      gameRef.current?.surrender();
    },
  }));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const gm = new GameManager({
      onGameEnd,
      onGoldChange,
      onInsufficientGold,
    });
    gameRef.current = gm;
    gm.initialize(el);

    return () => {
      gameRef.current = null;
      gm.destroy();
    };
  }, [onGameEnd, onGoldChange, onInsufficientGold]);

  return (
    <section
      ref={containerRef}
      className="battlefront-game-canvas-wrap w-100 h-100 d-flex align-items-center justify-content-center"
      aria-label="Campo de batalla"
    />
  );
});
