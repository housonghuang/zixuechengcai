#!/usr/bin/env node
/**
 * 检查本次暂存改动中的“逻辑代码”是否达到 80% 覆盖率。
 *
 * 依赖 `npm run test:coverage` 生成的 coverage/coverage-final.json。
 * 覆盖率总门槛由 vitest.config.ts 的 thresholds 负责；这里额外保证
 * 本次改动涉及的逻辑文件本身也有足够覆盖率，避免被其他文件平均掉。
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const THRESHOLD = 80

const LOGIC_PATTERNS = [
  /^src[\\/]core[\\/].*\.ts$/,
  /^src[\\/]subjects[\\/]math[\\/]anim[\\/](graphTicks|graphLayout|useEqualAxes)\.ts$/
]
const LOGIC_EXCLUDES = [/^src[\\/]core[\\/]types\.ts$/]

function isLogicFile(file) {
  const normalized = file.replace(/\\/g, '/')
  return (
    LOGIC_PATTERNS.some((re) => re.test(normalized)) &&
    !LOGIC_EXCLUDES.some((re) => re.test(normalized))
  )
}

function changedFiles() {
  try {
    const out = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    })
    return out
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)
  } catch {
    return []
  }
}

function pct(covered, total) {
  return total === 0 ? 100 : (covered / total) * 100
}

function lineCoverage(entry) {
  const lines = new Set()
  const covered = new Set()
  for (const [id, loc] of Object.entries(entry.statementMap ?? {})) {
    const start = loc?.start?.line
    const end = loc?.end?.line ?? start
    if (!start) continue
    for (let line = start; line <= end; line++) {
      lines.add(line)
      if ((entry.s?.[id] ?? 0) > 0) covered.add(line)
    }
  }
  return pct(covered.size, lines.size)
}

function summarize(entry) {
  const statementIds = Object.keys(entry.s ?? {})
  const statements = pct(
    statementIds.filter((id) => (entry.s[id] ?? 0) > 0).length,
    statementIds.length
  )
  const functionIds = Object.keys(entry.f ?? {})
  const functions = pct(
    functionIds.filter((id) => (entry.f[id] ?? 0) > 0).length,
    functionIds.length
  )
  let branchTotal = 0
  let branchCovered = 0
  for (const hits of Object.values(entry.b ?? {})) {
    branchTotal += hits.length
    branchCovered += hits.filter((n) => n > 0).length
  }
  return {
    statements,
    branches: pct(branchCovered, branchTotal),
    functions,
    lines: lineCoverage(entry)
  }
}

const changed = changedFiles().filter(isLogicFile)
if (changed.length === 0) {
  console.log('✓ 本次提交没有改动逻辑代码，跳过改动文件覆盖率检查（总覆盖率已由 vitest 检查）')
  process.exit(0)
}

const coveragePath = path.resolve('coverage/coverage-final.json')
if (!existsSync(coveragePath)) {
  console.error('✗ 找不到 coverage/coverage-final.json，请先运行 npm run test:coverage')
  process.exit(1)
}

const coverage = JSON.parse(readFileSync(coveragePath, 'utf8'))
const byFile = new Map()
for (const [file, entry] of Object.entries(coverage)) {
  byFile.set(path.resolve(file).replace(/\\/g, '/'), entry)
}

let failed = false
for (const file of changed) {
  const abs = path.resolve(file).replace(/\\/g, '/')
  const entry = byFile.get(abs)
  if (!entry) {
    console.error(`✗ ${file} 没有覆盖率数据，请为它补充单元测试`)
    failed = true
    continue
  }
  const s = summarize(entry)
  const parts = [
    ['语句', s.statements],
    ['分支', s.branches],
    ['函数', s.functions],
    ['行', s.lines]
  ]
  const bad = parts.filter(([, value]) => value < THRESHOLD)
  const text = parts.map(([name, value]) => `${name} ${value.toFixed(1)}%`).join(' · ')
  if (bad.length) {
    console.error(`✗ ${file} 覆盖率不足：${text}`)
    failed = true
  } else {
    console.log(`✓ ${file}：${text}`)
  }
}

if (failed) {
  console.error(`\n改动文件的语句/分支/函数/行覆盖率都必须 ≥ ${THRESHOLD}%。`)
  process.exit(1)
}
console.log(`\n✓ 本次改动的 ${changed.length} 个逻辑文件覆盖率均 ≥ ${THRESHOLD}%`)
