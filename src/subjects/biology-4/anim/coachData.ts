import type { CoachTab } from '../biology/anim/coachKit'
import { buildCoachMap } from '../../biology-3/kit'
import { allBanks } from '../exercises'

/** 生物（高二下，选择性必修第二、三册）8 章 27 个小节通用例题精讲数据（每节 4 页，共 108 页） */
export const coachTabs: Record<string, CoachTab[]> = buildCoachMap(allBanks)

export const coachLessonIds = Object.keys(coachTabs)
