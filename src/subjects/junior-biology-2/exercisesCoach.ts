import type { Exercise } from '../../core/types'
import { exercisesCoachJB21 } from './exercisesCoachJ1'
import { exercisesCoachJB22 } from './exercisesCoachJ2'
import { exercisesCoachJB23 } from './exercisesCoachJ3'
import { exercisesCoachJB24 } from './exercisesCoachJ4'
import { exercisesCoachJB25 } from './exercisesCoachJ5'
import { exercisesCoachJB26 } from './exercisesCoachJ6'
import { exercisesCoachJB27 } from './exercisesCoachJ7'

/** 重点题型：7 章共 18 个小节，每节 4 题（单选/多选/填空/简答），合计 72 题。 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJB21,
  ...exercisesCoachJB22,
  ...exercisesCoachJB23,
  ...exercisesCoachJB24,
  ...exercisesCoachJB25,
  ...exercisesCoachJB26,
  ...exercisesCoachJB27
}
