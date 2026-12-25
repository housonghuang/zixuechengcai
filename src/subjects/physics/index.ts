import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesMore2 } from './exercisesMore2'
import { exercisesMore3 } from './exercisesMore3'
import { exercisesMore4 } from './exercisesMore4'
import { exercisesMore5 } from './exercisesMore5'
import { exercisesMore6 } from './exercisesMore6'
import { unitExercises } from './unitExercises'
import { exercisesApplications } from './exercisesApplications'
import { exercisesSupplement } from './exercisesSupplement'
import { exercisesComprehensive } from './exercisesComprehensive'
import { lessonTags, chapterTags } from './tags'

const MotionGraph = defineAsyncComponent(() => import('./anim/MotionGraph.vue'))
const FreeFall = defineAsyncComponent(() => import('./anim/FreeFall.vue'))
const ForceComposition = defineAsyncComponent(() => import('./anim/ForceComposition.vue'))
const ElevatorWeight = defineAsyncComponent(() => import('./anim/ElevatorWeight.vue'))
const PaperTape = defineAsyncComponent(() => import('./anim/PaperTape.vue'))
const HookeLaw = defineAsyncComponent(() => import('./anim/HookeLaw.vue'))
const NewtonSecondExperiment = defineAsyncComponent(() => import('./anim/NewtonSecondExperiment.vue'))
const NewtonSecondCoach = defineAsyncComponent(() => import('./anim/NewtonSecondCoach.vue'))
const NewtonSecondApplicationsCoach = defineAsyncComponent(
  () => import('./anim/NewtonSecondApplicationsCoach.vue')
)
const NewtonSecondVariableCoach = defineAsyncComponent(
  () => import('./anim/NewtonSecondVariableCoach.vue')
)
const Friction = defineAsyncComponent(() => import('./anim/Friction.vue'))
const Inertia = defineAsyncComponent(() => import('./anim/Inertia.vue'))
const Equilibrium = defineAsyncComponent(() => import('./anim/Equilibrium.vue'))
const Pursuit = defineAsyncComponent(() => import('./anim/Pursuit.vue'))
const GraphExplorer = defineAsyncComponent(() => import('./anim/GraphExplorer.vue'))
const PursuitGraph = defineAsyncComponent(() => import('./anim/PursuitGraph.vue'))
const NewtonLawsComprehensiveCoach = defineAsyncComponent(
  () => import('./anim/NewtonLawsComprehensiveCoach.vue')
)

const GRADE = 'g1s1'

function withTags(e: Exercise, fallback: string[]): Exercise {
  return { ...e, tags: [...new Set([...(e.tags ?? []), ...(fallback ?? [])])] }
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: mindmaps[c.id],
  exercises: unitExercises[c.id]?.map((e) => withTags(e, chapterTags[c.id] ?? [])),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id]
  }))
}))

const allExercises: Record<string, Exercise[]> = { ...exercises }
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesMore2)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesMore3)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesMore4)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesMore5)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesMore6)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesApplications)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesSupplement)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [...(allExercises[key] ?? []), ...list]
}
for (const [lessonId, list] of Object.entries(allExercises)) {
  allExercises[lessonId] = list.map((e) => withTags(e, lessonTags[lessonId] ?? []))
}

export const physics: Subject = {
  id: 'physics',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '必修第一册：运动的描述、匀变速直线运动、相互作用、牛顿运动定律',
  chapters: chaptersWithExtras,
  anims: {
    'motion-graph': { component: MotionGraph },
    'free-fall': { component: FreeFall },
    'force-composition': { component: ForceComposition },
    'elevator-weight': { component: ElevatorWeight },
    'paper-tape': { component: PaperTape },
    'hooke-law': { component: HookeLaw },
    'newton-second-experiment': { component: NewtonSecondExperiment },
    'newton-second-coach': { component: NewtonSecondCoach },
    'newton-second-variable-coach': { component: NewtonSecondVariableCoach },
    'newton-second-applications-coach': { component: NewtonSecondApplicationsCoach },
    friction: { component: Friction },
    inertia: { component: Inertia },
    equilibrium: { component: Equilibrium },
    pursuit: { component: Pursuit },
    'graph-explorer': { component: GraphExplorer },
    'pursuit-graph': { component: PursuitGraph },
    'newton-laws-comprehensive-coach': { component: NewtonLawsComprehensiveCoach }
  },
  exercises: allExercises
}
