import { resolve } from 'node:path'
import swc from 'unplugin-swc'
import TsConfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['**/*.e2e-spec.ts'],
    globals: true,
    root: './',
    setupFiles: ['./test/setup-e2e.ts']
  },
  plugins: [
    TsConfigPaths(),
    swc.vite({
      module: { type: 'es6' }
    })
  ],
  resolve: {
    alias: {
      src: resolve(__dirname, './src')
    }
  }
})
