import { coachDataJ31 } from './coachDataJ31'
import { coachDataJ32 } from './coachDataJ32'
import { coachDataJ33 } from './coachDataJ33'
import { coachDataJ34 } from './coachDataJ34'

/** 初中数学九年级下册 4 章 17 个小节通用例题精讲数据（每节 4 页，共 68 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ31,
  ...coachDataJ32,
  ...coachDataJ33,
  ...coachDataJ34
}

export const coachLessonIds = Object.keys(coachTabs)
