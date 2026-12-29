import type { Exercise } from '../../core/types'
import { exercisesCoachJ7 } from './exercisesCoachJ7'
import { exercisesCoachJ8 } from './exercisesCoachJ8'
import { exercisesCoachJ9 } from './exercisesCoachJ9'
import { exercisesCoachJ10 } from './exercisesCoachJ10'
import { exercisesCoachJ11 } from './exercisesCoachJ11'
import { exercisesCoachJ12 } from './exercisesCoachJ12'

/** 初中数学七年级下册 6 章 32 个小节配套重点题型（每节 4 题，共 128 题） */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ7,
  ...exercisesCoachJ8,
  ...exercisesCoachJ9,
  ...exercisesCoachJ10,
  ...exercisesCoachJ11,
  ...exercisesCoachJ12
}
