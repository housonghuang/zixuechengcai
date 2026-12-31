import type { CoachTab } from '../biology/anim/coachKit'
import { buildCoachMap } from '../kit'
import { allBanks } from '../exercises'

/** 生物（高二上，选择性必修第一册）5 章 18 个小节通用例题精讲数据（每节 4 页，共 72 页） */
export const coachTabs: Record<string, CoachTab[]> = buildCoachMap(allBanks)

export const coachLessonIds = Object.keys(coachTabs)
