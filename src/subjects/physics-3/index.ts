import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesCoach } from './exercisesCoach'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const Physics3Lab = defineAsyncComponent(() => import('./anim/Physics3Lab.vue'))
const Physics3Coach = defineAsyncComponent(() => import('./anim/Physics3Coach.vue'))

const GRADE = 'g2s1'

const anims: Record<string, AnimDef> = {}
for (const chapter of chapters) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-demo`] = { component: Physics3Lab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = { component: Physics3Coach, props: { lessonId: lesson.id } }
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
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta(list, 2, lessonTags[key] ?? [])]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta(list, 3, lessonTags[key] ?? [])]
}
for (const [key, list] of Object.entries(exercisesCoach)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta(list, 2, lessonTags[key] ?? [])]
}

export const physics3: Subject = {
  id: 'physics-3',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '选择性必修第一册：动量守恒定律、机械振动、机械波、光',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
