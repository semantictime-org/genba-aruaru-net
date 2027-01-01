import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import ads from './src/data/ads.json' with { type: 'json' };

// AdSense が対応する CSP は nonce 方式だけで、静的なサイトでは作れない。広告を入れたときだけ CSP を外す

export default defineConfig({
  site: 'https://genba.semantictime.net',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
  security: {
    csp:
      ads.adsenseClient === null
        ? {
            scriptDirective: { resources: ["'self'"] },
            directives: [
              "default-src 'self'",
              "img-src 'self' data:",
              "font-src 'self'",
              'frame-src https://www.youtube-nocookie.com',
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ],
          }
        : false,
  },
  fonts: [
    {
      name: 'Yusei Magic',
      cssVariable: '--font-pen',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      subsets: ['japanese', 'latin'],
      fallbacks: ['Hiragino Maru Gothic ProN', 'sans-serif'],
      optimizedFallbacks: false,
    },
    {
      name: 'BIZ UDPGothic',
      cssVariable: '--font-body',
      provider: fontProviders.google(),
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['japanese', 'latin'],
      fallbacks: ['Hiragino Sans', 'Yu Gothic Medium', 'Meiryo', 'sans-serif'],
      optimizedFallbacks: false,
    },
  ],
});
