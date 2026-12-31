import type { Exercise } from '../../core/types'
import { exercisesCoachJB31 } from './exercisesCoachJ1'
import { exercisesCoachJB32 } from './exercisesCoachJ2'
import { exercisesCoachJB33 } from './exercisesCoachJ3'
import { exercisesCoachJB34 } from './exercisesCoachJ4'

/** 生物（八年级上）重点题型：合并 4 章 13 节 CoachJ 题库，共 52 题 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJB31,
  ...exercisesCoachJB32,
  ...exercisesCoachJB33,
  ...exercisesCoachJB34
}
