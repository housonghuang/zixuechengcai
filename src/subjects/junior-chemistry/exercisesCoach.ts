import type { Exercise } from '../../core/types'
import { exercisesCoachJ0 } from './exercisesCoachJ0'
import { exercisesCoachJ1 } from './exercisesCoachJ1'
import { exercisesCoachJ2 } from './exercisesCoachJ2'
import { exercisesCoachJ3 } from './exercisesCoachJ3'
import { exercisesCoachJ4 } from './exercisesCoachJ4'
import { exercisesCoachJ5 } from './exercisesCoachJ5'
import { exercisesCoachJ6 } from './exercisesCoachJ6'
import { exercisesCoachJ7 } from './exercisesCoachJ7'

/**
 * 九年级上册化学重点题型汇总：17 个普通小节 × 4 题 + 2 个 flagship 小节 × 16 题 = 100 题。
 * 按 lessonId 组织，全部带「重点题型」标签。
 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ0,
  ...exercisesCoachJ1,
  ...exercisesCoachJ2,
  ...exercisesCoachJ3,
  ...exercisesCoachJ4,
  ...exercisesCoachJ5,
  ...exercisesCoachJ6,
  ...exercisesCoachJ7
}
