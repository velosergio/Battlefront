import { useCallback, useEffect, useRef, useState } from 'react';
import Swal from 'sweetalert2';
import type { NationId } from '../App';
import type { GameEndResult } from '../game/managers/GameManager';
import { GameHUD } from './GameHUD';
import { PixiGameCanvas, type PixiGameCanvasHandle } from './PixiGameCanvas';

const MATCH_DURATION_SEC = 600;

type Props = {
  playerName: string;
  nation: NationId;
  onGameEnd: (result: GameEndResult) => void;
};

export default function GameScreen({ playerName, nation, onGameEnd }: Props) {
  const [gold, setGold] = useState(100);
  const [timeLeftSec, setTimeLeftSec] = useState(MATCH_DURATION_SEC);
  const pixiRef = useRef<PixiGameCanvasHandle>(null);
  const gameEndedRef = useRef(false);

  const handleGameEnd = useCallback(
    (result: GameEndResult) => {
      if (gameEndedRef.current) return;
      gameEndedRef.current = true;
      onGameEnd(result);
    },
    [onGameEnd]
  );

  const handleGoldChange = useCallback((g: number) => {
    setGold(g);
  }, []);

  const handleInsufficientGold = useCallback(() => {
    void Swal.fire({
      icon: 'warning',
      title: 'Oro insuficiente',
      text: 'Necesitas más oro para esta mejora.',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2500,
    });
  }, []);

  useEffect(() => {
    gameEndedRef.current = false;
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeftSec((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (timeLeftSec !== 0 || gameEndedRef.current) return;
    pixiRef.current?.surrender();
  }, [timeLeftSec]);

  const onSurrender = useCallback(() => {
    void Swal.fire({
      title: '¿Rendirse?',
      text: 'La partida terminará en derrota.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, rendirme',
      cancelButtonText: 'Cancelar',
    }).then((r) => {
      if (r.isConfirmed) pixiRef.current?.surrender();
    });
  }, []);

  return (
    <div className="battlefront-game vh-100">
      <GameHUD
        playerName={playerName}
        nation={nation}
        gold={gold}
        timeLeftSec={timeLeftSec}
        onSurrender={onSurrender}
      />
      <div className="flex-grow-1 min-h-0">
        <PixiGameCanvas
          ref={pixiRef}
          onGameEnd={handleGameEnd}
          onGoldChange={handleGoldChange}
          onInsufficientGold={handleInsufficientGold}
        />
      </div>
    </div>
  );
}
