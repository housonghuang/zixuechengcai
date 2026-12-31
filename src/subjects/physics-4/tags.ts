import { lessonTagsS2, chapterTagsS2 } from './tagsS2'
import { lessonTagsS3, chapterTagsS3 } from './tagsS3'

export const lessonTags: Record<string, string[]> = { ...lessonTagsS2, ...lessonTagsS3 }
export const chapterTags: Record<string, string[]> = { ...chapterTagsS2, ...chapterTagsS3 }
