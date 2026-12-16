export const infantryHero = { humanos: 'Bastian', orcos: 'Draka' };

const heroes = [
  infantryHero.humanos,
  'Cedric',
  'Helena',
  'Reynard',
  infantryHero.orcos,
  'Thara',
  'Azghar',
  'Zendara',
  'Adarath',
  'Selene',
  'Zu',
  'Ritz',
  'Nolan',
  'Isabela',
  'Durok',
  'Elara',
  'A1',
  'A2',
  'A3',
  'A4',
];

export function randomCommander(current: string) {
  const previous = current.trim().toLowerCase();
  const options = heroes.filter((name) => name.toLowerCase() !== previous);
  return options[Math.floor(Math.random() * options.length)];
}
