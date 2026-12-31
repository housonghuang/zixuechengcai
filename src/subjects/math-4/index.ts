import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesCoach } from './exercisesCoach'
import { exercisesComprehensive } from './exercisesComprehensive'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const Math4Coach = defineAsyncComponent(() => import('./anim/Math4Coach.vue'))

const GRADE = 'g2s2'

const lessonAnims: Record<string, string[]> = {
  'seq-concept': ['seq-concept-coach'],
  'seq-arithmetic': ['seq-arithmetic-coach'],
  'seq-geometric': ['seq-geometric-coach'],
  'seq-induction': ['seq-induction-coach'],
  'derivative-concept': ['derivative-concept-coach'],
  'derivative-calc': ['derivative-calc-coach'],
  'derivative-apply': ['derivative-apply-coach'],
  'counting-principles': ['counting-principles-coach'],
  'permutation-combination': ['permutation-combination-coach'],
  'binomial-theorem': ['binomial-theorem-coach'],
  'conditional-probability': ['conditional-probability-coach'],
  'random-variable': ['random-variable-coach'],
  'numeric-characteristics': ['numeric-characteristics-coach'],
  'binomial-hypergeometric': ['binomial-hypergeometric-coach'],
  'normal-distribution': ['normal-distribution-coach'],
  correlation: ['correlation-coach'],
  regression: ['regression-coach'],
  'independence-test': ['independence-test-coach']
}

const anims: Record<string, AnimDef> = {}
for (const [lessonId, keys] of Object.entries(lessonAnims)) {
  for (const key of keys) {
    anims[key] = { component: Math4Coach, props: { lessonId } }
  }
}

const comprehensiveLessonById: Record<string, string> = {
  'seq-comp-1': 'seq-arithmetic',
  'seq-comp-2': 'seq-geometric',
  'der-comp-1': 'derivative-apply',
  'der-comp-2': 'derivative-apply',
  'ct-comp-1': 'binomial-theorem',
  'ct-comp-2': 'permutation-combination',
  'rv-comp-1': 'binomial-hypergeometric',
  'rv-comp-2': 'numeric-characteristics',
  'st-comp-1': 'regression',
  'st-comp-2': 'independence-test'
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
    anims: lessonAnims[l.id] ?? []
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
for (const e of exercisesComprehensive) {
  const key = comprehensiveLessonById[e.id] ?? 'seq-arithmetic'
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta([e], 3, lessonTags[key] ?? [])]
}

export const math4: Subject = {
  id: 'math-4',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#a855f7',
  description: '选择性必修第二、三册：数列、一元函数的导数及其应用、计数原理、随机变量及其分布、成对数据的统计分析',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
