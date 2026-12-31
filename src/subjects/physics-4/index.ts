import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercisesS2 } from './exercisesS2'
import { exercisesS3 } from './exercisesS3'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const Physics4Lab = defineAsyncComponent(() => import('./anim/Physics4Lab.vue'))
const Physics4Coach = defineAsyncComponent(() => import('./anim/Physics4Coach.vue'))

const GRADE = 'g2s2'

const anims: Record<string, AnimDef> = {}
for (const chapter of chapters) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-demo`] = { component: Physics4Lab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = { component: Physics4Coach, props: { lessonId: lesson.id } }
  }
}

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    tags: [...new Set([...(e.tags ?? []), ...tags])]
  }))
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: mindmaps[c.id],
  exercises: unitExercises[c.id]?.map((e) => withMeta([e], 2, chapterTags[c.id] ?? [])[0]),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [`${l.id}-demo`, `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const source of [exercisesS2, exercisesS3]) {
  for (const [key, list] of Object.entries(source)) {
    allExercises[key] = [...(allExercises[key] ?? []), ...withMeta(list, 1, lessonTags[key] ?? [])]
  }
}

export const physics4: Subject = {
  id: 'physics-4',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '选择性必修第二册、第三册：安培力与洛伦兹力、电磁感应、交变电流、电磁振荡与电磁波、传感器、分子动理论、热力学定律、原子物理',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
