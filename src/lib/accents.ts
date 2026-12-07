export const CATPPUCCIN_ACCENTS = [
  'teal',
  'lavender',
  'mauve',
  'pink',
  'maroon',
  'yellow',
] as const;

export type CatppuccinAccent = (typeof CATPPUCCIN_ACCENTS)[number];

export const DEFAULT_ACCENT: CatppuccinAccent = 'mauve';

export function isCatppuccinAccent(value: string | null): value is CatppuccinAccent {
  return value !== null && (CATPPUCCIN_ACCENTS as readonly string[]).includes(value);
}
