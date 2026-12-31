import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { exercises, unitExercises, comprehensiveExercises } from './exercises'
import { mindmaps, lessonMindmaps } from './mindmaps'
import { lessonTags, chapterTags } from './tags'
import { coachTabs } from './anim/coachData'
import BioCoach from '../biology-2/anim/BioCoach.vue'

const Bio3Lab = defineAsyncComponent(() => import('./anim/Bio3Lab.vue'))

const GRADE = 'g2s1'

const anims: Record<string, AnimDef> = {}
for (const chapter of chapters) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-lab`] = { component: Bio3Lab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = {
      component: BioCoach,
      props: { lessonId: lesson.id, title: '例题精讲', tabs: coachTabs[lesson.id], variant: 'bio3-coach' }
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

export const biology3: Subject = {
  id: 'biology-3',
  name: '生物',
  short: '生',
  icon: '🧬',
  color: '#10b981',
  description: '人教版选择性必修第一册：人体的内环境与稳态、神经调节、体液调节、免疫调节、植物生命活动的调节',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
