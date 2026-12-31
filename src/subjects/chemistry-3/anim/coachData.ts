import { buildCoachMap } from '../kit'
import { allBanks } from '../exercises'

/** 高二上化学 14 节 × 4 页精讲数据（共 56 页） */
export const coachTabs = buildCoachMap(allBanks)
export const coachLessonIds = Object.keys(coachTabs)
