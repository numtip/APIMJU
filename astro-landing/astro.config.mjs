import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://apis.mju.ac.th',
  integrations: [],
  vite: {
    ssr: {
      external: ['astro']
    }
  },
  build: {
    format: 'file'
  },
  outDir: './dist'
});
