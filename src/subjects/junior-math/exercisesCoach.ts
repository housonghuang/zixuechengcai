import type { Exercise } from '../../core/types'
import { exercisesCoachJ1 } from './exercisesCoachJ1'
import { exercisesCoachJ2 } from './exercisesCoachJ2'
import { exercisesCoachJ3 } from './exercisesCoachJ3'
import { exercisesCoachJ4 } from './exercisesCoachJ4'
import { exercisesCoachJ5 } from './exercisesCoachJ5'
import { exercisesCoachJ6 } from './exercisesCoachJ6'

/** 初中数学七年级上册 6 章 34 个小节配套重点题型（每节 4 题，共 136 题） */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ1,
  ...exercisesCoachJ2,
  ...exercisesCoachJ3,
  ...exercisesCoachJ4,
  ...exercisesCoachJ5,
  ...exercisesCoachJ6
}
