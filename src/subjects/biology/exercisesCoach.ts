import type { Exercise } from '../../core/types'
import { exercisesCoachB1 } from './exercisesCoachB1'
import { exercisesCoachB2 } from './exercisesCoachB2'
import { exercisesCoachB3 } from './exercisesCoachB3'
import { exercisesCoachB4 } from './exercisesCoachB4'
import { exercisesCoachB5 } from './exercisesCoachB5'
import { exercisesCoachB6 } from './exercisesCoachB6'

/** 生物 6 章 19 个非参考小节配套重点题型（每节 4 题，共 76 题） */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachB1,
  ...exercisesCoachB2,
  ...exercisesCoachB3,
  ...exercisesCoachB4,
  ...exercisesCoachB5,
  ...exercisesCoachB6
}
