import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { exercises, unitExercises, comprehensiveExercises } from './exercises'
import { mindmaps, lessonMindmaps } from './mindmaps'
import { lessonTags, chapterTags } from './tags'
import { coachTabs } from './anim/coachData'
import ChemCoach from '../chemistry/anim/ChemCoach.vue'

const Chem4Lab = defineAsyncComponent(() => import('./anim/Chem4Lab.vue'))

const GRADE = 'g2s2'

const anims: Record<string, AnimDef> = {}
for (const chapter of chapters) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-lab`] = { component: Chem4Lab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = {
      component: ChemCoach,
      props: { lessonId: lesson.id, title: '例题精讲', tabs: coachTabs[lesson.id] }
    }
  }
}

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    autoGradable: e.autoGradable ?? (e.type === 'short' && e.tags?.includes('重点题型')),
    tags: [...new Set([...(e.tags ?? []), ...tags])]
  }))
}

function chapterExercisesMap(): Record<string, Exercise[]> {
  const map: Record<string, Exercise[]> = {}
  for (const [key, list] of Object.entries(unitExercises)) {
    map[key] = withMeta(list, 2, chapterTags[key] ?? [])
  }
  for (const [key, list] of Object.entries(comprehensiveExercises)) {
    map[key] = [...(map[key] ?? []), ...withMeta(list, 3, chapterTags[key] ?? [])]
  }
  return map
}

const chaptersWithExtras = chapters.map((c) => {
  const lessons = c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [`${l.id}-lab`, `${l.id}-coach`]
  }))
  const unitPool = [...(unitExercises[c.id] ?? []), ...(comprehensiveExercises[c.id] ?? [])]
  return {
    ...c,
    gradeId: GRADE,
    mindmap: mindmaps[c.id],
    exercises: unitPool.map((e) => withMeta([e], 2, chapterTags[c.id] ?? [])[0]),
    lessons
  }
})

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(chapterExercisesMap())) {
  allExercises[key] = list
}

export const chemistry4: Subject = {
  id: 'chemistry-4',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#3b82f6',
  description: '选择性必修第二、三册：物质结构与性质、有机化学基础',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
