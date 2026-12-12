import { defineConfig } from 'vite';
import { renderPortfolio } from './src/scripts/render-portfolio.mjs';

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml: { order: 'pre', handler: renderPortfolio },
  }],
  build: {
    rollupOptions: {
      input: mode === 'pages' ? 'index.html' : { showcase: 'index.html', study: 'study.html' },
    },
  },
}));
