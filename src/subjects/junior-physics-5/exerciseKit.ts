import type { Exercise } from '../../core/types'

type Diff = 1 | 2 | 3

export function single(
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: Diff = 1,
  source?: string
): Exercise {
  return { id, type: 'single', stem, options, answer, analysis, difficulty, ...(source ? { source } : {}) }
}

export function multiple(
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: Diff = 2,
  source?: string
): Exercise {
  return { id, type: 'multiple', stem, options, answer, analysis, difficulty, ...(source ? { source } : {}) }
}

export function fill(
  id: string,
  stem: string,
  answer: string,
  accept: string[],
  analysis: string,
  difficulty: Diff = 1,
  source?: string
): Exercise {
  return { id, type: 'fill', stem, answer, accept: accept.length ? accept : [answer], analysis, difficulty, ...(source ? { source } : {}) }
}

export function judge(
  id: string,
  stem: string,
  answer: '对' | '错',
  analysis: string,
  difficulty: Diff = 1,
  source?: string
): Exercise {
  return { id, type: 'judge', stem, answer, analysis, difficulty, ...(source ? { source } : {}) }
}

export function short(
  id: string,
  stem: string,
  answer: string,
  analysis: string,
  source = '九全常考·综合应用',
  difficulty: Diff = 3
): Exercise {
  return { id, type: 'short', stem, answer, analysis, source, difficulty, autoGradable: false }
}

export function coachQ(
  id: string,
  type: 'single' | 'multiple' | 'fill' | 'short',
  stem: string,
  answer: string,
  analysis: string,
  source: string,
  options?: [string, string, string, string],
  accept?: string[],
  difficulty: Diff = 2,
  extraTags: string[] = []
): Exercise {
  return {
    id,
    type,
    stem,
    ...(options ? { options } : {}),
    answer,
    ...(accept ? { accept } : {}),
    ...(type === 'short' ? { autoGradable: false } : {}),
    analysis,
    source,
    difficulty,
    tags: ['重点题型', ...extraTags]
  }
}

/** 多问综合题（不自动判分，题干和答案必须含（1）（2）小问） */
export function comp(
  id: string,
  stem: string,
  answer: string,
  analysis: string,
  source = '广东中考改编·综合应用',
  difficulty: Diff = 3
): Exercise {
  return { id, type: 'short', stem, answer, analysis, source, difficulty, autoGradable: false }
}
