import type { Exercise, ExerciseType } from '../../core/types'

type Extra = Partial<Exercise>

function make(
  id: string,
  type: ExerciseType,
  stem: string,
  answer: string,
  analysis: string,
  difficulty: 1 | 2 | 3,
  extra: Extra = {}
): Exercise {
  return { id, type, stem, answer, analysis, difficulty, ...extra }
}

export const single = (
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: 1 | 2 | 3 = 1,
  extra: Extra = {}
): Exercise => make(id, 'single', stem, answer, analysis, difficulty, { options, ...extra })

export const multiple = (
  id: string,
  stem: string,
  options: [string, string, string, string],
  answer: string,
  analysis: string,
  difficulty: 1 | 2 | 3 = 2,
  extra: Extra = {}
): Exercise => make(id, 'multiple', stem, answer, analysis, difficulty, { options, ...extra })

export const judge = (
  id: string,
  stem: string,
  answer: '对' | '错',
  analysis: string,
  difficulty: 1 | 2 | 3 = 1,
  extra: Extra = {}
): Exercise => make(id, 'judge', stem, answer, analysis, difficulty, extra)

export const fill = (
  id: string,
  stem: string,
  answer: string,
  accept: string[],
  analysis: string,
  difficulty: 1 | 2 | 3 = 1,
  extra: Extra = {}
): Exercise => make(id, 'fill', stem, answer, analysis, difficulty, { accept, ...extra })

export const short = (
  id: string,
  stem: string,
  answer: string,
  analysis: string,
  difficulty: 1 | 2 | 3 = 3,
  extra: Extra = {}
): Exercise => make(id, 'short', stem, answer, analysis, difficulty, extra)

/** 重点题型标签 */
export const KEY = { tags: ['重点题型'] }
