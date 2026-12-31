import type { Exercise } from '../../core/types'
import { exercisesCoachJB41 } from './exercisesCoachJ1'
import { exercisesCoachJB42 } from './exercisesCoachJ2'
import { exercisesCoachJB43 } from './exercisesCoachJ3'
import { exercisesCoachJB44 } from './exercisesCoachJ4'

/** 生物（八年级下）重点题型：合并 4 章 13 节 CoachJ 题库，共 52 题 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJB41,
  ...exercisesCoachJB42,
  ...exercisesCoachJB43,
  ...exercisesCoachJB44
}
