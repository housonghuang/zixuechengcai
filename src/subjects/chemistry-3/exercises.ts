import type { Exercise } from '../../core/types'
import { buildComprehensive, buildLessonExercises, buildUnitExercises, type LessonBank, type Q } from './kit'
import { banksCh1, compCh1, unitCh1 } from './banksCh1'
import { banksCh2, compCh2, unitCh2 } from './banksCh2'
import { banksCh3, compCh3, unitCh3 } from './banksCh3'
import { banksCh4, compCh4, unitCh4 } from './banksCh4'

export const allBanks: Record<string, LessonBank> = {
  ...banksCh1,
  ...banksCh2,
  ...banksCh3,
  ...banksCh4
}

export const exercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(allBanks).map(([id, bank]) => [id, buildLessonExercises(id, bank)])
)

export const unitExercises: Record<string, Exercise[]> = {
  c1: buildUnitExercises('c1', unitCh1),
  c2: buildUnitExercises('c2', unitCh2),
  c3: buildUnitExercises('c3', unitCh3),
  c4: buildUnitExercises('c4', unitCh4)
}

export const comprehensiveExercises: Record<string, Exercise[]> = {
  c1: buildComprehensive('c1', compCh1),
  c2: buildComprehensive('c2', compCh2),
  c3: buildComprehensive('c3', compCh3),
  c4: buildComprehensive('c4', compCh4)
}

export const chapterExercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(unitExercises).map(([id, list]) => [
    id,
    [...list, ...(comprehensiveExercises[id] ?? [])]
  ])
)

export type { Q }
