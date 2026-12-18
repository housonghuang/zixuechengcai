import type { Chapter, Subject } from './types'
import { DEFAULT_GRADE, grades, type Grade } from './grades'
import { biology } from '../subjects/biology'
import { chemistry } from '../subjects/chemistry'
import { math } from '../subjects/math'
import { physics } from '../subjects/physics'
import { primaryMath } from '../subjects/primary-math'
import { primaryMath2 } from '../subjects/primary-math-2'
import { juniorMath } from '../subjects/junior-math'

/** 学科注册表：新增学科只需在这里加一项 */
export const subjects: Subject[] = [
  math,
  physics,
  chemistry,
  biology,
  primaryMath,
  primaryMath2,
  juniorMath
]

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
