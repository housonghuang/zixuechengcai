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
  'vector-concept': ['vector-ops', 'vector-coach-concept'],
  'vector-linear': ['vector-linear-demo', 'vector-coach-linear'],
  'vector-dot': ['vector-dot-demo', 'vector-coach-dot'],
  'vector-basis': ['vector-coords-demo', 'vector-coach-basis'],
  'vector-coordinate': ['vector-coords-demo', 'vector-coach-coords'],
  'triangle-laws': ['triangle-laws', 'triangle-coach-laws'],
  'triangle-application': ['triangle-laws-app', 'triangle-coach-app'],

  'complex-concept': ['complex-plane-concept', 'complex-coach-concept'],
  'complex-ops': ['complex-plane-ops', 'complex-coach-ops'],
  'complex-trig': ['complex-plane-trig', 'complex-coach-trig'],

  'solid-shape': ['solid-figures-shape', 'solid-coach-shape'],
  'solid-intuitive': ['solid-figures-intuitive', 'solid-coach-intuitive'],
  'solid-metric': ['solid-figures-metric', 'solid-coach-metric'],
  'space-relation': ['solid-figures-relation', 'solid-coach-relation'],
  'space-parallel': ['solid-figures-parallel', 'solid-coach-parallel'],
  'space-perpendicular': ['solid-figures-perp', 'solid-coach-perp'],

  sampling: ['stats-sampling', 'stats-coach-sampling'],
  'sample-distribution': ['stats-histogram', 'stats-coach-hist'],
  'sample-summary': ['stats-summary', 'stats-coach-summary'],
  'stats-case': ['stats-histogram', 'stats-coach-case'],

  'random-event': ['prob-event', 'stats-coach-event'],
  'classical-prob': ['prob-classical', 'stats-coach-classical'],
  independence: ['prob-independent', 'stats-coach-independence'],
  'frequency-prob': ['prob-frequency', 'stats-coach-frequency']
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
    'vector-ops': { component: VectorOps, props: { initialMode: 'concept' } },
    'vector-linear-demo': { component: VectorOps, props: { initialMode: 'add' } },
    'vector-dot-demo': { component: VectorOps, props: { initialMode: 'dot' } },
    'vector-coords-demo': { component: VectorOps, props: { initialMode: 'coords' } },
    'vector-coach-concept': {
      component: VectorCoach,
      props: { initialTab: 'concept', only: ['concept', 'judge'] }
    },
    'vector-coach-linear': {
      component: VectorCoach,
      props: { initialTab: 'linear', only: ['concept', 'linear', 'linear-simplify'] }
    },
    'vector-coach-dot': {
      component: VectorCoach,
      props: { initialTab: 'dot', only: ['dot', 'triangle', 'dot-param'] }
    },
    'vector-coach-basis': {
      component: VectorCoach,
      props: { initialTab: 'basis', only: ['basis', 'basis-coef'] }
    },
    'vector-coach-coords': {
      component: VectorCoach,
      props: { initialTab: 'coords', only: ['coords', 'coords-mod'] }
    },
    'triangle-laws': { component: TriangleLaws, props: { initialTab: 'cosine' } },
    'triangle-laws-app': { component: TriangleLaws, props: { initialTab: 'app' } },
    'triangle-coach-laws': {
      component: TriangleCoach,
      props: { initialTab: 'cosine', only: ['cosine', 'sine', 'shape', 'area'] }
    },
    'triangle-coach-app': {
      component: TriangleCoach,
      props: { initialTab: 'app', only: ['app', 'app-distance', 'app-route'] }
    },
    'complex-plane-concept': { component: ComplexPlane, props: { initialTab: 'concept' } },
    'complex-plane-ops': { component: ComplexPlane, props: { initialTab: 'ops' } },
    'complex-plane-trig': { component: ComplexPlane, props: { initialTab: 'trig' } },
    'complex-coach-concept': {
      component: ComplexCoach,
      props: { initialTab: 'concept', only: ['concept', 'geo', 'concept-equal'] }
    },
    'complex-coach-ops': {
      component: ComplexCoach,
      props: { initialTab: 'ops', only: ['ops', 'period', 'ops-conj'] }
    },
    'complex-coach-trig': {
      component: ComplexCoach,
      props: { initialTab: 'trig', only: ['trig', 'trig-mul'] }
    },
    'solid-figures-shape': { component: SolidFigures, props: { initialTab: 'prism' } },
    'solid-figures-intuitive': { component: SolidFigures, props: { initialTab: 'pyramid' } },
    'solid-figures-metric': { component: SolidFigures, props: { initialTab: 'cylinder' } },
    'solid-figures-relation': { component: SolidFigures, props: { initialTab: 'cone' } },
    'solid-figures-parallel': { component: SolidFigures, props: { initialTab: 'frustum' } },
    'solid-figures-perp': { component: SolidFigures, props: { initialTab: 'sphere' } },
    'solid-coach-shape': {
      component: SolidCoach,
      props: { initialTab: 'shape', only: ['shape', 'shape-net'] }
    },
    'solid-coach-intuitive': {
      component: SolidCoach,
      props: { initialTab: 'intuitive', only: ['intuitive', 'intuitive-reverse'] }
    },
    'solid-coach-metric': {
      component: SolidCoach,
      props: {
        initialTab: 'metric',
        only: ['metric', 'sphere', 'metric-frustum', 'sphere-inner']
      }
    },
    'solid-coach-parallel': {
      component: SolidCoach,
      props: { initialTab: 'parallel', only: ['parallel', 'parallel-plane'] }
    },
    'solid-coach-perp': {
      component: SolidCoach,
      props: { initialTab: 'perp', only: ['perp', 'perp-face'] }
    },
    'solid-coach-relation': {
      component: SolidCoach,
      props: { initialTab: 'relation', only: ['relation', 'relation-coplanar'] }
    },
    'stats-sampling': { component: StatsLab, props: { initialMode: 'sampling' } },
    'stats-histogram': { component: StatsLab, props: { initialMode: 'histogram' } },
    'stats-summary': { component: StatsLab, props: { initialMode: 'summary' } },
    'stats-coach-sampling': {
      component: StatsProbCoach,
      props: { initialTab: 'sampling', only: ['sampling', 'sampling-simple'] }
    },
    'stats-coach-hist': {
      component: StatsProbCoach,
      props: { initialTab: 'hist', only: ['hist', 'hist-freq'] }
    },
    'stats-coach-summary': {
      component: StatsProbCoach,
      props: {
        initialTab: 'summary',
        only: ['summary', 'summary-compare', 'summary-transform']
      }
    },
    'stats-coach-case': {
      component: StatsProbCoach,
      props: { initialTab: 'case', only: ['case', 'case-compare'] }
    },
    'stats-coach-event': {
      component: StatsProbCoach,
      props: { initialTab: 'event', only: ['event', 'event-opposite'] }
    },
    'stats-coach-classical': {
      component: StatsProbCoach,
      props: { initialTab: 'classical', only: ['classical', 'classical-tree'] }
    },
    'stats-coach-independence': {
      component: StatsProbCoach,
      props: { initialTab: 'independent', only: ['independent', 'indep-match'] }
    },
    'stats-coach-frequency': {
      component: StatsProbCoach,
      props: { initialTab: 'frequency', only: ['frequency', 'frequency-game'] }
    },
    'prob-event': { component: ProbabilitySim, props: { initialMode: 'event' } },
    'prob-classical': { component: ProbabilitySim, props: { initialMode: 'classical' } },
    'prob-independent': { component: ProbabilitySim, props: { initialMode: 'independent' } },
    'prob-frequency': { component: ProbabilitySim, props: { initialMode: 'frequency' } }
  },
  exercises: allExercises
}
