export const CATPPUCCIN_ACCENTS = [
  'mauve',
  'pink',
  'flamingo',
  'rosewater',
  'red',
  'maroon',
  'peach',
  'yellow',
  'green',
  'teal',
  'sky',
  'sapphire',
  'blue',
  'lavender',
] as const;

export type CatppuccinAccent = (typeof CATPPUCCIN_ACCENTS)[number];

export const DEFAULT_ACCENT: CatppuccinAccent = 'mauve';

export function isCatppuccinAccent(value: string | null): value is CatppuccinAccent {
  return value !== null && (CATPPUCCIN_ACCENTS as readonly string[]).includes(value);
}
