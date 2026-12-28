import type { CoachPack } from './examplesCoreTypes'
import { coreExamples1 } from './examplesCore1'
import { coreExamples2 } from './examplesCore2'

/** 第一至四章各小节例题精讲汇总 */
export const coreExamples: Record<string, CoachPack> = {
  ...coreExamples1,
  ...coreExamples2
}
