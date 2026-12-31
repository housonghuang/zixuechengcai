import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesExtra } from './exercisesExtra'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesCoach } from './exercisesCoach'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const SenseLab = defineAsyncComponent(() => import('./anim/SenseLab.vue'))
const NerveLab = defineAsyncComponent(() => import('./anim/NerveLab.vue'))
const MovementLab = defineAsyncComponent(() => import('./anim/MovementLab.vue'))
const HormoneLab = defineAsyncComponent(() => import('./anim/HormoneLab.vue'))
const InfectiousLab = defineAsyncComponent(() => import('./anim/InfectiousLab.vue'))
const ImmunityLab = defineAsyncComponent(() => import('./anim/ImmunityLab.vue'))
const FirstAidLab = defineAsyncComponent(() => import('./anim/FirstAidLab.vue'))
const LifestyleLab = defineAsyncComponent(() => import('./anim/LifestyleLab.vue'))
const InteractionLab = defineAsyncComponent(() => import('./anim/InteractionLab.vue'))
const EcosystemLab = defineAsyncComponent(() => import('./anim/EcosystemLab.vue'))
const BiosphereLab = defineAsyncComponent(() => import('./anim/BiosphereLab.vue'))
const HumanImpactLab = defineAsyncComponent(() => import('./anim/HumanImpactLab.vue'))
const EcoSecurityLab = defineAsyncComponent(() => import('./anim/EcoSecurityLab.vue'))
const JuniorBio3Coach = defineAsyncComponent(() => import('./anim/JuniorBio3Coach.vue'))

const COACH_LESSONS = [
  'jb3-sense',
  'jb3-nerve',
  'jb3-movement',
  'jb3-hormone',
  'jb3-infectious',
  'jb3-immunity',
  'jb3-firstaid',
  'jb3-lifestyle',
  'jb3-interaction',
  'jb3-ecosystem',
  'jb3-biosphere',
  'jb3-human-impact',
  'jb3-eco-security'
] as const

const GRADE = 'g8s1'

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
    anims: [...(l.anims ?? []), `${l.id}-coach`]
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

export const juniorBiology3: Subject = {
  id: 'junior-biology-3',
  name: '生物',
  short: '生',
  icon: '🌱',
  color: '#10b981',
  description: '人教版（2024）八年级上册：人体生命活动的调节、健康地生活、生态系统、生态安全',
  chapters: chaptersWithExtras,
  anims: {
    'jb3-sense-lab': { component: SenseLab },
    'jb3-nerve-lab': { component: NerveLab },
    'jb3-movement-lab': { component: MovementLab },
    'jb3-hormone-lab': { component: HormoneLab },
    'jb3-infectious-lab': { component: InfectiousLab },
    'jb3-immunity-lab': { component: ImmunityLab },
    'jb3-firstaid-lab': { component: FirstAidLab },
    'jb3-lifestyle-lab': { component: LifestyleLab },
    'jb3-interaction-lab': { component: InteractionLab },
    'jb3-ecosystem-lab': { component: EcosystemLab },
    'jb3-biosphere-lab': { component: BiosphereLab },
    'jb3-human-impact-lab': { component: HumanImpactLab },
    'jb3-eco-security-lab': { component: EcoSecurityLab },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorBio3Coach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
