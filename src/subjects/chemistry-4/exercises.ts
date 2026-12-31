import type { Exercise } from '../../core/types'
import { buildComprehensive, buildLessonExercises, buildUnitExercises, type LessonBank, type Q } from '../chemistry-3/kit'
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
  s1: buildUnitExercises('s1', unitS1),
  s2: buildUnitExercises('s2', unitS2),
  s3: buildUnitExercises('s3', unitS3),
  s4: buildUnitExercises('s4', unitS4),
  s5: buildUnitExercises('s5', unitS5),
  s6: buildUnitExercises('s6', unitS6),
  s7: buildUnitExercises('s7', unitS7),
  s8: buildUnitExercises('s8', unitS8)
}

export const comprehensiveExercises: Record<string, Exercise[]> = {
  s1: buildComprehensive('s1', compS1),
  s2: buildComprehensive('s2', compS2),
  s3: buildComprehensive('s3', compS3),
  s4: buildComprehensive('s4', compS4),
  s5: buildComprehensive('s5', compS5),
  s6: buildComprehensive('s6', compS6),
  s7: buildComprehensive('s7', compS7),
  s8: buildComprehensive('s8', compS8)
}

export const chapterExercises: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(unitExercises).map(([id, list]) => [
    id,
    [...list, ...(comprehensiveExercises[id] ?? [])]
  ])
)

export type { Q }
