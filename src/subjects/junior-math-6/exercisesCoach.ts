import type { Exercise } from '../../core/types'
import { exercisesCoachJ31 } from './exercisesCoachJ31'
import { exercisesCoachJ32 } from './exercisesCoachJ32'
import { exercisesCoachJ33 } from './exercisesCoachJ33'
import { exercisesCoachJ34 } from './exercisesCoachJ34'

export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ31,
  ...exercisesCoachJ32,
  ...exercisesCoachJ33,
  ...exercisesCoachJ34
}
