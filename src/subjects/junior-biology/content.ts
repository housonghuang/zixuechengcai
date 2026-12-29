import type { Chapter } from '../../core/types'
import { chaptersJb1 } from './contentCh1'
import { chaptersJb2 } from './contentCh2'
import { chaptersJb3 } from './contentCh3'
import { chaptersJb4 } from './contentCh4'
import { chaptersJb5 } from './contentCh5'
import { chaptersJb6 } from './contentCh6'
import { chaptersJb7 } from './contentCh7'

export const chapters: Chapter[] = [
  ...chaptersJb1,
  ...chaptersJb2,
  ...chaptersJb3,
  ...chaptersJb4,
  ...chaptersJb5,
  ...chaptersJb6,
  ...chaptersJb7
]
