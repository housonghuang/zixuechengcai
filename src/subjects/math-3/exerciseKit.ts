import type { Exercise } from '../../core/types'

export type Diff = 1 | 2 | 3

export function single(
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: Diff = 1,
  source?: string
): Exercise {
  return {
    id,
    type: 'single',
    stem,
    options,
    answer,
    analysis,
    difficulty,
    ...(source ? { source } : {})
  }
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
  return {
    id,
    type: 'multiple',
    stem,
    options,
    answer,
    analysis,
    difficulty,
    ...(source ? { source } : {})
  }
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
  return {
    id,
    type: 'fill',
    stem,
    answer,
    accept: [...new Set([answer, ...accept])],
    analysis,
    difficulty,
    ...(source ? { source } : {})
  }
}

/** 多问综合解答题（不自动判分） */
export function multiShort(
  id: string,
  stem: string,
  answer: string,
  analysis: string,
  tags: string[] = ['重点题型', '章末综合'],
  source = '高考常考·综合解答'
): Exercise {
  return {
    id,
    type: 'short',
    stem,
    answer,
    analysis,
    source,
    difficulty: 3,
    tags: [...new Set(['重点题型', ...tags])],
    autoGradable: false
  }
}

/** 精讲配套题（重点题型）：单选 / 多选 / 填空 */
export function coachSingle(
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: Diff = 2
): Exercise {
  return {
    ...single(id, stem, options, answer, analysis, difficulty, '高考常考·重点题型'),
    tags: ['重点题型']
  }
}

export function coachMultiple(
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: Diff = 2
): Exercise {
  return {
    ...multiple(id, stem, options, answer, analysis, difficulty, '高考常考·重点题型'),
    tags: ['重点题型']
  }
}

export function coachFill(
  id: string,
  stem: string,
  answer: string,
  accept: string[],
  analysis: string,
  difficulty: Diff = 2
): Exercise {
  return {
    ...fill(id, stem, answer, accept, analysis, difficulty, '高考常考·重点题型'),
    tags: ['重点题型']
  }
}

export function coachShort(
  id: string,
  stem: string,
  answer: string,
  analysis: string,
  difficulty: Diff = 2
): Exercise {
  return {
    id,
    type: 'short',
    stem,
    answer,
    analysis,
    source: '高考常考·重点题型',
    difficulty,
    tags: ['重点题型'],
    autoGradable: false
  }
}
