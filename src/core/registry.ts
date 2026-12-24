import type { Chapter, Subject } from './types'
import { DEFAULT_GRADE, grades, type Grade } from './grades'

/** 学科注册表：由 subjectLoader 按需加载后填充分科数据 */
export const subjects: Subject[] = []

/** 注册已加载的学科模块（保持传入顺序） */
export function registerSubjects(list: Subject[]): void {
  subjects.splice(0, subjects.length, ...list)
}

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function gradeOf(chapter: Chapter): string {
  return chapter.gradeId ?? DEFAULT_GRADE
}

/** 某个年级/学期下有内容的学科 */
export function getSubjectsForGrade(gradeId: string): Subject[] {
  return subjects.filter((s) => s.chapters.some((c) => gradeOf(c) === gradeId))
}

/** 只返回有内容的年级/学期 */
export function getAvailableGrades(): Grade[] {
  return grades.filter((g) =>
    subjects.some((s) => s.chapters.some((c) => gradeOf(c) === g.id))
  )
}

/** 某个学科在指定年级/学期下的章节 */
export function getChaptersForGrade(subjectId: string, gradeId: string): Chapter[] {
  return getSubject(subjectId)?.chapters.filter((c) => gradeOf(c) === gradeId) ?? []
}

export function getChapter(subjectId: string, chapterId: string) {
  return getSubject(subjectId)?.chapters.find((c) => c.id === chapterId)
}

export function getLesson(subjectId: string, chapterId: string, lessonId: string) {
  return getChapter(subjectId, chapterId)?.lessons.find((l) => l.id === lessonId)
}
