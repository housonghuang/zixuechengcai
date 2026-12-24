#!/usr/bin/env node
/**
 * 提交前测试入口（pre-commit 与 CI 共用）。
 *
 * 规则：
 * - 小更新：只跑与改动相关的测试；若改动逻辑代码，只统计并检查这些逻辑文件的覆盖率；
 *   通过即达到提交/推送标准（构建与部署仍由 CI 执行）。
 * - 大更新（暂存/本次推送改动文件数 ≥ 10）、改动测试基础设施，
 *   或设置 ZIXUE_FULL_TESTS=1 时，运行全量测试 + 全量覆盖率 + 改动文件覆盖率。
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkChangedCoverage } from './check-changed-coverage.mjs'
import { getChangedFiles, isLogicFile, normalizeFile } from './changed-files.mjs'

const FULL_FILE_THRESHOLD = 10

const TEST_CONFIG_FILES = new Set([
  'vitest.config.ts',
  'tsconfig.json',
  'package.json',
  'package-lock.json',
  '.husky/pre-commit',
  '.github/workflows/deploy.yml',
  'scripts/changed-files.mjs',
  'scripts/check-changed-coverage.mjs',
  'scripts/pre-commit-tests.mjs'
])
const SOURCE_EXT = /\.(ts|tsx|js|mjs|cjs|vue)$/

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const vitestBin = path.join(root, 'node_modules', 'vitest', 'vitest.mjs')

function runVitest(args) {
  const result = spawnSync(process.execPath, [vitestBin, ...args], {
    cwd: root,
    stdio: 'inherit'
  })
  if (result.error) {
    console.error(`✗ 无法运行 Vitest：${result.error.message}`)
    return 1
  }
  return result.status ?? 1
}

function fullTestReason(changed) {
  if (process.env.ZIXUE_FULL_TESTS === '1' || process.env.FULL_TESTS === '1') {
    return '已设置 ZIXUE_FULL_TESTS=1（明确要求全量测试）'
  }
  if (changed.length >= FULL_FILE_THRESHOLD) {
    return `本次改动 ${changed.length} 个文件（≥ ${FULL_FILE_THRESHOLD}，视为大量改动）`
  }
  const infra = changed.find(
    (f) => TEST_CONFIG_FILES.has(f) || (f.startsWith('tests/') && !f.endsWith('.test.ts'))
  )
  if (infra) return `改动了测试基础设施/配置：${infra}`
  return ''
}

function main() {
  const changed = getChangedFiles()
  if (changed === null) {
    console.log('ℹ 无法确定改动文件（无基线或非 git 环境），执行全量测试与覆盖率…')
    if (runVitest(['run', '--coverage']) !== 0) process.exit(1)
    process.exit(checkChangedCoverage([]) ? 0 : 1)
  }

  const reason = fullTestReason(changed)
  const logicChanged = changed.filter((f) => existsSync(path.join(root, f)) && isLogicFile(f))

  if (reason) {
    console.log(`[测试] ${reason} → 运行全量测试 + 全量覆盖率 + 改动文件覆盖率`)
    if (runVitest(['run', '--coverage']) !== 0) process.exit(1)
    process.exit(checkChangedCoverage(logicChanged) ? 0 : 1)
  }

  console.log(`[测试] 小更新（${changed.length} 个文件，未触及测试基础设施）→ 只跑相关测试与改动代码覆盖率`)
  const inputs = changed.filter(
    (f) =>
      existsSync(path.join(root, f)) &&
      (f.startsWith('src/') || f.startsWith('tests/')) &&
      SOURCE_EXT.test(normalizeFile(f))
  )

  if (inputs.length === 0) {
    console.log('✓ 本次改动未涉及 src/ 或 tests/ 源码，跳过单元测试（需要全量检查可设置 ZIXUE_FULL_TESTS=1）')
    process.exit(0)
  }

  const args = ['related', ...inputs, '--run', '--passWithNoTests']
  if (logicChanged.length) {
    args.push('--coverage')
    for (const file of logicChanged) args.push(`--coverage.include=${file}`)
    console.log(`  改动逻辑文件（${logicChanged.length} 个）：${logicChanged.join('、')}`)
  } else {
    console.log('  本次未改动逻辑代码，不统计覆盖率')
  }

  if (runVitest(args) !== 0) process.exit(1)
  if (logicChanged.length && !checkChangedCoverage(logicChanged)) process.exit(1)
  console.log('✓ 本次小更新的相关测试与改动代码覆盖率检查通过')
}

main()
