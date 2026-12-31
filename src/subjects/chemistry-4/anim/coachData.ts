import { buildCoachMap } from '../../chemistry-3/kit'
import { allBanks } from '../exercises'

/** 高二下化学 19 节 × 4 页精讲数据（共 76 页） */
export const coachTabs = buildCoachMap(allBanks)
export const coachLessonIds = Object.keys(coachTabs)
