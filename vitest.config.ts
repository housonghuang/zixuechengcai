import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

/** 测试文件改为使用 vitest globals，避免重复加载 vitest 运行时导致导入 API 失效 */
const vitestGlobals = {
  name: 'vitest-test-globals',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!id.includes('/tests/') && !id.includes('\\tests\\')) return null
    const next = code.replace(/import\s*\{[^}]*\}\s*from\s*['"]vitest['"];?\s*\n?/g, '')
    return next === code ? null : { code: next, map: null }
  }
}

export default defineConfig({
  plugins: [vitestGlobals, vue()],
  test: {
    globals: true,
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
