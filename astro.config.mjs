import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkGemoji from 'remark-gemoji';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import codeImport from 'remark-code-import';
import remarkBlockContainers from 'remark-block-containers';
import astroExpressiveCode from 'astro-expressive-code';
import rehypeFigure from 'rehype-figure';

import { remarkModifiedTime } from './plugins/remark-modified-time';
import { remarkReadingTime } from './plugins/remark-reading-time';
import slateConfig from './slate.config';

const remarkPlugins = [
  remarkGemoji,
  remarkMath,
  codeImport,
  remarkBlockContainers,
  ...(slateConfig.lastModified ? [remarkModifiedTime] : []),
  ...(slateConfig.readTime ? [remarkReadingTime] : []),
];

// https://astro.build/config
export default defineConfig({
  site: slateConfig.site,
  integrations: [
    astroExpressiveCode({
      themes: ['catppuccin-latte', 'catppuccin-mocha'],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
      styleOverrides: {
        borderRadius: '0.75rem',
        borderColor: 'var(--ctp-surface0)',
        codeBackground: 'var(--ctp-mantle)',
        focusBorder: 'var(--ctp-accent)',
        frames: {
          editorBackground: 'var(--ctp-mantle)',
          terminalBackground: 'var(--ctp-mantle)',
          editorActiveTabForeground: 'var(--ctp-accent)',
          editorActiveTabIndicatorTopColor: 'var(--ctp-accent)',
        },
      },
    }),
    mdx(),
    sitemap(slateConfig.sitemap),
  ],
  markdown: {
    remarkPlugins,
    rehypePlugins: [rehypeKatex, rehypeFigure],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
