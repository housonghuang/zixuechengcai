import type { Subject } from './types'
import { chemistry } from '../subjects/chemistry'
import { math } from '../subjects/math'
import { physics } from '../subjects/physics'

/** 学科注册表：新增学科只需在这里加一项 */
export const subjects: Subject[] = [chemistry, math, physics]

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function getChapter(subjectId: string, chapterId: string) {
  return getSubject(subjectId)?.chapters.find((c) => c.id === chapterId)
}

export function getLesson(subjectId: string, chapterId: string, lessonId: string) {
  return getChapter(subjectId, chapterId)?.lessons.find((l) => l.id === lessonId)
}
