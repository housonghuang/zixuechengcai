import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesCoach } from './exercisesCoach'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const JuniorCoach = defineAsyncComponent(() => import('./anim/JuniorCoach.vue'))

const COACH_LESSONS = [
  'j2-lines-intersect',
  'j2-perpendicular',
  'j2-three-lines',
  'j2-parallel-concept',
  'j2-parallel-judge',
  'j2-parallel-property',
  'j2-proposition',
  'j2-translation',
  'j2-topic-parallel',
  'j2-square-root',
  'j2-cube-root',
  'j2-real-number',
  'j2-topic-real',
  'j2-coord-concept',
  'j2-coord-figure',
  'j2-coord-location',
  'j2-coord-translate',
  'j2-topic-coord',
  'j2-system-concept',
  'j2-system-substitution',
  'j2-system-elimination',
  'j2-system-application',
  'j2-system-triple',
  'j2-topic-system',
  'j2-inequality-concept',
  'j2-inequality-property',
  'j2-linear-inequality',
  'j2-inequality-system',
  'j2-topic-inequality',
  'j2-survey',
  'j2-histogram',
  'j2-topic-data'
] as const

const GRADE = 'g7s2'

const lessonAnims: Record<string, string[]> = Object.fromEntries(
  COACH_LESSONS.map((id) => [id, []])
)

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    tags: [...new Set([...tags, ...(e.tags ?? [])])]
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
    anims: [...(lessonAnims[l.id] ?? []), `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCoach)) {
  allExercises[key] = [
    ...withMeta(list, 2, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}

export const juniorMath2: Subject = {
  id: 'junior-math-2',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#f97316',
  description:
    '人教版七年级下册：相交线与平行线、实数、平面直角坐标系、二元一次方程组、不等式与不等式组、数据的收集整理与描述',
  chapters: chaptersWithExtras,
  anims: {
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
