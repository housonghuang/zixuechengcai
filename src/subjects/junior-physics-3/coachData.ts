import type { CoachTab } from './anim/coachKit'
import { coachCh1 } from './coachDataCh1'
import { coachCh2 } from './coachDataCh2'
import { coachCh3 } from './coachDataCh3'
import { coachCh4 } from './coachDataCh4'
import { coachCh5 } from './coachDataCh5'
import { coachCh6 } from './coachDataCh6'

/** 初中物理八上 32 个例题精讲数据（26 个常规小节 × 3 页 + 6 个专题 × 4 页 = 102 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachCh1,
  ...coachCh2,
  ...coachCh3,
  ...coachCh4,
  ...coachCh5,
  ...coachCh6
}

export const coachLessonIds = Object.keys(coachTabs)
