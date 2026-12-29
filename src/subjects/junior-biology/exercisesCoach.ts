import type { Exercise } from '../../core/types'
import { exercisesCoachJB1 } from './exercisesCoachB1'
import { exercisesCoachJB2 } from './exercisesCoachB2'
import { exercisesCoachJB3 } from './exercisesCoachB3'
import { exercisesCoachJB4 } from './exercisesCoachB4'
import { exercisesCoachJB5 } from './exercisesCoachB5'
import { exercisesCoachJB6 } from './exercisesCoachB6'
import { exercisesCoachJB7 } from './exercisesCoachB7'

/** 生物（七年级上）重点题型：合并 7 章 20 节 CoachB 题库，共 80 题 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJB1,
  ...exercisesCoachJB2,
  ...exercisesCoachJB3,
  ...exercisesCoachJB4,
  ...exercisesCoachJB5,
  ...exercisesCoachJB6,
  ...exercisesCoachJB7
}
