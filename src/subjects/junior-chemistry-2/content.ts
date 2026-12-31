import type { Chapter } from '../../core/types'
import { contentCh0 } from './contentCh0'
import { contentCh1 } from './contentCh1'
import { contentCh2 } from './contentCh2'
import { contentCh3 } from './contentCh3'

export const chapters: Chapter[] = [
  ...contentCh0,
  ...contentCh1,
  ...contentCh2,
  ...contentCh3
]
