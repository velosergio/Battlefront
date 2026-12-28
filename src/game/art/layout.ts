import { lanes, type Building, type Side } from '../core/duel';

export const laneZ = [3.4, 0, -3.4];
export const fieldWidth = 25;
export const keepX = 10.85;
export const barracksX = 8.7;

// El lienzo del duelo mantiene la relación 1000:540.
export function targetPosition(side: Side, key: Building) {
  const center = key === 'Centro';
  const x = (side ? 1 : -1) * (center ? keepX : barracksX);
  const z = center ? 0 : laneZ[lanes.indexOf(key)];
  return {
    left: `${50 + (100 * x) / fieldWidth}%`,
    top: `${50 - (100 * z) / (fieldWidth * 0.54)}%`,
  };
}
