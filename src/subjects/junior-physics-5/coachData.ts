import type { CoachTab } from './anim/coachKit'
import { coachCh1 } from './coachDataCh1'
import { coachCh2 } from './coachDataCh2'
import { coachCh3 } from './coachDataCh3'
import { coachCh4 } from './coachDataCh4'
import { coachCh5 } from './coachDataCh5'
import { coachCh6 } from './coachDataCh6'
import { coachCh7 } from './coachDataCh7'
import { coachCh8 } from './coachDataCh8'
import { coachCh9 } from './coachDataCh9'
import { coachCh10 } from './coachDataCh10'

/** 初中物理九全 30 个小节的例题精讲数据（每节 4 页，共 120 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachCh1,
  ...coachCh2,
  ...coachCh3,
  ...coachCh4,
  ...coachCh5,
  ...coachCh6,
  ...coachCh7,
  ...coachCh8,
  ...coachCh9,
  ...coachCh10
}

export const coachLessonIds = Object.keys(coachTabs)
