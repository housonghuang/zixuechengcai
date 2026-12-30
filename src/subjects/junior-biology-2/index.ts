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

const GerminationLab = defineAsyncComponent(() => import('./anim/GerminationLab.vue'))
const GrowthLab = defineAsyncComponent(() => import('./anim/GrowthLab.vue'))
const FloweringLab = defineAsyncComponent(() => import('./anim/FloweringLab.vue'))
const WaterLab = defineAsyncComponent(() => import('./anim/WaterLab.vue'))
const PhotosynthesisLab = defineAsyncComponent(() => import('./anim/PhotosynthesisLab.vue'))
const RespirationLab = defineAsyncComponent(() => import('./anim/RespirationLab.vue'))
const PlantRoleLab = defineAsyncComponent(() => import('./anim/PlantRoleLab.vue'))
const ReproductionLab = defineAsyncComponent(() => import('./anim/ReproductionLab.vue'))
const PubertyLab = defineAsyncComponent(() => import('./anim/PubertyLab.vue'))
const NutrientsLab = defineAsyncComponent(() => import('./anim/NutrientsLab.vue'))
const DigestionLab = defineAsyncComponent(() => import('./anim/DigestionLab.vue'))
const DietLab = defineAsyncComponent(() => import('./anim/DietLab.vue'))
const AirwayLab = defineAsyncComponent(() => import('./anim/AirwayLab.vue'))
const LungExchangeLab = defineAsyncComponent(() => import('./anim/LungExchangeLab.vue'))
const BloodLab = defineAsyncComponent(() => import('./anim/BloodLab.vue'))
const VesselsLab = defineAsyncComponent(() => import('./anim/VesselsLab.vue'))
const HeartLab = defineAsyncComponent(() => import('./anim/HeartLab.vue'))
const ExcretionLab = defineAsyncComponent(() => import('./anim/ExcretionLab.vue'))
const JuniorBio2Coach = defineAsyncComponent(() => import('./anim/JuniorBio2Coach.vue'))

const COACH_LESSONS = [
  'jb2-germination',
  'jb2-growth',
  'jb2-flowering',
  'jb2-water',
  'jb2-photosynthesis',
  'jb2-respiration',
  'jb2-plant-role',
  'jb2-reproduction',
  'jb2-puberty',
  'jb2-nutrients',
  'jb2-digestion',
  'jb2-diet',
  'jb2-airway',
  'jb2-lung-exchange',
  'jb2-blood',
  'jb2-vessels',
  'jb2-heart',
  'jb2-excretion'
] as const

const GRADE = 'g7s2'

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

export const juniorBiology2: Subject = {
  id: 'junior-biology-2',
  name: '生物',
  short: '生',
  icon: '🌱',
  color: '#10b981',
  description: '人教版（2024）七年级下册：被子植物的一生、植物体内的物质与能量变化、人的生殖和发育、人体的营养、人体的呼吸、人体内物质的运输、人体内废物的排出',
  chapters: chaptersWithExtras,
  anims: {
    'jb2-germination-lab': { component: GerminationLab },
    'jb2-growth-lab': { component: GrowthLab },
    'jb2-flowering-lab': { component: FloweringLab },
    'jb2-water-lab': { component: WaterLab },
    'jb2-photosynthesis-lab': { component: PhotosynthesisLab },
    'jb2-respiration-lab': { component: RespirationLab },
    'jb2-plant-role-lab': { component: PlantRoleLab },
    'jb2-reproduction-lab': { component: ReproductionLab },
    'jb2-puberty-lab': { component: PubertyLab },
    'jb2-nutrients-lab': { component: NutrientsLab },
    'jb2-digestion-lab': { component: DigestionLab },
    'jb2-diet-lab': { component: DietLab },
    'jb2-airway-lab': { component: AirwayLab },
    'jb2-lung-exchange-lab': { component: LungExchangeLab },
    'jb2-blood-lab': { component: BloodLab },
    'jb2-vessels-lab': { component: VesselsLab },
    'jb2-heart-lab': { component: HeartLab },
    'jb2-excretion-lab': { component: ExcretionLab },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorBio2Coach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
