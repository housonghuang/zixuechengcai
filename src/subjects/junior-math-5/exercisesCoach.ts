import type { Exercise } from '../../core/types'
import { exercisesCoachJ25 } from './exercisesCoachJ25'
import { exercisesCoachJ26 } from './exercisesCoachJ26'
import { exercisesCoachJ27 } from './exercisesCoachJ27'
import { exercisesCoachJ28 } from './exercisesCoachJ28'
import { exercisesCoachJ29 } from './exercisesCoachJ29'
import { exercisesCoachJ30 } from './exercisesCoachJ30'

export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ25,
  ...exercisesCoachJ26,
  ...exercisesCoachJ27,
  ...exercisesCoachJ28,
  ...exercisesCoachJ29,
  ...exercisesCoachJ30
}
