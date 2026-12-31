import type { Chapter, Exercise, Subject } from './types'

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
  /** 每题分值（若 points 未给出，则统一使用该值） */
  pointsPer: number
  /** 逐题分值，优先于 pointsPer */
  points?: number[]
  /** 本区题目 */
  exercises: Exercise[]
}

export interface Paper {
  sections: PaperSection[]
  durationSec: number
}

export interface FullPaper extends Paper {
  spec: PaperSpec
}

/**
 * 按高考题型与顺序组卷：
 * - 物理：单选 → 多选 → 实验 → 计算
 * - 化学：选择 → 非选择
 * - 生物：单选 → 非选择
 * 难度按题量约 3:5:2。
 */
export const PAPER_SPECS: Record<string, PaperSpec> = {
  physics: { total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 90 * 60 },
  'physics-2': { total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 90 * 60 },
  'physics-3': { total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 90 * 60 },
  'physics-4': { total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 90 * 60 },
  chemistry: { total: 15, basic: 5, medium: 7, hard: 3, shorts: 3, durationSec: 75 * 60 },
  'chemistry-2': { total: 15, basic: 5, medium: 7, hard: 3, shorts: 3, durationSec: 75 * 60 },
  'chemistry-3': { total: 15, basic: 5, medium: 7, hard: 3, shorts: 3, durationSec: 75 * 60 },
  'chemistry-4': { total: 15, basic: 5, medium: 7, hard: 3, shorts: 3, durationSec: 75 * 60 },
  'junior-chemistry': { total: 22, basic: 8, medium: 11, hard: 3, shorts: 3, durationSec: 60 * 60 },
  'junior-chemistry-2': { total: 22, basic: 8, medium: 11, hard: 3, shorts: 3, durationSec: 60 * 60 },
  biology: { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'biology-2': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'biology-3': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'biology-4': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  math: { total: 19, basic: 5, medium: 8, hard: 6, shorts: 5, durationSec: 120 * 60 },
  'math-2': { total: 19, basic: 5, medium: 8, hard: 6, shorts: 5, durationSec: 120 * 60 },
  'math-3': { total: 19, basic: 5, medium: 8, hard: 6, shorts: 5, durationSec: 120 * 60 },
  'math-4': { total: 19, basic: 5, medium: 8, hard: 6, shorts: 5, durationSec: 120 * 60 },
  'primary-math': { total: 24, basic: 12, medium: 8, hard: 4, shorts: 4, durationSec: 60 * 60 },
  'primary-math-2': { total: 24, basic: 12, medium: 8, hard: 4, shorts: 4, durationSec: 60 * 60 },
  'junior-biology': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'junior-biology-2': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'junior-biology-3': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'junior-biology-4': { total: 16, basic: 4, medium: 8, hard: 4, shorts: 4, durationSec: 75 * 60 },
  'junior-math': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-math-2': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-math-3': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-math-4': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-math-5': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-math-6': { total: 22, basic: 9, medium: 7, hard: 6, shorts: 6, durationSec: 120 * 60 },
  'junior-physics-3': { total: 21, basic: 8, medium: 9, hard: 4, shorts: 3, durationSec: 80 * 60 },
  'junior-physics-4': { total: 21, basic: 8, medium: 9, hard: 4, shorts: 3, durationSec: 80 * 60 },
  'junior-physics-5': { total: 21, basic: 8, medium: 9, hard: 4, shorts: 3, durationSec: 80 * 60 }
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
  'acceleration-experiment',
  'projectile-experiment',
  'mechanical-energy-experiment',
  'momentum-experiment',
  'pendulum-experiment',
  'double-slit-experiment',
  'resistance-measurement',
  'battery-experiment',
  'oil-film-experiment'
])

function buildPhysicsPaper(all: Tagged[], subjectId = 'physics'): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 4)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 4)
  const multipleMedium = pick(all, used, (t) => isMultiple(t) && byDiff(t, 2), 3)
  const multipleHard = pick(all, used, (t) => isMultiple(t) && byDiff(t, 3), 1)
  const experimentMedium = pick(
    all,
    used,
    (t) =>
      (isFill(t) || (t.ex.type === 'short' && Boolean(t.ex.autoGradable))) &&
      PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId) &&
      byDiff(t, 2),
    1
  )
  const experimentBasic = pick(
    all,
    used,
    (t) =>
      (isFill(t) || (t.ex.type === 'short' && Boolean(t.ex.autoGradable))) &&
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

  return { sections, spec: getPaperSpec(subjectId), durationSec: getPaperSpec(subjectId).durationSec }
}

const JUNIOR_PHYSICS_EXPERIMENT_LESSONS = new Set([
  'p8-length-time',
  'p8-avg-speed',
  'p8-motion-topic',
  'p8-sound-topic',
  'p8-thermal-topic',
  'p8-plane-mirror',
  'p8-optics-topic',
  'p8-convex-rules',
  'p8-lens-topic',
  'p8-measure-density',
  'p8-density-topic',
  'p8-elastic',
  'p8-newton-first',
  'p8-friction',
  'p8-motion-force-topic',
  'p8-liquid-pressure',
  'p8-atmosphere',
  'p8-pressure-topic',
  'p8-buoyancy',
  'p8-archimedes',
  'p8-buoyancy-topic',
  'p8-energy',
  'p8-energy-conversion',
  'p8-work-energy-topic',
  'p8-lever',
  'p8-pulley',
  'p8-mechanical-efficiency',
  'p8-simple-machine-topic',
  'p9-molecular-heat',
  'p9-specific-heat',
  'p9-internal-topic',
  'p9-heat-engine',
  'p9-energy-conservation',
  'p9-heat-use-topic',
  'p9-charge-current',
  'p9-series-parallel',
  'p9-circuit-topic',
  'p9-voltage',
  'p9-resistance-rheostat',
  'p9-voltage-resistance-topic',
  'p9-ohm-law',
  'p9-measure-resistance',
  'p9-ohm-topic',
  'p9-electric-power',
  'p9-joule-law',
  'p9-power-topic',
  'p9-home-circuit',
  'p9-safety-electric',
  'p9-life-electric-topic',
  'p9-magnetism',
  'p9-electromagnetic',
  'p9-magnet-topic',
  'p9-phone-wave',
  'p9-broadcast-info',
  'p9-info-topic',
  'p9-energy',
  'p9-solar-sustain',
  'p9-energy-topic'
])

/** 初中物理八上/八下（广东中考口径）：单选 10×3 + 填空 6×4 + 实验 2×12 + 计算 3×（8/7/7），共 100 分 / 80 分钟 */
function buildJuniorPhysicsPaper(all: Tagged[], subjectId = 'junior-physics-3'): FullPaper {
  const used = new Set<string>()
  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 4)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 6)
  let fill = [
    ...pick(all, used, (t) => isFill(t) && byDiff(t, 1), 3),
    ...pick(all, used, (t) => isFill(t) && byDiff(t, 2), 3)
  ]
  if (fill.length < 6) fill = [...fill, ...pick(all, used, isFill, 6 - fill.length)]

  let experiment = [
    ...pick(
      all,
      used,
      (t) =>
        (isFill(t) || (t.ex.type === 'short' && Boolean(t.ex.autoGradable))) &&
        JUNIOR_PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId) &&
        byDiff(t, 2),
      1
    ),
    ...pick(
      all,
      used,
      (t) =>
        (isFill(t) || (t.ex.type === 'short' && Boolean(t.ex.autoGradable))) &&
        JUNIOR_PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId) &&
        byDiff(t, 1),
      1
    )
  ]
  if (experiment.length < 2) {
    experiment = [
      ...experiment,
      ...pick(
        all,
        used,
        (t) => isFill(t) && JUNIOR_PHYSICS_EXPERIMENT_LESSONS.has(t.lessonId),
        2 - experiment.length
      )
    ]
  }
  if (experiment.length < 2) experiment = [...experiment, ...pick(all, used, isFill, 2 - experiment.length)]

  let calculation = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 3)
  if (calculation.length < 3) calculation = [...calculation, ...pick(all, used, isMultiPartShort, 3 - calculation.length)]
  if (calculation.length < 3) calculation = [...calculation, ...pick(all, used, (t) => t.ex.type === 'short', 3 - calculation.length)]

  const calcPoints = [8, 7, 7].slice(0, calculation.length)
  const calTotal = calcPoints.reduce((a, b) => a + b, 0)
  const single = [...singleBasic, ...singleMedium]
  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${single.length} 题，每题 3 分，共 ${single.length * 3} 分`,
      pointsPer: 3,
      exercises: single
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: `共 ${fill.length} 题，每题 4 分，共 ${fill.length * 4} 分`,
      pointsPer: 4,
      exercises: fill
    },
    {
      id: 'experiment',
      title: '三、实验探究题',
      instruction: `共 ${experiment.length} 题，每题 12 分，共 ${experiment.length * 12} 分`,
      pointsPer: 12,
      exercises: experiment
    },
    {
      id: 'calculation',
      title: '四、计算与综合题',
      instruction: `共 ${calculation.length} 题，共 ${calTotal} 分`,
      pointsPer: 8,
      points: calcPoints,
      exercises: calculation
    }
  ]

  return { sections, spec: getPaperSpec(subjectId), durationSec: getPaperSpec(subjectId).durationSec }
}

function buildChemistryPaper(all: Tagged[], subjectId = 'chemistry'): FullPaper {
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

  return { sections, spec: getPaperSpec(subjectId), durationSec: getPaperSpec(subjectId).durationSec }
}

/** 初中化学（广东中考口径）：单选 15×3 + 填空 4×4 + 非选择综合 3×13 = 100 分 / 60 分钟 */
function buildJuniorChemistryPaper(all: Tagged[], subjectId = 'junior-chemistry'): FullPaper {
  const used = new Set<string>()
  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 7)
  let singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 8)
  if (singleMedium.length < 8) {
    singleMedium = [...singleMedium, ...pick(all, used, isSingle, 8 - singleMedium.length)]
  }
  let fill = [
    ...pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2),
    ...pick(all, used, (t) => isFill(t) && byDiff(t, 1), 2)
  ]
  if (fill.length < 4) fill = [...fill, ...pick(all, used, isFill, 4 - fill.length)]
  let short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 3)
  if (short.length < 3) short = [...short, ...pick(all, used, isMultiPartShort, 3 - short.length)]
  if (short.length < 3) short = [...short, ...pick(all, used, (t) => t.ex.type === 'short', 3 - short.length)]

  const single = [...singleBasic, ...singleMedium]
  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${single.length} 题，每题 3 分，共 ${single.length * 3} 分`,
      pointsPer: 3,
      exercises: single
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: `共 ${fill.length} 题，每题 4 分，共 ${fill.length * 4} 分`,
      pointsPer: 4,
      exercises: fill
    },
    {
      id: 'short',
      title: '三、实验探究与计算题',
      instruction: `共 ${short.length} 题，每题 13 分，共 ${short.length * 13} 分`,
      pointsPer: 13,
      exercises: short
    }
  ]

  return { sections, spec: getPaperSpec(subjectId), durationSec: getPaperSpec(subjectId).durationSec }
}

function buildBiologyPaper(all: Tagged[], subjectId = 'biology'): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 4)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 8)
  const short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 4)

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
      instruction: `共 ${short.length} 题，每题 16 分，共 ${short.length * 16} 分`,
      pointsPer: 16,
      exercises: short
    }
  ]

  return { sections, spec: getPaperSpec(subjectId), durationSec: getPaperSpec(subjectId).durationSec }
}

function buildMathPaper(all: Tagged[], subjectId = 'math'): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 4)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 4)
  const multipleMedium = pick(all, used, (t) => isMultiple(t) && byDiff(t, 2), 2)
  const multipleHard = pick(all, used, (t) => isMultiple(t) && byDiff(t, 3), 1)
  const fillBasic = pick(all, used, (t) => isFill(t) && byDiff(t, 1), 1)
  const fillMedium = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2)
  const short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 5)

  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${singleBasic.length + singleMedium.length} 题，每题 5 分，共 ${(singleBasic.length + singleMedium.length) * 5} 分`,
      pointsPer: 5,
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
      id: 'fill',
      title: '三、填空题',
      instruction: `共 ${fillBasic.length + fillMedium.length} 题，每题 5 分，共 ${(fillBasic.length + fillMedium.length) * 5} 分`,
      pointsPer: 5,
      exercises: [...fillBasic, ...fillMedium]
    },
    {
      id: 'short',
      title: '四、解答题',
      instruction: `共 ${short.length} 题，共 ${[13, 15, 15, 17, 17].slice(0, short.length).reduce((a, b) => a + b, 0)} 分`,
      pointsPer: 15,
      points: [13, 15, 15, 17, 17],
      exercises: short
    }
  ]

  const spec = getPaperSpec(subjectId)
  return { sections, spec, durationSec: spec.durationSec }
}

/** 初中数学（初一上册）：单选 → 填空 → 多问解答题，满分 100 分 / 120 分钟 */
function buildJuniorMathPaper(all: Tagged[], subjectId = 'junior-math'): FullPaper {
  const used = new Set<string>()

  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 6)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 4)
  const fillBasic = pick(all, used, (t) => isFill(t) && byDiff(t, 1), 3)
  const fillMedium = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 3)
  const short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 6)
  const shortPoints = [8, 8, 8, 8, 10, 10]

  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${singleBasic.length + singleMedium.length} 题，每题 3 分，共 ${(singleBasic.length + singleMedium.length) * 3} 分`,
      pointsPer: 3,
      exercises: [...singleBasic, ...singleMedium]
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: `共 ${fillBasic.length + fillMedium.length} 题，每题 3 分，共 ${(fillBasic.length + fillMedium.length) * 3} 分`,
      pointsPer: 3,
      exercises: [...fillBasic, ...fillMedium]
    },
    {
      id: 'short',
      title: '三、解答题',
      instruction: `共 ${short.length} 题，共 ${shortPoints.slice(0, short.length).reduce((a, b) => a + b, 0)} 分`,
      pointsPer: 8,
      points: shortPoints,
      exercises: short
    }
  ]

  return {
    sections,
    spec: getPaperSpec(subjectId),
    durationSec: getPaperSpec(subjectId).durationSec
  }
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

/** 小学：填空 → 选择 → 计算 → 解决问题 */
function buildPrimaryPaper(all: Tagged[], subjectId: string): FullPaper {
  const spec = getPaperSpec(subjectId)
  const used = new Set<string>()

  const fillBasic = pick(all, used, (t) => isFill(t) && byDiff(t, 1), 4)
  const fillMedium = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 4)
  const single = pick(all, used, isSingle, 6)
  const calculation = pick(
    all,
    used,
    (t) => isFill(t) && (byDiff(t, 2) || byDiff(t, 3)),
    6
  )
  const solve = pick(all, used, (t) => t.ex.type === 'short', 4)

  const sections: PaperSection[] = [
    {
      id: 'fill',
      title: '一、填空题',
      instruction: `共 ${fillBasic.length + fillMedium.length} 题，每题 2 分，共 ${(fillBasic.length + fillMedium.length) * 2} 分`,
      pointsPer: 2,
      exercises: [...fillBasic, ...fillMedium]
    },
    {
      id: 'single',
      title: '二、选择题',
      instruction: `共 ${single.length} 题，每题 3 分，共 ${single.length * 3} 分`,
      pointsPer: 3,
      exercises: single
    },
    {
      id: 'calculation',
      title: '三、计算题',
      instruction: `共 ${calculation.length} 题，每题 6 分，共 ${calculation.length * 6} 分`,
      pointsPer: 6,
      exercises: calculation
    },
    {
      id: 'solve',
      title: '四、解决问题',
      instruction: `共 ${solve.length} 题，共 30 分`,
      pointsPer: 8,
      points: [7, 7, 8, 8],
      exercises: solve
    }
  ]

  return { sections, spec, durationSec: spec.durationSec }
}

export function buildFullPaper(subject: Subject): FullPaper {
  const all = tagAll(subject)
  if (subject.id === 'physics') return buildPhysicsPaper(all)
  if (subject.id === 'physics-2') return buildPhysicsPaper(all, 'physics-2')
  if (subject.id === 'physics-3') return buildPhysicsPaper(all, 'physics-3')
  if (subject.id === 'physics-4') return buildPhysicsPaper(all, 'physics-4')
  if (subject.id === 'junior-physics-3') return buildJuniorPhysicsPaper(all)
  if (subject.id === 'junior-physics-4') return buildJuniorPhysicsPaper(all, 'junior-physics-4')
  if (subject.id === 'junior-physics-5') return buildJuniorPhysicsPaper(all, 'junior-physics-5')
  if (subject.id === 'chemistry') return buildChemistryPaper(all)
  if (subject.id === 'chemistry-2') return buildChemistryPaper(all, 'chemistry-2')
  if (subject.id === 'chemistry-3') return buildChemistryPaper(all, 'chemistry-3')
  if (subject.id === 'chemistry-4') return buildChemistryPaper(all, 'chemistry-4')
  if (subject.id === 'junior-chemistry') return buildJuniorChemistryPaper(all)
  if (subject.id === 'junior-chemistry-2') return buildJuniorChemistryPaper(all, 'junior-chemistry-2')
  if (subject.id === 'biology') return buildBiologyPaper(all)
  if (subject.id === 'biology-2') return buildBiologyPaper(all, 'biology-2')
  if (subject.id === 'biology-3') return buildBiologyPaper(all, 'biology-3')
  if (subject.id === 'biology-4') return buildBiologyPaper(all, 'biology-4')
  if (subject.id === 'junior-biology') return buildBiologyPaper(all, 'junior-biology')
  if (subject.id === 'junior-biology-2') return buildBiologyPaper(all, 'junior-biology-2')
  if (subject.id === 'junior-biology-3') return buildBiologyPaper(all, 'junior-biology-3')
  if (subject.id === 'junior-biology-4') return buildBiologyPaper(all, 'junior-biology-4')
  if (subject.id === 'math') return buildMathPaper(all)
  if (subject.id === 'math-2') return buildMathPaper(all, 'math-2')
  if (subject.id === 'math-3') return buildMathPaper(all, 'math-3')
  if (subject.id === 'math-4') return buildMathPaper(all, 'math-4')
  if (subject.id === 'junior-math') return buildJuniorMathPaper(all)
  if (subject.id === 'junior-math-2') return buildJuniorMathPaper(all, 'junior-math-2')
  if (subject.id === 'junior-math-3') return buildJuniorMathPaper(all, 'junior-math-3')
  if (subject.id === 'junior-math-4') return buildJuniorMathPaper(all, 'junior-math-4')
  if (subject.id === 'junior-math-5') return buildJuniorMathPaper(all, 'junior-math-5')
  if (subject.id === 'junior-math-6') return buildJuniorMathPaper(all, 'junior-math-6')
  if (subject.id === 'primary-math') return buildPrimaryPaper(all, 'primary-math')
  if (subject.id === 'primary-math-2') return buildPrimaryPaper(all, 'primary-math-2')
  return buildGenericPaper(all, subject.id)
}

/** 章节范围内的题目：单元过关题 + 本章各小节练习 */
function tagChapter(subject: Subject, chapter: Chapter): Tagged[] {
  const seen = new Set<string>()
  const out: Tagged[] = []
  const add = (lessonId: string, list: Exercise[]) => {
    for (const ex of list) {
      if (seen.has(ex.id)) continue
      seen.add(ex.id)
      out.push({ lessonId, ex })
    }
  }
  add('unit', chapter.exercises ?? [])
  for (const l of chapter.lessons) add(l.id, subject.exercises?.[l.id] ?? [])
  return out
}

/**
 * 高中数学第五章（三角函数）专项整卷：固定选题，确保覆盖任意角与弧度制、三角函数概念、
 * 诱导公式、图像与性质、三角恒等变换、y=Asin(ωx+φ)、图像与性质综合 7 节及其例题难度。
 * 单选 8×4 + 多选 3×4 + 填空 4×4 + 解答 4×10 = 100 分 / 75 分钟。
 */
const M5_UNIT_PAPER_IDS = {
  single: [
    'm5-u1',
    'trig-concept-8',
    'induction-8',
    'trig-graph-7',
    'trig-identity-18',
    'trig-transform-13',
    'trig-comprehensive-3',
    'trig-comprehensive-16'
  ],
  multiple: ['trig-identity-11', 'trig-transform-22', 'trig-comprehensive-9'],
  fill: ['trig-graph-9', 'trig-transform-17', 'trig-comprehensive-7', 'trig-comprehensive-14'],
  short: [
    'trig-comprehensive-10',
    'trig-transform-20',
    'trig-comprehensive-11',
    'trig-identity-19'
  ]
} as const

function buildMathM5Paper(all: Tagged[]): Paper | null {
  const byId = new Map(all.map((t) => [t.ex.id, t.ex]))
  const pickIds = (ids: readonly string[]): Exercise[] | null => {
    const out: Exercise[] = []
    for (const id of ids) {
      const ex = byId.get(id)
      if (!ex) return null
      out.push(ex)
    }
    return out
  }
  const single = pickIds(M5_UNIT_PAPER_IDS.single)
  const multiple = pickIds(M5_UNIT_PAPER_IDS.multiple)
  const fill = pickIds(M5_UNIT_PAPER_IDS.fill)
  const short = pickIds(M5_UNIT_PAPER_IDS.short)
  if (!single || !multiple || !fill || !short) return null
  return {
    sections: [
      {
        id: 'single',
        title: '一、单项选择题',
        instruction: `共 ${single.length} 题，每题 4 分，共 ${single.length * 4} 分`,
        pointsPer: 4,
        exercises: single
      },
      {
        id: 'multiple',
        title: '二、多项选择题',
        instruction: `共 ${multiple.length} 题，每题 4 分，共 ${multiple.length * 4} 分`,
        pointsPer: 4,
        exercises: multiple
      },
      {
        id: 'fill',
        title: '三、填空题',
        instruction: `共 ${fill.length} 题，每题 4 分，共 ${fill.length * 4} 分`,
        pointsPer: 4,
        exercises: fill
      },
      {
        id: 'short',
        title: '四、解答题',
        instruction: `共 ${short.length} 题，每题 10 分，共 ${short.length * 10} 分`,
        pointsPer: 10,
        exercises: short
      }
    ],
    durationSec: 75 * 60
  }
}

/**
 * 章节单元过关的“小整卷”：
 * - 至少需要 2 道多问综合题，否则返回 null，回退到传统 10 题单元过关；
 * - 物理：单选 6 + 多选 2 + 综合 2，共 60 分 / 30 分钟；
 * - 化学/生物：单选 6 + 非选择 2 填空 + 2 综合，共 60 分 / 30 分钟；
 * - 数学：单选 4 + 多选 2 + 填空 2 + 解答 2，共 60 分 / 45 分钟（m5 三角函数专项为 100 分 / 75 分钟）；
 * - 初中数学：单选 6 + 填空 4 + 解答 2，共 60 分 / 45 分钟。
 */
export function buildUnitPaper(subject: Subject, chapter: Chapter): Paper | null {
  const all = tagChapter(subject, chapter)
  if (all.filter(isMultiPartShort).length < 2) return null

  if (subject.id === 'math' && chapter.id === 'm5') {
    const paper = buildMathM5Paper(all)
    if (paper) return paper
  }

  if (
    subject.id === 'junior-math' ||
    subject.id === 'junior-math-2' ||
    subject.id === 'junior-math-3' ||
    subject.id === 'junior-math-4' ||
    subject.id === 'junior-math-5' ||
    subject.id === 'junior-math-6'
  ) {
    const used = new Set<string>()
    const single = [
      ...pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 3),
      ...pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 3)
    ]
    let fill = [
      ...pick(all, used, (t) => isFill(t) && byDiff(t, 1), 2),
      ...pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2)
    ]
    if (fill.length < 4) {
      fill = [...fill, ...pick(all, used, isFill, 4 - fill.length)]
    }
    let short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 2)
    if (short.length < 2) {
      short = [...short, ...pick(all, used, isMultiPartShort, 2 - short.length)]
    }
    const sections: PaperSection[] = [
      {
        id: 'single',
        title: '一、单项选择题',
        instruction: `共 ${single.length} 题，每题 4 分，共 ${single.length * 4} 分`,
        pointsPer: 4,
        exercises: single
      },
      {
        id: 'fill',
        title: '二、填空题',
        instruction: `共 ${fill.length} 题，每题 4 分，共 ${fill.length * 4} 分`,
        pointsPer: 4,
        exercises: fill
      },
      {
        id: 'short',
        title: '三、解答题',
        instruction: `共 ${short.length} 题，每题 10 分，共 ${short.length * 10} 分`,
        pointsPer: 10,
        exercises: short
      }
    ]
    const count = sections.reduce((n, s) => n + s.exercises.length, 0)
    if (count < 8) return null
    return { sections, durationSec: 45 * 60 }
  }

  if (subject.id === 'math' || subject.id === 'math-2' || subject.id === 'math-3' || subject.id === 'math-4') {
    const used = new Set<string>()
    const single = [
      ...pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 2),
      ...pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 2)
    ]
    const multiple = pick(all, used, (t) => isMultiple(t) && byDiff(t, 2), 2)
    const fill = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2)
    let short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 2)
    if (short.length < 2) {
      short = [...short, ...pick(all, used, isMultiPartShort, 2 - short.length)]
    }
    const sections: PaperSection[] = [
      {
        id: 'single',
        title: '一、单项选择题',
        instruction: `共 ${single.length} 题，每题 5 分，共 ${single.length * 5} 分`,
        pointsPer: 5,
        exercises: single
      },
      {
        id: 'multiple',
        title: '二、多项选择题',
        instruction: `共 ${multiple.length} 题，每题 5 分，共 ${multiple.length * 5} 分`,
        pointsPer: 5,
        exercises: multiple
      },
      {
        id: 'fill',
        title: '三、填空题',
        instruction: `共 ${fill.length} 题，每题 5 分，共 ${fill.length * 5} 分`,
        pointsPer: 5,
        exercises: fill
      },
      {
        id: 'short',
        title: '四、解答题',
        instruction: `共 ${short.length} 题，每题 10 分，共 ${short.length * 10} 分`,
        pointsPer: 10,
        exercises: short
      }
    ]
    const count = sections.reduce((n, s) => n + s.exercises.length, 0)
    if (count < 8) return null
    return { sections, durationSec: 45 * 60 }
  }

  const used = new Set<string>()
  const singleBasic = pick(all, used, (t) => isSingle(t) && byDiff(t, 1), 3)
  const singleMedium = pick(all, used, (t) => isSingle(t) && byDiff(t, 2), 3)

  let short = pick(all, used, (t) => isMultiPartShort(t) && byDiff(t, 3), 2)
  if (short.length < 2) {
    short = [...short, ...pick(all, used, isMultiPartShort, 2 - short.length)]
  }

  const single = [...singleBasic, ...singleMedium]
  const sections: PaperSection[] = [
    {
      id: 'single',
      title: '一、单项选择题',
      instruction: `共 ${single.length} 题，每题 4 分，共 ${single.length * 4} 分`,
      pointsPer: 4,
      exercises: single
    }
  ]

  if (
    subject.id === 'chemistry' ||
    subject.id === 'chemistry-2' ||
    subject.id === 'chemistry-3' ||
    subject.id === 'chemistry-4' ||
    subject.id === 'junior-chemistry' ||
    subject.id === 'junior-chemistry-2' ||
    subject.id === 'biology' ||
    subject.id === 'biology-2' ||
    subject.id === 'biology-3' ||
    subject.id === 'biology-4' ||
    subject.id === 'junior-biology' ||
    subject.id === 'junior-biology-2' ||
    subject.id === 'junior-biology-3' ||
    subject.id === 'junior-biology-4'
  ) {
    let fill = pick(all, used, (t) => isFill(t) && byDiff(t, 2), 2)
    if (fill.length < 2) fill = [...fill, ...pick(all, used, isFill, 2 - fill.length)]
    sections.push({
      id: 'non-choice',
      title: '二、非选择题',
      instruction: `共 ${fill.length + short.length} 题，每题 9 分，共 ${(fill.length + short.length) * 9} 分`,
      pointsPer: 9,
      exercises: [...fill, ...short]
    })
  } else {
    const multiple = pick(all, used, (t) => isMultiple(t) && byDiff(t, 2), 2)
    if (!multiple.length) return null
    sections.push({
      id: 'multiple',
      title: '二、多项选择题',
      instruction: `共 ${multiple.length} 题，每题 6 分，共 ${multiple.length * 6} 分`,
      pointsPer: 6,
      exercises: multiple
    })
    sections.push({
      id: 'calculation',
      title: '三、综合计算题',
      instruction: `共 ${short.length} 题，每题 12 分，共 ${short.length * 12} 分`,
      pointsPer: 12,
      exercises: short
    })
  }

  const count = sections.reduce((n, s) => n + s.exercises.length, 0)
  if (count < 8) return null
  return { sections, durationSec: 30 * 60 }
}
