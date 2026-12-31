import type { Chapter } from '../../core/types'
import { chaptersCh1 } from './contentCh1'
import { chaptersCh2 } from './contentCh2'
import { chaptersCh3 } from './contentCh3'
import { chaptersCh4 } from './contentCh4'
import { chaptersCh5 } from './contentCh5'

export const chapters: Chapter[] = [
  ...chaptersCh1,
  ...chaptersCh2,
  ...chaptersCh3,
  ...chaptersCh4,
  ...chaptersCh5
]
