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

const MetalLab = defineAsyncComponent(() => import('./anim/MetalLab.vue'))
const MetalPropsLab = defineAsyncComponent(() => import('./anim/MetalPropsLab.vue'))
const MetalResLab = defineAsyncComponent(() => import('./anim/MetalResLab.vue'))
const SolutionLab = defineAsyncComponent(() => import('./anim/SolutionLab.vue'))
const SolubilityLab = defineAsyncComponent(() => import('./anim/SolubilityLab.vue'))
const ConcentrationLab = defineAsyncComponent(() => import('./anim/ConcentrationLab.vue'))
const PhLab = defineAsyncComponent(() => import('./anim/PhLab.vue'))
const AcidBaseLab = defineAsyncComponent(() => import('./anim/AcidBaseLab.vue'))
const SaltLab = defineAsyncComponent(() => import('./anim/SaltLab.vue'))
const HealthLab = defineAsyncComponent(() => import('./anim/HealthLab.vue'))
const SustainLab = defineAsyncComponent(() => import('./anim/SustainLab.vue'))

const JuniorChem2Coach = defineAsyncComponent(() => import('./anim/JuniorChem2Coach.vue'))
const AcidBaseCoach = defineAsyncComponent(() => import('./anim/AcidBaseCoach.vue'))
const SaltNetworkCoach = defineAsyncComponent(() => import('./anim/SaltNetworkCoach.vue'))

/** 每个小节的专属交互动画实验台 */
const LAB_COMPONENTS: Record<string, unknown> = {
  'jc9d-metal': MetalLab,
  'jc9d-metal-props': MetalPropsLab,
  'jc9d-metal-res': MetalResLab,
  'jc9d-solution': SolutionLab,
  'jc9d-solubility': SolubilityLab,
  'jc9d-concentration': ConcentrationLab,
  'jc9d-ph': PhLab,
  'jc9d-acid-base': AcidBaseLab,
  'jc9d-salt': SaltLab,
  'jc9d-health': HealthLab,
  'jc9d-sustain': SustainLab
}

/** 两个对标「铁的化合物与酸碱盐」深度的 7 页旗舰精讲 */
const FLAGSHIP_COACHES: Record<string, unknown> = {
  'jc9d-acid-base': AcidBaseCoach,
  'jc9d-salt': SaltNetworkCoach
}

const COACH_LESSONS = [
  'jc9d-metal',
  'jc9d-metal-props',
  'jc9d-metal-res',
  'jc9d-solution',
  'jc9d-solubility',
  'jc9d-concentration',
  'jc9d-ph',
  'jc9d-health',
  'jc9d-sustain'
] as const

const GRADE = 'g9s2'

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
    { component: JuniorChem2Coach, props: { lessonId, title: '例题精讲' } }
  ])
])

export const juniorChemistry2: Subject = {
  id: 'junior-chemistry-2',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#f97316',
  description:
    '人教版（2024）九年级下册：金属和金属材料、溶液、常见的酸、碱、盐、化学与社会',
  chapters: chaptersWithExtras,
  anims: {
    ...labAnims,
    ...coachAnims
  },
  exercises: allExercises
}
