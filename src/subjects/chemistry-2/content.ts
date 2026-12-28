import type { Chapter } from '../../core/types'
import { chaptersCh5 } from './contentCh5'
import { chaptersCh6 } from './contentCh6'
import { chaptersCh7 } from './contentCh7'
import { chaptersCh8 } from './contentCh8'

export const chapters: Chapter[] = [
  ...chaptersCh5,
  ...chaptersCh6,
  ...chaptersCh7,
  ...chaptersCh8
]
