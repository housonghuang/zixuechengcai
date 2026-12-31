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

const Math3Coach = defineAsyncComponent(() => import('./anim/Math3Coach.vue'))

const GRADE = 'g2s1'

const lessonAnims: Record<string, string[]> = {
  'space-vector-ops': ['space-vector-ops-coach'],
  'space-vector-basis': ['space-vector-basis-coach'],
  'space-vector-coord': ['space-vector-coord-coach'],
  'space-vector-apply': ['space-vector-apply-coach'],
  'line-slope': ['line-slope-coach'],
  'line-equation': ['line-equation-coach'],
  'line-distance': ['line-distance-coach'],
  'circle-equation': ['circle-equation-coach'],
  'circle-position': ['circle-position-coach'],
  ellipse: ['ellipse-coach'],
  hyperbola: ['hyperbola-coach'],
  parabola: ['parabola-coach'],
  'conic-line': ['conic-line-coach']
}

const anims: Record<string, AnimDef> = {}
for (const [lessonId, keys] of Object.entries(lessonAnims)) {
  for (const key of keys) {
    anims[key] = { component: Math3Coach, props: { lessonId } }
  }
}

const comprehensiveLessonById: Record<string, string> = {
  'sv-comp-1': 'space-vector-apply',
  'sv-comp-2': 'space-vector-apply',
  'ls-comp-1': 'circle-position',
  'ls-comp-2': 'circle-position',
  'cl-comp-1': 'conic-line',
  'cl-comp-2': 'conic-line'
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
  const key = comprehensiveLessonById[e.id] ?? 'space-vector-apply'
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta([e], 3, lessonTags[key] ?? [])]
}

export const math3: Subject = {
  id: 'math-3',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#a855f7',
  description: '选择性必修第一册：空间向量与立体几何、直线和圆的方程、圆锥曲线的方程',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
