import type { Exercise } from '../../core/types'
import { exercisesCoachJ13 } from './exercisesCoachJ13'
import { exercisesCoachJ14 } from './exercisesCoachJ14'
import { exercisesCoachJ15 } from './exercisesCoachJ15'
import { exercisesCoachJ16 } from './exercisesCoachJ16'
import { exercisesCoachJ17 } from './exercisesCoachJ17'
import { exercisesCoachJ18 } from './exercisesCoachJ18'

/** 初中数学八年级上册 6 章 33 个小节配套重点题型（每节 4 题，共 132 题） */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ13,
  ...exercisesCoachJ14,
  ...exercisesCoachJ15,
  ...exercisesCoachJ16,
  ...exercisesCoachJ17,
  ...exercisesCoachJ18
}
