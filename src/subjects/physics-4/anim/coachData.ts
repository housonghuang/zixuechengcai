import type { CoachTab } from './coachKit'
import { coachDataS2 } from '../coachDataS2'
import { coachDataS3 } from '../coachDataS3'

export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataS2,
  ...coachDataS3
}

export const coachLessonIds = Object.keys(coachTabs)
