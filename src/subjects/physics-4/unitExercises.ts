import type { Exercise } from '../../core/types'
import { unitExercisesS2 } from './unitExercisesS2'
import { unitExercisesS3 } from './unitExercisesS3'

export const unitExercises: Record<string, Exercise[]> = { ...unitExercisesS2, ...unitExercisesS3 }
