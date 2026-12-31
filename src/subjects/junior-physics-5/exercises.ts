import type { Exercise } from '../../core/types'
import { baseCh1, moreCh1, hardCh1, coachCh1, compCh1 } from './exercisesCh1'
import { baseCh2, moreCh2, hardCh2, coachCh2, compCh2 } from './exercisesCh2'
import { baseCh3, moreCh3, hardCh3, coachCh3, compCh3 } from './exercisesCh3'
import { baseCh4, moreCh4, hardCh4, coachCh4, compCh4 } from './exercisesCh4'
import { baseCh5, moreCh5, hardCh5, coachCh5, compCh5 } from './exercisesCh5'
import { baseCh6, moreCh6, hardCh6, coachCh6, compCh6 } from './exercisesCh6'
import { baseCh7, moreCh7, hardCh7, coachCh7, compCh7 } from './exercisesCh7'
import { baseCh8, moreCh8, hardCh8, coachCh8, compCh8 } from './exercisesCh8'
import { baseCh9, moreCh9, hardCh9, coachCh9, compCh9 } from './exercisesCh9'
import { baseCh10, moreCh10, hardCh10, coachCh10, compCh10 } from './exercisesCh10'

function merge(...parts: Record<string, Exercise[]>[]): Record<string, Exercise[]> {
  const out: Record<string, Exercise[]> = {}
  for (const part of parts) {
    for (const [key, list] of Object.entries(part)) {
      out[key] = [...(out[key] ?? []), ...list]
    }
  }
  return out
}

export const exercises = merge(
  baseCh1, baseCh2, baseCh3, baseCh4, baseCh5,
  baseCh6, baseCh7, baseCh8, baseCh9, baseCh10
)
export const exercisesMore = merge(
  moreCh1, moreCh2, moreCh3, moreCh4, moreCh5,
  moreCh6, moreCh7, moreCh8, moreCh9, moreCh10
)
export const exercisesHard = merge(
  hardCh1, hardCh2, hardCh3, hardCh4, hardCh5,
  hardCh6, hardCh7, hardCh8, hardCh9, hardCh10
)
export const exercisesCoach = merge(
  coachCh1, coachCh2, coachCh3, coachCh4, coachCh5,
  coachCh6, coachCh7, coachCh8, coachCh9, coachCh10
)
export const exercisesComprehensive: Record<string, Exercise[]> = {
  'p9-internal-topic': compCh1,
  'p9-heat-use-topic': compCh2,
  'p9-circuit-topic': compCh3,
  'p9-voltage-resistance-topic': compCh4,
  'p9-ohm-topic': compCh5,
  'p9-power-topic': compCh6,
  'p9-life-electric-topic': compCh7,
  'p9-magnet-topic': compCh8,
  'p9-info-topic': compCh9,
  'p9-energy-topic': compCh10
}
