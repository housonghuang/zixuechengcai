import type { Chapter } from '../../core/types'
import { chaptersS1 } from './contentS1'
import { chaptersS2 } from './contentS2'
import { chaptersS3 } from './contentS3'
import { chaptersS4 } from './contentS4'
import { chaptersS5 } from './contentS5'
import { chaptersS6 } from './contentS6'
import { chaptersS7 } from './contentS7'
import { chaptersS8 } from './contentS8'

export const chapters: Chapter[] = [
  ...chaptersS1,
  ...chaptersS2,
  ...chaptersS3,
  ...chaptersS4,
  ...chaptersS5,
  ...chaptersS6,
  ...chaptersS7,
  ...chaptersS8
]
