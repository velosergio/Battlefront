export function time(s: number) {
  return [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

