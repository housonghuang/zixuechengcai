import type { Exercise } from '../../core/types'
import { buildComprehensive, buildLessonExercises, buildUnitExercises, type LessonBank, type Q } from './kit'
import { banksCh1, compCh1, unitCh1 } from './banksCh1'
import { banksCh2, compCh2, unitCh2 } from './banksCh2'
import { banksCh3, compCh3, unitCh3 } from './banksCh3'
import { banksCh4, compCh4, unitCh4 } from './banksCh4'
import { banksCh5, compCh5, unitCh5 } from './banksCh5'

export const allBanks: Record<string, LessonBank> = {
  ...banksCh1,
  ...banksCh2,
  ...banksCh3,
  ...banksCh4,
  ...banksCh5
}

export const exercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(allBanks).map(([id, bank]) => [id, buildLessonExercises(id, bank)])
)

export const unitExercises: Record<string, Exercise[]> = {
  b1: buildUnitExercises('b1', unitCh1),
  b2: buildUnitExercises('b2', unitCh2),
  b3: buildUnitExercises('b3', unitCh3),
  b4: buildUnitExercises('b4', unitCh4),
  b5: buildUnitExercises('b5', unitCh5)
}

export const comprehensiveExercises: Record<string, Exercise[]> = {
  b1: buildComprehensive('b1', compCh1),
  b2: buildComprehensive('b2', compCh2),
  b3: buildComprehensive('b3', compCh3),
  b4: buildComprehensive('b4', compCh4),
  b5: buildComprehensive('b5', compCh5)
}

export const chapterExercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(unitExercises).map(([id, list]) => [
    id,
    [...list, ...(comprehensiveExercises[id] ?? [])]
  ])
)

export type { Q }
