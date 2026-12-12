import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesComprehensive } from './exercisesComprehensive'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const ParabolaPlot = defineAsyncComponent(() => import('./anim/ParabolaPlot.vue'))
const FunctionExplorer = defineAsyncComponent(() => import('./anim/FunctionExplorer.vue'))
const SetVenn = defineAsyncComponent(() => import('./anim/SetVenn.vue'))
const UnitCircle = defineAsyncComponent(() => import('./anim/UnitCircle.vue'))

const GRADE = 'g1s1'

const lessonAnims: Record<string, string[]> = {
  sets: ['set-venn'],
  'set-relations': ['set-venn'],
  'set-operations': ['set-venn'],
  inequality: ['function-explorer'],
  'quadratic-inequality': ['parabola'],
  'quadratic-function': ['parabola'],
  'function-concept': ['function-explorer'],
  'function-representation': ['function-explorer'],
  monotonicity: ['function-explorer'],
  parity: ['function-explorer'],
  'power-function': ['function-explorer'],
  exponential: ['function-explorer'],
  logarithm: ['function-explorer'],
  'function-application': ['function-explorer'],
  'angle-radian': ['unit-circle'],
  'trig-concept': ['unit-circle'],
  induction: ['unit-circle'],
  'trig-graph': ['unit-circle', 'function-explorer'],
  'trig-transform': ['function-explorer']
}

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
  exercises: unitExercises[c.id]?.map((e) =>
    withMeta([e], 2, chapterTags[c.id] ?? [])[0]
  ),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: lessonAnims[l.id] ?? []
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, lessonTags[key] ?? [])
  ]
}

export const math: Subject = {
  id: 'math',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#a855f7',
  description: '必修第一册：集合与逻辑、一元二次不等式、函数、指数对数、三角函数',
  chapters: chaptersWithExtras,
  anims: {
    parabola: { component: ParabolaPlot },
    'function-explorer': { component: FunctionExplorer },
    'set-venn': { component: SetVenn },
    'unit-circle': { component: UnitCircle }
  },
  exercises: allExercises
}
