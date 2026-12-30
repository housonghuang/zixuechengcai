import type { Exercise } from '../../core/types'
import { exercisesCoachJ19 } from './exercisesCoachJ19'
import { exercisesCoachJ20 } from './exercisesCoachJ20'
import { exercisesCoachJ21 } from './exercisesCoachJ21'
import { exercisesCoachJ22 } from './exercisesCoachJ22'
import { exercisesCoachJ23 } from './exercisesCoachJ23'
import { exercisesCoachJ24 } from './exercisesCoachJ24'

export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ19,
  ...exercisesCoachJ20,
  ...exercisesCoachJ21,
  ...exercisesCoachJ22,
  ...exercisesCoachJ23,
  ...exercisesCoachJ24
}
