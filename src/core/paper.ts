import type { Exercise, Subject } from './types'

/** 整卷训练的组卷规格：题量、难度配比、综合大题数、限时 */
export interface PaperSpec {
  /** 总题量 */
  total: number
  /** 基础题数量 */
  basic: number
  /** 中档题数量 */
  medium: number
  /** 拔高题数量 */
  hard: number
  /** 其中综合大题（多问解答题）数量，计入拔高题 */
  shorts: number
  /** 限时（秒） */
  durationSec: number
}

/**
 * 难度配比按高考常见的“基础 : 中档 : 拔高 ≈ 3 : 5 : 2”。
 * 18 题对应 5 : 9 : 4，接近 3 : 5 : 2。
 */
export const PAPER_SPECS: Record<string, PaperSpec> = {
  physics: { total: 18, basic: 5, medium: 9, hard: 4, shorts: 3, durationSec: 90 * 60 },
  chemistry: { total: 18, basic: 5, medium: 9, hard: 4, shorts: 3, durationSec: 75 * 60 }
}

export const DEFAULT_PAPER_SPEC: PaperSpec = {
  total: 18,
  basic: 5,
  medium: 9,
  hard: 4,
  shorts: 3,
  durationSec: 90 * 60
}

export function getPaperSpec(subjectId: string): PaperSpec {
  return PAPER_SPECS[subjectId] ?? DEFAULT_PAPER_SPEC
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function uniqueById(list: Exercise[]): Exercise[] {
  const seen = new Set<string>()
  return list.filter((e) => {
    if (seen.has(e.id)) return false
    seen.add(e.id)
    return true
  })
}

function pickRandom(pool: Exercise[], count: number): Exercise[] {
  if (count <= 0) return []
  return shuffle(pool).slice(0, count)
}

const TYPE_ORDER: Record<string, number> = {
  single: 0,
  multiple: 1,
  judge: 2,
  fill: 3,
  short: 4
}

/**
 * 按高考难度配比组一套整卷：
 * - 从全部小节题库中抽题，避免重复；
 * - 保证至少包含单选、多选、判断、填空、综合大题；
 * - 综合大题优先选择带（1）（2）（3）的多问题。
 */
export function buildFullPaper(subject: Subject): Exercise[] {
  const spec = getPaperSpec(subject.id)
  const all = uniqueById(Object.values(subject.exercises ?? {}).flat())

  const shortsPool = all.filter(
    (e) => e.type === 'short' && !e.autoGradable && (e.difficulty ?? 1) >= 2
  )
  const multiPartShorts = shortsPool.filter((e) => e.stem.includes('（1）'))
  const shorts = pickRandom(
    multiPartShorts.length >= spec.shorts ? multiPartShorts : shortsPool,
    spec.shorts
  )

  const objective = all.filter((e) => e.type !== 'short')
  const byDiff = (d: number) => objective.filter((e) => (e.difficulty ?? 1) === d)

  const hardObjectiveCount = Math.max(0, spec.hard - shorts.length)
  const selectedObjective = [
    ...pickRandom(byDiff(1), spec.basic),
    ...pickRandom(byDiff(2), spec.medium),
    ...pickRandom(byDiff(3), hardObjectiveCount)
  ]

  // 若某一难度题量不足，用其他难度补足总题量
  let selected = [...selectedObjective, ...shorts]
  if (selected.length < spec.total) {
    const used = new Set(selected.map((e) => e.id))
    const rest = shuffle(objective.filter((e) => !used.has(e.id)))
    selected = [...selected, ...rest.slice(0, spec.total - selected.length)]
  }

  selected = ensureTypeVariety(selected, all)

  return selected.sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9))
}

/** 确保整卷至少出现单选、多选、判断、填空、解答五种题型 */
function ensureTypeVariety(selected: Exercise[], all: Exercise[]): Exercise[] {
  const result = [...selected]
  const types = new Set(result.map((e) => e.type))
  const needed: Exercise['type'][] = ['single', 'multiple', 'judge', 'fill', 'short']

  for (const type of needed) {
    if (types.has(type)) continue
    const used = new Set(result.map((e) => e.id))
    const candidate = all.find((e) => e.type === type && !used.has(e.id))
    if (!candidate) continue

    // 替换同难度、非目标题型的一题，优先替换单选题
    const replaceIndex = result.findIndex(
      (e) => e.type !== type && e.type !== 'short' && (e.difficulty ?? 1) === (candidate.difficulty ?? 1)
    )
    const fallbackIndex = result.findIndex((e) => e.type !== type && e.type !== 'short')
    const idx = replaceIndex >= 0 ? replaceIndex : fallbackIndex
    if (idx >= 0) {
      result[idx] = candidate
      types.add(type)
    }
  }

  return result
}
