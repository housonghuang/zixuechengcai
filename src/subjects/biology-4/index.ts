import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { exercises, unitExercises, comprehensiveExercises } from './exercises'
import { mindmaps, lessonMindmaps } from './mindmaps'
import { lessonTags, chapterTags } from './tags'
import { coachTabs } from './anim/coachData'
import BioCoach from '../biology-2/anim/BioCoach.vue'

const Bio4Lab = defineAsyncComponent(() => import('./anim/Bio4Lab.vue'))

const GRADE = 'g2s2'

const anims: Record<string, AnimDef> = {}
for (const chapter of chapters) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-lab`] = { component: Bio4Lab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = {
      component: BioCoach,
      props: { lessonId: lesson.id, title: '例题精讲', tabs: coachTabs[lesson.id], variant: 'bio4-coach' }
    }
  }
}

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    tags: [...new Set([...(e.tags ?? []), ...tags])]
  }))
}

const chaptersWithExtras = chapters.map((c) => {
  const lessonList = c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [...new Set([...(l.anims ?? []), `${l.id}-lab`, `${l.id}-coach`])]
  }))
  const unitPool = [...(unitExercises[c.id] ?? []), ...(comprehensiveExercises[c.id] ?? [])]
  return {
    ...c,
    gradeId: GRADE,
    mindmap: mindmaps[c.id],
    exercises: unitPool.map((e) => withMeta([e], 2, chapterTags[c.id] ?? [])[0]),
    lessons: lessonList
  }
})

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(unitExercises)) {
  allExercises[key] = withMeta(list, 2, chapterTags[key] ?? [])
}
for (const [key, list] of Object.entries(comprehensiveExercises)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, chapterTags[key] ?? [])
  ]
}

export const biology4: Subject = {
  id: 'biology-4',
  name: '生物',
  short: '生',
  icon: '🧬',
  color: '#10b981',
  description: '人教版选择性必修第二、三册：种群、群落、生态系统、人与环境、发酵工程、细胞工程、基因工程、生物技术的安全性与伦理问题',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
