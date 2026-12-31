import type { Exercise } from '../../core/types'
import { buildComprehensive, buildLessonExercises, buildUnitExercises, type LessonBank, type Q } from '../biology-3/kit'
import { banksS1, compS1, unitS1 } from './banksS1'
import { banksS2, compS2, unitS2 } from './banksS2'
import { banksS3, compS3, unitS3 } from './banksS3'
import { banksS4, compS4, unitS4 } from './banksS4'
import { banksS5, compS5, unitS5 } from './banksS5'
import { banksS6, compS6, unitS6 } from './banksS6'
import { banksS7, compS7, unitS7 } from './banksS7'
import { banksS8, compS8, unitS8 } from './banksS8'

export const allBanks: Record<string, LessonBank> = {
  ...banksS1,
  ...banksS2,
  ...banksS3,
  ...banksS4,
  ...banksS5,
  ...banksS6,
  ...banksS7,
  ...banksS8
}

export const exercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(allBanks).map(([id, bank]) => [id, buildLessonExercises(id, bank)])
)

export const unitExercises: Record<string, Exercise[]> = {
  e1: buildUnitExercises('e1', unitS1),
  e2: buildUnitExercises('e2', unitS2),
  e3: buildUnitExercises('e3', unitS3),
  e4: buildUnitExercises('e4', unitS4),
  t1: buildUnitExercises('t1', unitS5),
  t2: buildUnitExercises('t2', unitS6),
  t3: buildUnitExercises('t3', unitS7),
  t4: buildUnitExercises('t4', unitS8)
}

export const comprehensiveExercises: Record<string, Exercise[]> = {
  e1: buildComprehensive('e1', compS1),
  e2: buildComprehensive('e2', compS2),
  e3: buildComprehensive('e3', compS3),
  e4: buildComprehensive('e4', compS4),
  t1: buildComprehensive('t1', compS5),
  t2: buildComprehensive('t2', compS6),
  t3: buildComprehensive('t3', compS7),
  t4: buildComprehensive('t4', compS8)
}

export const chapterExercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(unitExercises).map(([id, list]) => [
    id,
    [...list, ...(comprehensiveExercises[id] ?? [])]
  ])
)

export type { Q }
