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

const VectorOps = defineAsyncComponent(() => import('./anim/VectorOps.vue'))
const VectorCoach = defineAsyncComponent(() => import('./anim/VectorCoach.vue'))
const TriangleLaws = defineAsyncComponent(() => import('./anim/TriangleLaws.vue'))
const TriangleCoach = defineAsyncComponent(() => import('./anim/TriangleCoach.vue'))
const ComplexPlane = defineAsyncComponent(() => import('./anim/ComplexPlane.vue'))
const ComplexCoach = defineAsyncComponent(() => import('./anim/ComplexCoach.vue'))
const SolidFigures = defineAsyncComponent(() => import('./anim/SolidFigures.vue'))
const SolidCoach = defineAsyncComponent(() => import('./anim/SolidCoach.vue'))
const StatsLab = defineAsyncComponent(() => import('./anim/StatsLab.vue'))
const StatsProbCoach = defineAsyncComponent(() => import('./anim/StatsProbCoach.vue'))
const ProbabilitySim = defineAsyncComponent(() => import('./anim/ProbabilitySim.vue'))

const GRADE = 'g1s2'

const lessonAnims: Record<string, string[]> = {
  'vector-concept': ['vector-ops', 'vector-coach'],
  'vector-linear': ['vector-linear-demo', 'vector-coach'],
  'vector-dot': ['vector-dot-demo', 'vector-coach'],
  'vector-basis': ['vector-coords-demo', 'vector-coach'],
  'vector-coordinate': ['vector-coords-demo', 'vector-coach'],
  'triangle-laws': ['triangle-laws', 'triangle-coach'],
  'triangle-application': ['triangle-laws', 'triangle-coach'],

  'complex-concept': ['complex-plane', 'complex-coach'],
  'complex-ops': ['complex-plane', 'complex-coach'],
  'complex-trig': ['complex-plane', 'complex-coach'],

  'solid-shape': ['solid-figures', 'solid-coach'],
  'solid-intuitive': ['solid-figures', 'solid-coach'],
  'solid-metric': ['solid-figures', 'solid-coach'],
  'space-relation': ['solid-figures', 'solid-coach'],
  'space-parallel': ['solid-figures', 'solid-coach'],
  'space-perpendicular': ['solid-figures', 'solid-coach'],

  sampling: ['stats-sampling', 'stats-prob-coach'],
  'sample-distribution': ['stats-histogram', 'stats-prob-coach'],
  'sample-summary': ['stats-summary', 'stats-prob-coach'],
  'stats-case': ['stats-histogram', 'stats-prob-coach'],

  'random-event': ['prob-event', 'stats-prob-coach'],
  'classical-prob': ['prob-classical', 'stats-prob-coach'],
  independence: ['prob-independent', 'stats-prob-coach'],
  'frequency-prob': ['prob-frequency', 'stats-prob-coach']
}

const comprehensiveLessonById: Record<string, string> = {
  'vec-comp-1': 'vector-dot',
  'vec-comp-2': 'vector-coordinate',
  'tri-comp-1': 'triangle-laws',
  'tri-comp-2': 'triangle-laws',
  'cplx-comp-1': 'complex-concept',
  'cplx-comp-2': 'complex-ops',
  'cplx-comp-3': 'complex-trig',
  'solid-comp-1': 'solid-metric',
  'solid-comp-2': 'solid-metric',
  'solid-comp-3': 'space-perpendicular',
  'stats-comp-1': 'sampling',
  'stats-comp-2': 'sample-distribution',
  'stats-comp-3': 'sample-summary',
  'prob-comp-1': 'classical-prob',
  'prob-comp-2': 'independence',
  'prob-comp-3': 'classical-prob'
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
  const key = comprehensiveLessonById[e.id] ?? 'vector-concept'
  allExercises[key] = [...(allExercises[key] ?? []), ...withMeta([e], 3, lessonTags[key] ?? [])]
}

export const math2: Subject = {
  id: 'math-2',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#a855f7',
  description: '必修第二册：平面向量与解三角形、复数、立体几何、统计、概率',
  chapters: chaptersWithExtras,
  anims: {
    'vector-ops': { component: VectorOps },
    'vector-linear-demo': { component: VectorOps, props: { initialMode: 'add' } },
    'vector-dot-demo': { component: VectorOps, props: { initialMode: 'dot' } },
    'vector-coords-demo': { component: VectorOps, props: { initialMode: 'coords' } },
    'vector-coach': { component: VectorCoach },
    'triangle-laws': { component: TriangleLaws },
    'triangle-coach': { component: TriangleCoach },
    'complex-plane': { component: ComplexPlane },
    'complex-coach': { component: ComplexCoach },
    'solid-figures': { component: SolidFigures },
    'solid-coach': { component: SolidCoach },
    'stats-sampling': { component: StatsLab, props: { initialMode: 'sampling' } },
    'stats-histogram': { component: StatsLab, props: { initialMode: 'histogram' } },
    'stats-summary': { component: StatsLab, props: { initialMode: 'summary' } },
    'stats-prob-coach': { component: StatsProbCoach },
    'prob-event': { component: ProbabilitySim, props: { initialMode: 'event' } },
    'prob-classical': { component: ProbabilitySim, props: { initialMode: 'classical' } },
    'prob-independent': { component: ProbabilitySim, props: { initialMode: 'independent' } },
    'prob-frequency': { component: ProbabilitySim, props: { initialMode: 'frequency' } }
  },
  exercises: allExercises
}
