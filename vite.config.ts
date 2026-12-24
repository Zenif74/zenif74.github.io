import { defineConfig } from 'vitest/config';
import { buildId } from './tools/build-id.ts';

export default defineConfig({
  base: './',
  plugins: [buildId()],
  build: { target: ['es2022', 'safari15.4'], chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
