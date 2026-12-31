import type { Exercise } from '../../core/types'
import { exercisesCoachJ0 } from './exercisesCoachJ0'
import { exercisesCoachJ1 } from './exercisesCoachJ1'
import { exercisesCoachJ2 } from './exercisesCoachJ2'
import { exercisesCoachJ3 } from './exercisesCoachJ3'

/**
 * 九年级下册化学重点题型汇总：9 个普通小节 × 4 题 + 2 个旗舰小节 × 16 题 = 68 题。
 * 按 lessonId 组织，全部带「重点题型」标签。
 */
export const exercisesCoach: Record<string, Exercise[]> = {
  ...exercisesCoachJ0,
  ...exercisesCoachJ1,
  ...exercisesCoachJ2,
  ...exercisesCoachJ3
}
