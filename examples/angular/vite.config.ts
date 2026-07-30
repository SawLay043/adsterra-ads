import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@adsterra-ad/angular': path.resolve(__dirname, '../../packages/angular/dist/index.js'),
      '@adsterra-ad/core': path.resolve(__dirname, '../../packages/core/src/index.ts'),
    },
  },
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    },
  },
});
