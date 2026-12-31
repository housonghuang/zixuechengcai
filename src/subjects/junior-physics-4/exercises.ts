import type { Exercise } from '../../core/types'
import { baseCh1, moreCh1, hardCh1, coachCh1, compCh1 } from './exercisesCh1'
import { baseCh2, moreCh2, hardCh2, coachCh2, compCh2 } from './exercisesCh2'
import { baseCh3, moreCh3, hardCh3, coachCh3, compCh3 } from './exercisesCh3'
import { baseCh4, moreCh4, hardCh4, coachCh4, compCh4 } from './exercisesCh4'
import { baseCh5, moreCh5, hardCh5, coachCh5, compCh5 } from './exercisesCh5'
import { baseCh6, moreCh6, hardCh6, coachCh6, compCh6 } from './exercisesCh6'

function merge(...parts: Record<string, Exercise[]>[]): Record<string, Exercise[]> {
  const out: Record<string, Exercise[]> = {}
  for (const part of parts) {
    for (const [key, list] of Object.entries(part)) {
      out[key] = [...(out[key] ?? []), ...list]
    }
  }
  return out
}

export const exercises = merge(baseCh1, baseCh2, baseCh3, baseCh4, baseCh5, baseCh6)
export const exercisesMore = merge(moreCh1, moreCh2, moreCh3, moreCh4, moreCh5, moreCh6)
export const exercisesHard = merge(hardCh1, hardCh2, hardCh3, hardCh4, hardCh5, hardCh6)
export const exercisesCoach = merge(coachCh1, coachCh2, coachCh3, coachCh4, coachCh5, coachCh6)
export const exercisesComprehensive: Record<string, Exercise[]> = {
  'p8-force-topic': compCh1,
  'p8-motion-force-topic': compCh2,
  'p8-pressure-topic': compCh3,
  'p8-buoyancy-topic': compCh4,
  'p8-work-energy-topic': compCh5,
  'p8-simple-machine-topic': compCh6
}
