import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'json-summary'],
      reportsDirectory: 'coverage',
      include: [
        'src/core/**/*.ts',
        'src/subjects/math/anim/graphTicks.ts',
        'src/subjects/math/anim/graphLayout.ts',
        'src/subjects/math/anim/useEqualAxes.ts'
      ],
      exclude: ['src/core/types.ts'],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80
      }
    }
  }
})
