import { execFileSync } from 'node:child_process'

/**
 * 与覆盖率规则共用：哪些文件属于“逻辑代码”（纳入语句/分支/函数/行覆盖率门槛）。
 * 本地 pre-commit 读取暂存区；CI 通过环境变量 ZIXUE_DIFF_BASE 读取 base..HEAD 的变更。
 */
export const LOGIC_PATTERNS = [
  /^src[\\/]core[\\/].*\.ts$/,
  /^src[\\/]subjects[\\/]math[\\/]anim[\\/](graphTicks|graphLayout|useEqualAxes)\.ts$/
]
export const LOGIC_EXCLUDES = [/^src[\\/]core[\\/]types\.ts$/]

export function normalizeFile(file) {
  return file.replace(/\\/g, '/')
}

export function isLogicFile(file) {
  const normalized = normalizeFile(file)
  return (
    LOGIC_PATTERNS.some((re) => re.test(normalized)) &&
    !LOGIC_EXCLUDES.some((re) => re.test(normalized))
  )
}

/**
 * 返回本次改动涉及的文件列表：
 * - 本地提交：git diff --cached（暂存区，含新增/修改/删除/重命名）；
 * - CI / 指定基线：ZIXUE_DIFF_BASE 存在时取 base..HEAD 的差异。
 * 若在 CI 模式下基线不可用（空、全 0、git diff 失败），返回 null，由调用方回退到全量测试。
 */
export function getChangedFiles() {
  let args
  if (process.env.ZIXUE_DIFF_BASE !== undefined) {
    const base = process.env.ZIXUE_DIFF_BASE.trim()
    if (!base || /^0+$/.test(base)) return null
    args = ['diff', '--name-only', base, 'HEAD']
  } else {
    args = ['diff', '--cached', '--name-only']
  }
  try {
    const out = execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    })
    return out
      .split(/\r?\n/)
      .map((s) => normalizeFile(s.trim()))
      .filter(Boolean)
  } catch {
    return null
  }
}
