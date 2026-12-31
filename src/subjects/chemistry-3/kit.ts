import type { Exercise } from '../../core/types'
import { opts, multi, single, type CoachTab } from '../chemistry/anim/coachKit'

/** 精简题目描述：b 基础、e 中档、h 重点拔高、c 精讲配套 */
export interface Q {
  t?: 'single' | 'multiple' | 'judge' | 'fill' | 'short'
  q: string
  o?: string[]
  a: string
  accept?: string[]
  an: string
  auto?: boolean
}

export const S = (q: string, o: string[], a: string, an: string): Q => ({ t: 'single', q, o, a, an })
export const M = (q: string, o: string[], a: string, an: string): Q => ({ t: 'multiple', q, o, a, an })
export const J = (q: string, a: '对' | '错', an: string): Q => ({ t: 'judge', q, a, an })
export const F = (q: string, a: string, an: string, accept: string[] = []): Q => ({ t: 'fill', q, a, an, accept })
export const A = (q: string, a: string, an: string, accept: string[] = []): Q => ({ t: 'short', q, a, an, accept, auto: true })
export const O = (q: string, a: string, an: string): Q => ({ t: 'short', q, a, an })

export interface CoachSpec {
  k: string
  label: string
  q: string
  o: string[]
  a: string
  w: string
  f?: string
  d: string[]
  s: string[]
  an: string
  m: string
  multi?: boolean
}

type CoachOld = [k: string, label: string, q: string, o: string[], a: string, w: string, f: string, s: string[], an: string, m: string]
type CoachNew = [k: string, label: string, q: string, o: string[], a: string, w: string, f: string | undefined, d: string[], s: string[], an: string, m: string]

function makeCoach(multiFlag: boolean, args: CoachOld | CoachNew): CoachSpec {
  const raw = args as Array<string | string[] | undefined>
  const k = raw[0] as string
  const label = raw[1] as string
  const q = raw[2] as string
  const o = raw[3] as string[]
  const a = raw[4] as string
  const w = raw[5] as string
  let f: string | undefined
  let d: string[]
  let s: string[]
  let an: string
  let m: string
  if (raw.length === 10) {
    f = raw[6] as string | undefined
    s = raw[7] as string[]
    d = s
    an = raw[8] as string
    m = raw[9] as string
  } else {
    f = raw[6] as string | undefined
    d = raw[7] as string[]
    s = raw[8] as string[]
    an = raw[9] as string
    m = raw[10] as string
  }
  const spec: CoachSpec = { k, label, q, o, a, w, f, d, s, an, m }
  if (multiFlag) spec.multi = true
  return spec
}

/** 精讲标签页：题干、4 选项、答案、易错、公式（可选）、示意图、步骤、解析、方法 */
export function C(...args: CoachOld | CoachNew): CoachSpec {
  return makeCoach(false, args)
}
export function CM(...args: CoachOld | CoachNew): CoachSpec {
  return makeCoach(true, args)
}

export interface LessonBank {
  /** 基础题（难度 1） */
  b: Q[]
  /** 中档题（难度 2，可选） */
  e?: Q[]
  /** 精讲配套 4 题（难度 2，带重点题型） */
  c: CoachSpec[]
  /** 可自动判分短题 1 题（难度 2，带重点题型） */
  h: Q
}

function toExercise(id: string, q: Q, difficulty: 1 | 2 | 3, extra: Partial<Exercise> = {}): Exercise {
  return {
    id,
    type: q.t ?? 'single',
    stem: q.q,
    options: q.o,
    answer: q.a,
    accept: q.accept,
    analysis: q.an,
    difficulty,
    autoGradable: q.auto ?? (q.t === 'short' ? true : undefined),
    ...extra
  }
}

/** 将单节题库展开为带全局唯一 id 的练习题 */
export function buildLessonExercises(lessonId: string, bank: LessonBank): Exercise[] {
  const out: Exercise[] = []
  bank.b.forEach((q, i) => out.push(toExercise(`${lessonId}-${i + 1}`, q, 1, { source: '教材改编' })))
  ;(bank.e ?? []).forEach((q, i) => out.push(toExercise(`${lessonId}-${bank.b.length + i + 1}`, q, 2, { source: '高考常考' })))
  bank.c.forEach((c, i) =>
    out.push(
      toExercise(
        `${lessonId}-c${i + 1}`,
        { t: c.multi ? 'multiple' : 'single', q: c.q, o: c.o, a: c.a, an: c.an },
        2,
        { source: '高考常考', tags: ['重点题型'] }
      )
    )
  )
  out.push(
    toExercise(`${lessonId}-h1`, bank.h, 3, { source: '高考常考', tags: ['重点题型'] })
  )
  return out
}

/** 将精讲配置转成 ChemCoach 使用的标签页数据（每节 4 页） */
export function buildCoachTabs(lessonId: string, bank: LessonBank): CoachTab[] {
  return bank.c.map((c, i) => {
    const base = {
      key: c.k,
      label: `例 ${i + 1} · ${c.label}`,
      title: `例 ${i + 1}（${c.label}）`,
      quizTitle: c.q,
      options: opts(c.o[0], c.o[1], c.o[2], c.o[3]),
      answer: c.a,
      wrongTip: c.w,
      formula: c.f,
      diagram: c.d,
      steps: c.s,
      answerText: `${c.a}。${c.an}`,
      analysis: c.an,
      method: c.m
    }
    return c.multi ? multi(base) : single(base)
  })
}

export function buildCoachMap(banks: Record<string, LessonBank>): Record<string, CoachTab[]> {
  return Object.fromEntries(Object.entries(banks).map(([id, b]) => [id, buildCoachTabs(id, b)]))
}

/** 单元过关 8 题：id 为 `${chapterId}-u1..u8` */
export function buildUnitExercises(chapterId: string, items: Q[]): Exercise[] {
  return items.map((q, i) => toExercise(`${chapterId}-u${i + 1}`, q, 2, { source: '高考常考' }))
}

/** 章末多问综合题：id 为 `${chapterId}-comp1/2`，难度 3，带重点题型 */
export function buildComprehensive(chapterId: string, items: Q[]): Exercise[] {
  return items.map((q, i) =>
    toExercise(`${chapterId}-comp${i + 1}`, { ...q, t: 'short', auto: false }, 3, {
      source: '高考题型改编',
      tags: ['重点题型']
    })
  )
}
