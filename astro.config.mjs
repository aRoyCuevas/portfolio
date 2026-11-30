// Portfolio: sitio estático en Astro, servido por GitHub Pages bajo /portfolio/
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const sans = './node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2';
const mono = (w) => `./node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff2`;

export default defineConfig({
  site: 'https://aroycuevas.github.io',
  base: '/portfolio/',
  build: { format: 'preserve', inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
  markdown: { syntaxHighlight: false },
  i18n: { defaultLocale: 'en', locales: ['en', 'es'], routing: { prefixDefaultLocale: false } },
  // Fuentes locales desde npm: el build no necesita red
  fonts: [
    { provider: fontProviders.local(), name: 'Schibsted Grotesk', cssVariable: '--font-schibsted', fallbacks: ['sans-serif'],
      options: { variants: [{ weight: '400 700', style: 'normal', src: [sans] }] } },
    { provider: fontProviders.local(), name: 'IBM Plex Mono', cssVariable: '--font-plex', fallbacks: ['monospace'],
      options: { variants: [{ weight: 400, style: 'normal', src: [mono(400)] }, { weight: 500, style: 'normal', src: [mono(500)] }] } },
  ],
  security: {
    csp: {
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
      directives: ["default-src 'self'", "img-src 'self'", "font-src 'self'", "connect-src 'none'", "object-src 'none'", "form-action 'none'", "base-uri 'self'"],
    },
  },
});
