import type { Exercise } from '../../core/types'
import { exercisesCoreM1 } from './exercisesCoreM1'
import { exercisesCoreM2 } from './exercisesCoreM2'
import { exercisesCoreM3 } from './exercisesCoreM3'
import { exercisesCoreM4 } from './exercisesCoreM4'

/** 第一至四章精选重点题型配套练习 */
export const exercisesCore: Record<string, Exercise[]> = {
  ...exercisesCoreM1,
  ...exercisesCoreM2,
  ...exercisesCoreM3,
  ...exercisesCoreM4
}
