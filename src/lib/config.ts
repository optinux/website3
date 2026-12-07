import type { SitemapOptions } from '@astrojs/sitemap';

export const THEME_MODES = ['auto', 'light', 'dark'] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export interface ThemeOptions {
  /** Default color theme mode */
  mode: ThemeMode;
  /** Whether visitors can switch the theme manually */
  enableUserChange?: boolean;
}

export type SocialLinkIconName =
  | 'dribbble'
  | 'facebook'
  | 'figma'
  | 'github'
  | 'instagram'
  | 'link'
  | 'mail'
  | 'notion'
  | 'rss'
  | 'threads'
  | 'x'
  | 'youtube';

export type SocialLinkIcon = SocialLinkIconName | { svg: string };

export interface SocialLink {
  icon: SocialLinkIcon;
  link: string;
  ariaLabel?: string;
}

export interface SlateConfig {
  /** Deployed site URL */
  site: string;
  /** Site language attribute (e.g. 'en-US') */
  lang?: string;
  /** Site author name (used in JSON-LD metadata) */
  author?: string;
  /** Color theme configuration */
  theme?: ThemeOptions;
  /** Avatar / default social preview image path */
  avatar?: string;
  /** Sitemap integration options */
  sitemap?: SitemapOptions;
  /** Website title */
  title: string;
  /** Website description */
  description: string;
  /** Show estimated reading time on posts */
  readTime?: boolean;
  /** Show last modified time (from git) on posts */
  lastModified?: boolean;
  /** Footer configuration */
  footer?: {
    copyright: string;
  };
  /** Follow RSS verification challenge */
  follow?: {
    feedId: string;
    userId: string;
  };
  /** Footer social links */
  socialLinks?: SocialLink[];
}

export interface ResolvedSlateConfig extends SlateConfig {
  lang: string;
  theme: Required<ThemeOptions>;
  readTime: boolean;
  lastModified: boolean;
}

const defaultTheme: Required<ThemeOptions> = {
  mode: 'auto',
  enableUserChange: true,
};

export function defineConfig(config: SlateConfig): ResolvedSlateConfig {
  return {
    lang: 'en-US',
    readTime: false,
    lastModified: false,
    ...config,
    theme: {
      ...defaultTheme,
      ...config.theme,
    },
  };
}
