import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesExtra } from './exercisesExtra'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesCoach } from './exercisesCoach'
import { exercisesComprehensive } from './exercisesComprehensive'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const IntroLab = defineAsyncComponent(() => import('./anim/IntroLab.vue'))
const ChangeLab = defineAsyncComponent(() => import('./anim/ChangeLab.vue'))
const ExperimentLab = defineAsyncComponent(() => import('./anim/ExperimentLab.vue'))
const AirLab = defineAsyncComponent(() => import('./anim/AirLab.vue'))
const OxygenLab = defineAsyncComponent(() => import('./anim/OxygenLab.vue'))
const OxygenPrepLab = defineAsyncComponent(() => import('./anim/OxygenPrepLab.vue'))
const MoleculeLab = defineAsyncComponent(() => import('./anim/MoleculeLab.vue'))
const AtomLab = defineAsyncComponent(() => import('./anim/AtomLab.vue'))
const ElementLab = defineAsyncComponent(() => import('./anim/ElementLab.vue'))
const WaterResLab = defineAsyncComponent(() => import('./anim/WaterResLab.vue'))
const WaterCompLab = defineAsyncComponent(() => import('./anim/WaterCompLab.vue'))
const FormulaLab = defineAsyncComponent(() => import('./anim/FormulaLab.vue'))
const MassLab = defineAsyncComponent(() => import('./anim/MassLab.vue'))
const EquationLab = defineAsyncComponent(() => import('./anim/EquationLab.vue'))
const CarbonLab = defineAsyncComponent(() => import('./anim/CarbonLab.vue'))
const CarbonOxideLab = defineAsyncComponent(() => import('./anim/CarbonOxideLab.vue'))
const Co2PrepLab = defineAsyncComponent(() => import('./anim/Co2PrepLab.vue'))
const CombustionLab = defineAsyncComponent(() => import('./anim/CombustionLab.vue'))
const FossilLab = defineAsyncComponent(() => import('./anim/FossilLab.vue'))

const JuniorChemCoach = defineAsyncComponent(() => import('./anim/JuniorChemCoach.vue'))
const FormulaValenceCoach = defineAsyncComponent(() => import('./anim/FormulaValenceCoach.vue'))
const CarbonTriangleCoach = defineAsyncComponent(() => import('./anim/CarbonTriangleCoach.vue'))

/** 每个小节的专属交互动画实验台 */
const LAB_COMPONENTS: Record<string, unknown> = {
  'jc9-intro': IntroLab,
  'jc9-change': ChangeLab,
  'jc9-experiment': ExperimentLab,
  'jc9-air': AirLab,
  'jc9-oxygen': OxygenLab,
  'jc9-oxygen-prep': OxygenPrepLab,
  'jc9-molecule': MoleculeLab,
  'jc9-atom': AtomLab,
  'jc9-element': ElementLab,
  'jc9-water-res': WaterResLab,
  'jc9-water-comp': WaterCompLab,
  'jc9-formula': FormulaLab,
  'jc9-mass': MassLab,
  'jc9-equation': EquationLab,
  'jc9-carbon': CarbonLab,
  'jc9-carbon-oxide': CarbonOxideLab,
  'jc9-co2-prep': Co2PrepLab,
  'jc9-combustion': CombustionLab,
  'jc9-fossil': FossilLab
}

/** 两个对标「铁三角」「铁的化合物与酸碱盐」深度的 7 页旗舰精讲 */
const FLAGSHIP_COACHES: Record<string, unknown> = {
  'jc9-formula': FormulaValenceCoach,
  'jc9-carbon-oxide': CarbonTriangleCoach
}

const COACH_LESSONS = [
  'jc9-intro',
  'jc9-change',
  'jc9-experiment',
  'jc9-air',
  'jc9-oxygen',
  'jc9-oxygen-prep',
  'jc9-molecule',
  'jc9-atom',
  'jc9-element',
  'jc9-water-res',
  'jc9-water-comp',
  'jc9-mass',
  'jc9-equation',
  'jc9-carbon',
  'jc9-co2-prep',
  'jc9-combustion',
  'jc9-fossil'
] as const

const GRADE = 'g9s1'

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
  exercises: unitExercises[c.id]
    ? withMeta(unitExercises[c.id], 2, chapterTags[c.id] ?? [])
    : undefined,
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [`${l.id}-lab`, `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesExtra)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 3, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCoach)) {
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

const labAnims = Object.fromEntries(
  Object.entries(LAB_COMPONENTS).map(([lessonId, component]) => [`${lessonId}-lab`, { component }])
)

const coachAnims = Object.fromEntries([
  ...Object.entries(FLAGSHIP_COACHES).map(([lessonId, component]) => [
    `${lessonId}-coach`,
    { component }
  ]),
  ...COACH_LESSONS.map((lessonId) => [
    `${lessonId}-coach`,
    { component: JuniorChemCoach, props: { lessonId, title: '例题精讲' } }
  ])
])

export const juniorChemistry: Subject = {
  id: 'junior-chemistry',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#f97316',
  description:
    '人教版（2024）九年级上册：走进化学世界、空气和氧气、物质构成的奥秘、自然界的水、化学反应的定量关系、碳和碳的氧化物、能源的合理利用与开发',
  chapters: chaptersWithExtras,
  anims: {
    ...labAnims,
    ...coachAnims
  },
  exercises: allExercises
}
