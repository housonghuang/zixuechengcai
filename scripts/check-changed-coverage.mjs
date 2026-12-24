#!/usr/bin/env node
/**
 * 检查本次改动中的“逻辑代码”是否达到 80% 覆盖率。
 *
 * 小更新时由 pre-commit 针对改动逻辑文件运行相关测试并生成 coverage/coverage-final.json；
 * 大更新时由全量 `npm run test:coverage` 生成。这里逐文件检查，避免被其他文件平均掉。
 * 也可单独运行 `npm run check:changed-coverage`（本地读暂存区，CI 读 ZIXUE_DIFF_BASE）。
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { getChangedFiles, isLogicFile } from './changed-files.mjs'

export const COVERAGE_THRESHOLD = 80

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

export function summarize(entry) {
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

/**
 * 逐文件检查传入逻辑文件在 coverage/coverage-final.json 中的覆盖率。
 * 全部达到门槛返回 true，否则输出原因并返回 false。
 */
export function checkChangedCoverage(changedLogicFiles) {
  if (changedLogicFiles.length === 0) {
    console.log('✓ 本次改动没有涉及逻辑代码，跳过改动文件覆盖率检查')
    return true
  }

  const coveragePath = path.resolve('coverage/coverage-final.json')
  if (!existsSync(coveragePath)) {
    console.error('✗ 找不到 coverage/coverage-final.json，请先运行带 coverage 的测试（pre-commit 或 npm run test:coverage）')
    return false
  }

  let coverage
  try {
    coverage = JSON.parse(readFileSync(coveragePath, 'utf8'))
  } catch {
    console.error('✗ coverage/coverage-final.json 无法解析，请重新运行覆盖率测试')
    return false
  }
  const byFile = new Map()
  for (const [file, entry] of Object.entries(coverage)) {
    byFile.set(path.resolve(file).replace(/\\/g, '/'), entry)
  }

  let failed = false
  for (const file of changedLogicFiles) {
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
    const bad = parts.filter(([, value]) => value < COVERAGE_THRESHOLD)
    const text = parts.map(([name, value]) => `${name} ${value.toFixed(1)}%`).join(' · ')
    if (bad.length) {
      console.error(`✗ ${file} 覆盖率不足：${text}`)
      failed = true
    } else {
      console.log(`✓ ${file}：${text}`)
    }
  }

  if (failed) {
    console.error(`\n改动文件的语句/分支/函数/行覆盖率都必须 ≥ ${COVERAGE_THRESHOLD}%。`)
    return false
  }
  console.log(`\n✓ 本次改动的 ${changedLogicFiles.length} 个逻辑文件覆盖率均 ≥ ${COVERAGE_THRESHOLD}%`)
  return true
}

function runCli() {
  const changed = getChangedFiles()
  if (changed === null) {
    console.error('✗ 无法比较改动文件（ZIXUE_DIFF_BASE 无效或不是 git 仓库）')
    process.exit(1)
  }
  const logic = changed.filter(isLogicFile)
  process.exit(checkChangedCoverage(logic) ? 0 : 1)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli()
}
