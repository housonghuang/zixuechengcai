import type { Exercise } from '../../core/types'
import { opts, single, multi, type CoachTab } from '../biology/anim/coachKit'

/** 精简题目：t 题型（默认单选）、q 题干、o 选项、a 答案、an 解析 */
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

/** 精讲标签页配置（由 buildCoachTabs 自动生成 key/label/title/diagram/answerText） */
export interface CSpec {
  th: string
  q: string
  o: [string, string, string, string]
  a: string
  an: string
  m: string
  s: [string, string, string, string]
  w: string
  f?: string
  multi?: boolean
}

export function T(
  th: string,
  q: string,
  o: [string, string, string, string],
  a: string,
  an: string,
  m: string,
  s: [string, string, string, string],
  w: string,
  f?: string,
  multi?: boolean
): CSpec {
  return { th, q, o, a, an, m, s, w, f, multi }
}

export interface LessonBank {
  b: Q[]
  e?: Q[]
  c: CSpec[]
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

/** 展开单节题库：b 4 基础 + e 2 中档 + c 4 精讲配套（重点题型）+ h 1 拔高（重点题型） */
export function buildLessonExercises(lessonId: string, bank: LessonBank): Exercise[] {
  const out: Exercise[] = []
  const bList = bank.b.slice(0, 4)
  const eList = [...(bank.e ?? []), ...bank.b.slice(4)].slice(0, 2)
  bList.forEach((q, i) => out.push(toExercise(`${lessonId}-${i + 1}`, q, 1, { source: '教材改编' })))
  eList.forEach((q, i) =>
    out.push(toExercise(`${lessonId}-${bList.length + i + 1}`, q, 2, { source: '高考常考' }))
  )
  bank.c.forEach((c, i) =>
    out.push(
      toExercise(
        `${lessonId}-c${i + 1}`,
        { t: c.multi ? 'multiple' : 'single', q: c.q, o: [...c.o], a: c.a, an: c.an },
        2,
        { source: '高考常考', tags: ['重点题型'] }
      )
    )
  )
  out.push(toExercise(`${lessonId}-h1`, bank.h, 3, { source: '高考常考', tags: ['重点题型'] }))
  return out
}

function padAnalysis(s: string): string {
  return s.length >= 32 ? s : `${s}。答题时要回到教材概念，结合题干限定条件逐项比对，排除以偏概全的说法`
}

function padMethod(s: string): string {
  return s.length >= 18 ? s : `${s}；先定位教材概念，再逐项比对题干条件`
}

/** 将单节精讲配置转为通用 BioCoach 标签页（每节 4 页） */
export function buildCoachTabs(lessonId: string, bank: LessonBank): CoachTab[] {
  return bank.c.map((c, i) => {
    const analysis = padAnalysis(c.an)
    const base = {
      key: `${lessonId}-t${i + 1}`,
      label: `例 ${i + 1} · ${c.th}`,
      title: `例 ${i + 1}（${c.th}）`,
      quizTitle: c.q,
      options: opts(c.o[0], c.o[1], c.o[2], c.o[3]),
      answer: c.a,
      wrongTip: c.w || '对照教材概念与题干条件再判断一次',
      formula: c.f,
      diagram: [...c.s],
      steps: [...c.s],
      answerText: `${c.a}。${analysis}`,
      analysis,
      method: padMethod(c.m)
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

export interface BodySpec {
  title: string
  intro: string
  sections: Array<{ h: string; items: string[] }>
  table?: { head: string[]; rows: string[][] }
  examples: Array<{ q: string; a: string; an: string }>
  tips: string
  gaokao: string
  coach: string
}

/** 统一生成生物正文：知识点分条、对比表格、典型例题、方法提炼、易错/高考/精讲指引 */
export function makeBody(s: BodySpec): string {
  const out: string[] = [`## ${s.title}`, '', s.intro, '']
  s.sections.forEach((sec, i) => {
    out.push(`### ${i + 1}. ${sec.h}`, ...sec.items.map((x) => `- ${x}`), '')
  })
  if (s.table) {
    out.push(`| ${s.table.head.join(' | ')} |`, `|${s.table.head.map(() => '---').join('|')}|`)
    for (const row of s.table.rows) out.push(`| ${row.join(' | ')} |`)
    out.push('')
  }
  out.push('### 典型题型与典型例题')
  s.examples.forEach((ex, i) => {
    out.push(`**例 ${i + 1}** ${ex.q}`, `**答案**：${ex.a}`, `**解析**：${ex.an}`, '')
  })
  out.push('### 方法提炼与知识网络')
  out.push(
    `- 核心线索：${s.sections.map((sec) => `${sec.h}（${sec.items[0].replace(/[。；]/g, '')}）`).join(' → ')}。`
  )
  out.push(
    '- 答题方法：先明确题干考查的概念、过程或实验，再调用教材规范术语作答；遇到曲线、表格或实验题，先读横纵坐标、对照设置和变量，再用“条件—过程—结果—意义”的因果链组织答案，分点书写、先结论后解释。'
  )
  out.push(
    '- 复习建议：把本节概念与前后章节联系成知识网络，用对比表格区分易混概念，结合生活实例和实验情境理解调节机制，做到既能复述概念又能解释现象。'
  )
  out.push('')
  out.push(`> ⚠️ **易错**：${s.tips}`)
  out.push(`> 🎯 **高考常考**：${s.gaokao}`)
  out.push(`> 📌 **例题精讲**：${s.coach}`)
  return out.join('\n')
}
