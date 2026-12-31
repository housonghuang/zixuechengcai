import type { Chapter } from '../../core/types'
import { chaptersS1 } from './contentSelect2'
import { chaptersS4 } from './contentOrg'
import { chaptersS7 } from './contentBio'

export const chapters: Chapter[] = [...chaptersS1, ...chaptersS4, ...chaptersS7]
