import type { Chapter } from '../../core/types'
import { chaptersS2 } from './contentS2'
import { chaptersS3 } from './contentS3'

/** 高中物理（选择性必修第二册、第三册，高二下）10 章 41 节正文 */
export const chapters: Chapter[] = [...chaptersS2, ...chaptersS3]
