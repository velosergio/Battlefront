import type { NationId } from '../App';
export function Emblem({ nation }: { nation: NationId }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" width="42" fill="currentColor">
      <path
        d={
          nation === 'humanos'
            ? 'M2 9L18 14V21L5 16ZM6 20L18 24V31L11 28ZM46 9L30 14V21L43 16ZM42 20L30 24V31L37 28ZM24 3L28 11V35L24 44L20 35V11Z'
            : 'M2 5L12 19L18 12L24 18L30 12L36 19L46 5L41 26L34 31L32 39L24 45L16 39L14 31L7 26ZM12 22L18 29L22 26ZM36 22L30 29L26 26ZM19 38L22 40L20 32ZM29 38L26 40L28 32Z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
}
