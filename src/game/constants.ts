export const GAME_CONFIG = {
  WIDTH: 900,
  HEIGHT: 500,
  BACKGROUND_COLOR: 0x4e944f,
  ANTIALIAS: true,
} as const;

export const BASE_COORDS = {
  BASE_Y: 250,
  BASE_MARGIN: 120,
  BARRACON_OFFSET_Y: 60,
  TORRETA_OFFSET_X: 60,
  TORRETA_OFFSET_Y: 80,
} as const;

export const BUILDING_TYPES = {
  CENTRO_URBANO: 'centro urbano',
  BARRACON: 'barracon',
  TORRETA: 'torreta',
} as const;

export type BuildingId =
  | 'player_centro'
  | 'player_barracon'
  | 'player_torreta1'
  | 'player_torreta2'
  | 'ia_centro'
  | 'ia_barracon'
  | 'ia_torreta1'
  | 'ia_torreta2';

export const BUILDING_CONFIG: Record<
  BuildingId,
  { nivel: number; max: number; base: number; color: number }
> = {
  player_centro: { nivel: 1, max: 3, base: 100, color: 0x8ecae6 },
  player_barracon: { nivel: 1, max: 3, base: 50, color: 0xb7e4c7 },
  player_torreta1: { nivel: 1, max: 3, base: 75, color: 0xf9c74f },
  player_torreta2: { nivel: 1, max: 3, base: 75, color: 0xf9c74f },
  ia_centro: { nivel: 1, max: 3, base: 100, color: 0xffb4a2 },
  ia_barracon: { nivel: 1, max: 3, base: 50, color: 0xffd6a5 },
  ia_torreta1: { nivel: 1, max: 3, base: 75, color: 0xf9844a },
  ia_torreta2: { nivel: 1, max: 3, base: 75, color: 0xf9844a },
};

export const UNIT_CONFIG = {
  VELOCIDAD: 1.2,
  RADIO: 16,
  TIEMPO_GENERACION: 5000,
  VIDA_MAX: 100,
  DAÑO_BASE: 25,
  DAÑO_INCREMENTO: 15,
  DAÑO_REFLETADO: 20,
} as const;

export const COLORS = {
  PLAYER_UNIT: 0x197278,
  IA_UNIT: 0xc1121f,
  HEALTH_GOOD: 0x4caf50,
  HEALTH_WARNING: 0xff9800,
  HEALTH_DANGER: 0xf44336,
  BUTTON_ACTIVE: 0x222222,
  BUTTON_DISABLED: 0x888888,
  ATTACK_FLASH: 0xffe066,
} as const;

export const UI_CONFIG = {
  HEALTH_BAR_WIDTH: 60,
  HEALTH_BAR_HEIGHT: 7,
  HEALTH_BAR_OFFSET_Y: 45,
  UNIT_HEALTH_BAR_WIDTH: 32,
  UNIT_HEALTH_BAR_HEIGHT: 5,
  UNIT_HEALTH_BAR_OFFSET_Y: 8,
} as const;
