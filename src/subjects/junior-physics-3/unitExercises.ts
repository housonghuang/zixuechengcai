import type { Exercise } from '../../core/types'
import { unitCh1 } from './unitCh1'
import { unitCh2 } from './unitCh2'
import { unitCh3 } from './unitCh3'
import { unitCh4 } from './unitCh4'
import { unitCh5 } from './unitCh5'
import { unitCh6 } from './unitCh6'

export const unitExercises: Record<string, Exercise[]> = {
  p8c1: unitCh1,
  p8c2: unitCh2,
  p8c3: unitCh3,
  p8c4: unitCh4,
  p8c5: unitCh5,
  p8c6: unitCh6
}
