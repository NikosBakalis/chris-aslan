import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});
