import { lessonTagsCh1, chapterTagsCh1, mindmapCh1, lessonMindmapsCh1 } from './metaCh1'
import { lessonTagsCh2, chapterTagsCh2, mindmapCh2, lessonMindmapsCh2 } from './metaCh2'
import { lessonTagsCh3, chapterTagsCh3, mindmapCh3, lessonMindmapsCh3 } from './metaCh3'
import { lessonTagsCh4, chapterTagsCh4, mindmapCh4, lessonMindmapsCh4 } from './metaCh4'
import { lessonTagsCh5, chapterTagsCh5, mindmapCh5, lessonMindmapsCh5 } from './metaCh5'
import { lessonTagsCh6, chapterTagsCh6, mindmapCh6, lessonMindmapsCh6 } from './metaCh6'

export const lessonTags: Record<string, string[]> = {
  ...lessonTagsCh1,
  ...lessonTagsCh2,
  ...lessonTagsCh3,
  ...lessonTagsCh4,
  ...lessonTagsCh5,
  ...lessonTagsCh6
}

export const chapterTags: Record<string, string[]> = {
  p8c7: chapterTagsCh1,
  p8c8: chapterTagsCh2,
  p8c9: chapterTagsCh3,
  p8c10: chapterTagsCh4,
  p8c11: chapterTagsCh5,
  p8c12: chapterTagsCh6
}

export const mindmaps: Record<string, string> = {
  p8c7: mindmapCh1,
  p8c8: mindmapCh2,
  p8c9: mindmapCh3,
  p8c10: mindmapCh4,
  p8c11: mindmapCh5,
  p8c12: mindmapCh6
}

export const lessonMindmaps: Record<string, string> = {
  ...lessonMindmapsCh1,
  ...lessonMindmapsCh2,
  ...lessonMindmapsCh3,
  ...lessonMindmapsCh4,
  ...lessonMindmapsCh5,
  ...lessonMindmapsCh6
}
