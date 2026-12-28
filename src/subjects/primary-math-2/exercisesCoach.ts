import type { Exercise } from '../../core/types'
import { exercisesCoachP1 } from './exercisesCoachP1'
import { exercisesCoachP2 } from './exercisesCoachP2'
import { exercisesCoachP3 } from './exercisesCoachP3'
import { exercisesCoachP4 } from './exercisesCoachP4'
import { exercisesCoachP5 } from './exercisesCoachP5'
import { exercisesCoachP6 } from './exercisesCoachP6'

/** 小学数学六年级下册 6 个单元 31 个小节配套重点题型（每节 4 题，共 124 题） */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachP1,
  ...exercisesCoachP2,
  ...exercisesCoachP3,
  ...exercisesCoachP4,
  ...exercisesCoachP5,
  ...exercisesCoachP6
}
