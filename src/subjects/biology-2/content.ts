import type { Chapter } from '../../core/types'
import { chaptersH1 } from './contentCh1'
import { chaptersH2 } from './contentCh2'
import { chaptersH3 } from './contentCh3'
import { chaptersH4 } from './contentCh4'
import { chaptersH5 } from './contentCh5'
import { chaptersH6 } from './contentCh6'

export const chapters: Chapter[] = [
  ...chaptersH1,
  ...chaptersH2,
  ...chaptersH3,
  ...chaptersH4,
  ...chaptersH5,
  ...chaptersH6
]
