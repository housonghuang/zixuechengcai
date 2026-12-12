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

export interface PaperSection {
  id: string
  title: string
  instruction: string
  /** 每题分值 */
  pointsPer: number
  /** 本区题目 */
  exercises: Exercise[]
}

export interface FullPaper {
  sections: PaperSection[]
  spec: PaperSpec
  durationSec: number
}

/**
 * 按高考题型与顺序组卷：
 * - 物理：单选 → 多选 → 实验 → 计算
 * - 化学：选择 → 非选择
 * 难度按题量约 3:5:2。
 */
export const PAPER_SPECS: Record<string, PaperSpec> = {
  physics: { total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 90 * 60 },
  chemistry: { total: 15, basic: 5, medium: 7, hard: 3, shorts: 3, durationSec: 75 * 60 }
}

export const DEFAULT_PAPER_SPEC: PaperSpec = {
  total: 17,
  basic: 5,
  medium: 8,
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

interface Tagged {
  lessonId: string
  ex: Exercise
}

function tagAll(subject: Subject): Tagged[] {
  const seen = new Set<string>()
  const out: Tagged[] = []
  for (const [lessonId, list] of Object.entries(subject.exercises ?? {})) {
    for (const ex of list) {
      if (seen.has(ex.id)) continue
      seen.add(ex.id)
      out.push({ lessonId, ex })
    }
  }
  return out
}

function pick(
  all: Tagged[],
  used: Set<string>,
  filter: (t: Tagged) => boolean,
  count: number
): Exercise[] {
  if (count <= 0) return []
  const pool = shuffle(all.filter((t) => !used.has(t.ex.id) && filter(t)))
  const chosen = pool.slice(0, count)
  chosen.forEach((t) => used.add(t.ex.id))
  return chosen.map((t) => t.ex)
}

function byDiff(t: Tagged, d: number) {
  return (t.ex.difficulty ?? 1) === d
}

const isSingle = (t: Tagged) => t.ex.type === 'single'
const isMultiple = (t: Tagged) => t.ex.type === 'multiple'
const isFill = (t: Tagged) => t.ex.type === 'fill'
const isMultiPartShort = (t: Tagged) =>
  t.ex.type === 'short' && !t.ex.autoGradable && t.ex.stem.includes('（1）')

const PHYSICS_EXPERIMENT_LESSONS = new Set([
  'paper-tape',
  'hooke-law',
  'force-experiment',
  'acceleration-experiment'
])

function buildPhysicsPaper(all: Tagged[]): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 4)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 4)
  const multipleMedium = pick(all, used, (t) => isMultiple(t) && byDiff(t, 2), 3)
  const multipleHard = pick(all, used, (t) => isMultiple(t) && byDiff(t, 3), 1)
  const experimentMedium = pick(
    all,
    used,
    (t) =>
      (isFill(t) || (t.ex.type === 'short' && t.ex.autoGradable)) &&
      PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId) &&
      byDiff(t, 2),
    1
  )
  const experimentBasic = pick(
    all,
    used,
    (t) =>
      (isFill(t) || (t.ex.type === 'short' && t.ex.autoGradable)) &&
      PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId) &&
      byDiff(t, 1),
    1
  )
  const experiment = [...experimentMedium, ...experimentBasic]
  const calculation = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 3)

  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${singleBasic.length + singleMedium.length} 题，每题 4 分，共 ${(singleBasic.length + singleMedium.length) * 4} 分`,
      pointsPer: 4,
      exercises: [...singleBasic, ...singleMedium]
    },
    {
      id: 'multiple',
      title: '二、多项选择题',
      instruction: `共 ${multipleMedium.length + multipleHard.length} 题，每题 6 分，共 ${(multipleMedium.length + multipleHard.length) * 6} 分`,
      pointsPer: 6,
      exercises: [...multipleMedium, ...multipleHard]
    },
    {
      id: 'experiment',
      title: '三、实验题',
      instruction: `共 ${experiment.length} 题，每题 10 分，共 ${experiment.length * 10} 分`,
      pointsPer: 10,
      exercises: experiment
    },
    {
      id: 'calculation',
      title: '四、计算题',
      instruction: `共 ${calculation.length} 题，每题 8 分，共 ${calculation.length * 8} 分`,
      pointsPer: 8,
      exercises: calculation
    }
  ]

  return { sections, spec: getPaperSpec('physics'), durationSec: getPaperSpec('physics').durationSec }
}

function buildChemistryPaper(all: Tagged[]): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 5)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 5)
  const nonChoiceFill = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2)
  const nonChoiceShort = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 3)

  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${singleBasic.length + singleMedium.length} 题，每题 3 分，共 ${(singleBasic.length + singleMedium.length) * 3} 分`,
      pointsPer: 3,
      exercises: [...singleBasic, ...singleMedium]
    },
    {
      id: 'non-choice',
      title: '二、非选择题',
      instruction: `共 ${nonChoiceFill.length + nonChoiceShort.length} 题，每题 14 分，共 ${(nonChoiceFill.length + nonChoiceShort.length) * 14} 分`,
      pointsPer: 14,
      exercises: [...nonChoiceFill, ...nonChoiceShort]
    }
  ]

  return { sections, spec: getPaperSpec('chemistry'), durationSec: getPaperSpec('chemistry').durationSec }
}

/** 其他学科：单选 → 填空/判断 → 多问综合题 */
function buildGenericPaper(all: Tagged[], subjectId: string): FullPaper {
  const spec = getPaperSpec(subjectId)
  const used = new Set<string>()
  const single = pick(all, used, isSingle, Math.round(spec.total * 0.6))
  const fill = pick(all, used, isFill, Math.round(spec.total * 0.2))
  const short = pick(all, used, isMultiPartShort, spec.shorts)
  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${single.length} 题，每题 4 分`,
      pointsPer: 4,
      exercises: single
    },
    {
      id: 'non-choice',
      title: '二、非选择题',
      instruction: `共 ${fill.length + short.length} 题，每题 10 分`,
      pointsPer: 10,
      exercises: [...fill, ...short]
    }
  ]
  return { sections, spec, durationSec: spec.durationSec }
}

export function buildFullPaper(subject: Subject): FullPaper {
  const all = tagAll(subject)
  if (subject.id === 'physics') return buildPhysicsPaper(all)
  if (subject.id === 'chemistry') return buildChemistryPaper(all)
  return buildGenericPaper(all, subject.id)
}
