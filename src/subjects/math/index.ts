import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesMore2 } from './exercisesMore2'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesComprehensive2 } from './exercisesComprehensive2'
import { unitExercises } from './unitExercises'
import { exercisesTrigGraph } from './exercisesTrigGraph'
import { exercisesTrigBasics } from './exercisesTrigBasics'
import { exercisesTrigIdentity } from './exercisesTrigIdentity'
import { exercisesTrigTransform } from './exercisesTrigTransform'
import { exercisesTrigComprehensive } from './exercisesTrigComprehensive'
import { exercisesCore } from './exercisesCore'
import { coreComprehensive } from './exercisesCoreComprehensive'
import { lessonTags, chapterTags } from './tags'

const ParabolaPlot = defineAsyncComponent(() => import('./anim/ParabolaPlot.vue'))
const FunctionExplorer = defineAsyncComponent(() => import('./anim/FunctionExplorer.vue'))
const SetVenn = defineAsyncComponent(() => import('./anim/SetVenn.vue'))
const UnitCircle = defineAsyncComponent(() => import('./anim/UnitCircle.vue'))
const InequalityLine = defineAsyncComponent(() => import('./anim/InequalityLine.vue'))
const ExpLogCompare = defineAsyncComponent(() => import('./anim/ExpLogCompare.vue'))
const ParityDemo = defineAsyncComponent(() => import('./anim/ParityDemo.vue'))
const QuadraticRoots = defineAsyncComponent(() => import('./anim/QuadraticRoots.vue'))
const MonotonicityDemo = defineAsyncComponent(() => import('./anim/MonotonicityDemo.vue'))
const ArcLength = defineAsyncComponent(() => import('./anim/ArcLength.vue'))
const CompositeFunction = defineAsyncComponent(() => import('./anim/CompositeFunction.vue'))
const IntervalContainment = defineAsyncComponent(() => import('./anim/IntervalContainment.vue'))
const FunctionDomain = defineAsyncComponent(() => import('./anim/FunctionDomain.vue'))
const ExponentLaws = defineAsyncComponent(() => import('./anim/ExponentLaws.vue'))
const LogLaws = defineAsyncComponent(() => import('./anim/LogLaws.vue'))
const TrigSigns = defineAsyncComponent(() => import('./anim/TrigSigns.vue'))
const FunctionZero = defineAsyncComponent(() => import('./anim/FunctionZero.vue'))
const SymmetryTranslation = defineAsyncComponent(() => import('./anim/SymmetryTranslation.vue'))
const InductionFormula = defineAsyncComponent(() => import('./anim/InductionFormula.vue'))
const TrigGraphCoach = defineAsyncComponent(() => import('./anim/TrigGraphCoach.vue'))
const AngleRadianCoach = defineAsyncComponent(() => import('./anim/AngleRadianCoach.vue'))
const TrigConceptCoach = defineAsyncComponent(() => import('./anim/TrigConceptCoach.vue'))
const InductionCoach = defineAsyncComponent(() => import('./anim/InductionCoach.vue'))
const TrigIdentityCoach = defineAsyncComponent(() => import('./anim/TrigIdentityCoach.vue'))
const TrigTransformCoach = defineAsyncComponent(() => import('./anim/TrigTransformCoach.vue'))
const TrigComprehensiveCoach = defineAsyncComponent(() => import('./anim/TrigComprehensiveCoach.vue'))
const CosDiffDerivation = defineAsyncComponent(() => import('./anim/CosDiffDerivation.vue'))
const CoreCoach = defineAsyncComponent(() => import('./anim/CoreCoach.vue'))

const GRADE = 'g1s1'

const coreLessonIds = [
  'sets',
  'set-relations',
  'set-operations',
  'logic',
  'set-parameter',
  'inequality',
  'basic-inequality',
  'inequality-application',
  'quadratic-inequality',
  'quadratic-function',
  'function-concept',
  'function-representation',
  'monotonicity',
  'parity',
  'power-function',
  'function-comprehensive',
  'function-symmetry',
  'exponential',
  'logarithm',
  'exp-log-compare',
  'function-application',
  'zero-parameter'
]
const coreCoachAnims: Record<string, { component: typeof CoreCoach; props: { lessonId: string } }> =
  Object.fromEntries(
    coreLessonIds.map((id) => [`core-coach-${id}`, { component: CoreCoach, props: { lessonId: id } }])
  )

const lessonAnims: Record<string, string[]> = {
  sets: ['set-venn'],
  'set-relations': ['set-venn'],
  'set-operations': ['set-venn'],
  inequality: ['function-explorer'],
  'basic-inequality': ['function-explorer-hook'],
  'inequality-application': ['inequality-line', 'function-explorer-hook'],
  'quadratic-inequality': ['parabola', 'inequality-line', 'quadratic-roots'],
  'quadratic-function': ['parabola', 'quadratic-roots'],
  'function-concept': ['function-explorer', 'function-domain'],
  'function-representation': ['function-explorer'],
  monotonicity: ['monotonicity'],
  parity: ['parity'],
  'power-function': ['function-explorer-power'],
  exponential: ['function-explorer-exp', 'exp-log-compare', 'exponent-laws'],
  logarithm: ['function-explorer-log', 'exp-log-compare', 'log-laws'],
  'function-application': ['function-explorer', 'function-zero'],
  'angle-radian': ['unit-circle', 'arc-length', 'angle-radian-coach'],
  'trig-concept': ['unit-circle', 'trig-signs', 'trig-concept-coach'],
  induction: ['unit-circle', 'induction-formula', 'induction-coach'],
  'trig-graph': ['unit-circle', 'function-explorer-sine', 'trig-graph-coach'],
  'trig-identity': ['cos-diff-derivation', 'trig-identity-coach'],
  'trig-transform': ['function-explorer-asin', 'trig-transform-coach'],
  'trig-comprehensive': ['function-explorer-asin', 'unit-circle', 'trig-comprehensive-coach'],
  'set-parameter': ['set-venn', 'interval-containment'],
  'function-comprehensive': ['function-explorer', 'parity', 'monotonicity', 'composite-function'],
  'exp-log-compare': ['exp-log-compare', 'composite-function'],
  'zero-parameter': ['function-zero', 'quadratic-roots', 'function-explorer'],
  'function-symmetry': ['symmetry-translation', 'parity', 'function-explorer']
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
  exercises: unitExercises[c.id]?.map((e) =>
    withMeta([e], 2, chapterTags[c.id] ?? [])[0]
  ),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [...(lessonAnims[l.id] ?? []), ...(coreLessonIds.includes(l.id) ? [`core-coach-${l.id}`] : [])]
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
for (const [key, list] of Object.entries(exercisesMore2)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesTrigGraph)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesTrigBasics)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesTrigIdentity)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesTrigTransform)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesTrigComprehensive)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const key of Object.keys(lessonTags)) {
  const list = coreComprehensive[key]
  if (!list) continue
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, lessonTags[key] ?? [])
  ]
}

const comp2LessonById: Record<string, string> = {
  'set-parameter-c1': 'set-parameter',
  'set-relations-c1': 'set-relations',
  'set-operations-c1': 'set-operations',
  'logic-c2': 'logic',
  'quadratic-function-c1': 'quadratic-function',
  'inequality-c1': 'basic-inequality',
  'basic-inequality-c2': 'basic-inequality',
  'quadratic-inequality-c2': 'quadratic-inequality',
  'function-concept-c2': 'function-concept',
  'monotonicity-c2': 'monotonicity',
  'parity-c1': 'parity',
  'function-comprehensive-c2': 'function-comprehensive',
  'exponential-c2': 'exponential',
  'logarithm-c2': 'logarithm',
  'function-application-c2': 'function-application',
  'exp-log-compare-c1': 'exp-log-compare',
  'trig-concept-c2': 'trig-concept',
  'induction-c1': 'induction',
  'trig-graph-c2': 'trig-graph',
  'trig-transform-c2': 'trig-transform',
  'zero-parameter-c1': 'zero-parameter',
  'function-symmetry-c1': 'function-symmetry'
}
for (const e of Object.values(exercisesComprehensive2).flat()) {
  const key = comp2LessonById[e.id] ?? 'sets'
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta([e], 3, lessonTags[key] ?? [])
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
    'function-explorer-power': { component: FunctionExplorer, props: { initialMode: 'power' } },
    'function-explorer-exp': {
      component: FunctionExplorer,
      props: { initialMode: 'exponential' }
    },
    'function-explorer-log': { component: FunctionExplorer, props: { initialMode: 'log' } },
    'function-explorer-hook': { component: FunctionExplorer, props: { initialMode: 'hook' } },
    'function-explorer-sine': { component: FunctionExplorer, props: { initialMode: 'sine' } },
    'function-explorer-asin': { component: FunctionExplorer, props: { initialMode: 'asin' } },
    'set-venn': { component: SetVenn },
    'unit-circle': { component: UnitCircle },
    'trig-graph-coach': { component: TrigGraphCoach },
    'angle-radian-coach': { component: AngleRadianCoach },
    'trig-concept-coach': { component: TrigConceptCoach },
    'induction-coach': { component: InductionCoach },
    'trig-identity-coach': { component: TrigIdentityCoach },
    'trig-transform-coach': { component: TrigTransformCoach },
    'trig-comprehensive-coach': { component: TrigComprehensiveCoach },
    'cos-diff-derivation': { component: CosDiffDerivation },
    'inequality-line': { component: InequalityLine },
    'exp-log-compare': { component: ExpLogCompare },
    parity: { component: ParityDemo },
    'quadratic-roots': { component: QuadraticRoots },
    monotonicity: { component: MonotonicityDemo },
    'arc-length': { component: ArcLength },
    'composite-function': { component: CompositeFunction },
    'interval-containment': { component: IntervalContainment },
    'function-domain': { component: FunctionDomain },
    'exponent-laws': { component: ExponentLaws },
    'log-laws': { component: LogLaws },
    'trig-signs': { component: TrigSigns },
    'function-zero': { component: FunctionZero },
    'symmetry-translation': { component: SymmetryTranslation },
    'induction-formula': { component: InductionFormula },
    ...coreCoachAnims
  },
  exercises: allExercises
}
