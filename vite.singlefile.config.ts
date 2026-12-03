import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * Inlines all generated CSS and JS chunks into a single self-contained HTML file
 * using a classic inline <script> (IIFE bundle) so double-clicking the HTML file
 * via `file://` works in Chrome, Safari, Edge, and Firefox with zero CORS issues.
 */
function offlineSingleFilePlugin(): Plugin {
  return {
    name: 'offline-singlefile',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlKey = Object.keys(bundle).find((key) => key.endsWith('.html'));
      if (!htmlKey) return;

      const htmlAsset = bundle[htmlKey];
      if (htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;
      const cssParts: string[] = [];
      const jsParts: string[] = [];

      for (const [fileName, item] of Object.entries(bundle)) {
        if (fileName === htmlKey) continue;
        if (item.type === 'asset' && fileName.endsWith('.css')) {
          cssParts.push(typeof item.source === 'string' ? item.source : Buffer.from(item.source).toString('utf8'));
          delete bundle[fileName];
        } else if (item.type === 'chunk' && fileName.endsWith('.js')) {
          jsParts.push(item.code);
          delete bundle[fileName];
        }
      }

      // Remove external stylesheet links and module script tags emitted by Vite
      html = html.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>\s*/gi, '');
      html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>\s*/gi, '');
      html = html.replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>\s*/gi, '');

      const inlinedCss = cssParts.join('\n').replace(/<\/style/gi, '<\\/style');
      const inlinedJs = jsParts.join('\n').replace(/<\/script/gi, '<\\/script');

      if (inlinedCss) {
        html = html.replace('</head>', () => `  <style>\n${inlinedCss}\n  </style>\n</head>`);
      }
      if (inlinedJs) {
        html = html.replace('</body>', () => `  <script>\n${inlinedJs}\n  </script>\n</body>`);
      }

      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), offlineSingleFilePlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
