import { coachDataJ25 } from './coachDataJ25'
import { coachDataJ26 } from './coachDataJ26'
import { coachDataJ27 } from './coachDataJ27'
import { coachDataJ28 } from './coachDataJ28'
import { coachDataJ29 } from './coachDataJ29'
import { coachDataJ30 } from './coachDataJ30'

/** 初中数学九年级上册 6 章 29 个小节通用例题精讲数据（每节 4 页，共 116 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ25,
  ...coachDataJ26,
  ...coachDataJ27,
  ...coachDataJ28,
  ...coachDataJ29,
  ...coachDataJ30
}

export const coachLessonIds = Object.keys(coachTabs)
