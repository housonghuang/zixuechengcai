import type { Exercise } from '../../core/types'
import { unitCh1, unitCh2, unitCh3 } from './unitCh1'
import { unitCh4, unitCh5, unitCh6 } from './unitCh4'
import { unitCh7, unitCh8, unitCh9, unitCh10 } from './unitCh7'

export const unitExercises: Record<string, Exercise[]> = {
  p9c1: unitCh1,
  p9c2: unitCh2,
  p9c3: unitCh3,
  p9c4: unitCh4,
  p9c5: unitCh5,
  p9c6: unitCh6,
  p9c7: unitCh7,
  p9c8: unitCh8,
  p9c9: unitCh9,
  p9c10: unitCh10
}
