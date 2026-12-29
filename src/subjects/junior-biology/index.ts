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

const ObserveLab = defineAsyncComponent(() => import('./anim/ObserveLab.vue'))
const FeaturesLab = defineAsyncComponent(() => import('./anim/FeaturesLab.vue'))
const MicroscopeLab = defineAsyncComponent(() => import('./anim/MicroscopeLab.vue'))
const PlantCellLab = defineAsyncComponent(() => import('./anim/PlantCellLab.vue'))
const AnimalCellLab = defineAsyncComponent(() => import('./anim/AnimalCellLab.vue'))
const CellLifeLab = defineAsyncComponent(() => import('./anim/CellLifeLab.vue'))
const DivisionLab = defineAsyncComponent(() => import('./anim/DivisionLab.vue'))
const AnimalLevelsLab = defineAsyncComponent(() => import('./anim/AnimalLevelsLab.vue'))
const PlantLevelsLab = defineAsyncComponent(() => import('./anim/PlantLevelsLab.vue'))
const UnicellularLab = defineAsyncComponent(() => import('./anim/UnicellularLab.vue'))
const AlgaeLab = defineAsyncComponent(() => import('./anim/AlgaeLab.vue'))
const SeedPlantsLab = defineAsyncComponent(() => import('./anim/SeedPlantsLab.vue'))
const InvertebratesLab = defineAsyncComponent(() => import('./anim/InvertebratesLab.vue'))
const VertebratesLab = defineAsyncComponent(() => import('./anim/VertebratesLab.vue'))
const MicrobeDistributionLab = defineAsyncComponent(() => import('./anim/MicrobeDistributionLab.vue'))
const BacteriaLab = defineAsyncComponent(() => import('./anim/BacteriaLab.vue'))
const FungiLab = defineAsyncComponent(() => import('./anim/FungiLab.vue'))
const VirusesLab = defineAsyncComponent(() => import('./anim/VirusesLab.vue'))
const ClassifyLab = defineAsyncComponent(() => import('./anim/ClassifyLab.vue'))
const TaxonomyLab = defineAsyncComponent(() => import('./anim/TaxonomyLab.vue'))
const JuniorBioCoach = defineAsyncComponent(() => import('./anim/JuniorBioCoach.vue'))

const COACH_LESSONS = [
  'jb-observe',
  'jb-features',
  'jb-microscope',
  'jb-plant-cell',
  'jb-animal-cell',
  'jb-cell-life',
  'jb-division',
  'jb-animal-levels',
  'jb-plant-levels',
  'jb-unicellular',
  'jb-algae',
  'jb-seed-plants',
  'jb-invertebrates',
  'jb-vertebrates',
  'jb-microbe-distribution',
  'jb-bacteria',
  'jb-fungi',
  'jb-viruses',
  'jb-classify',
  'jb-taxonomy'
] as const

const GRADE = 'g7s1'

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

export const juniorBiology: Subject = {
  id: 'junior-biology',
  name: '生物',
  short: '生',
  icon: '🌱',
  color: '#10b981',
  description: '人教版（2024）七年级上册：认识生物、认识细胞、从细胞到生物体、藻类与植物的类群、动物的类群、微生物、生物分类的方法',
  chapters: chaptersWithExtras,
  anims: {
    'jb-observe-lab': { component: ObserveLab },
    'jb-features-lab': { component: FeaturesLab },
    'jb-microscope-lab': { component: MicroscopeLab },
    'jb-plant-cell-lab': { component: PlantCellLab },
    'jb-animal-cell-lab': { component: AnimalCellLab },
    'jb-cell-life-lab': { component: CellLifeLab },
    'jb-division-lab': { component: DivisionLab },
    'jb-animal-levels-lab': { component: AnimalLevelsLab },
    'jb-plant-levels-lab': { component: PlantLevelsLab },
    'jb-unicellular-lab': { component: UnicellularLab },
    'jb-algae-lab': { component: AlgaeLab },
    'jb-seed-plants-lab': { component: SeedPlantsLab },
    'jb-invertebrates-lab': { component: InvertebratesLab },
    'jb-vertebrates-lab': { component: VertebratesLab },
    'jb-microbe-distribution-lab': { component: MicrobeDistributionLab },
    'jb-bacteria-lab': { component: BacteriaLab },
    'jb-fungi-lab': { component: FungiLab },
    'jb-viruses-lab': { component: VirusesLab },
    'jb-classify-lab': { component: ClassifyLab },
    'jb-taxonomy-lab': { component: TaxonomyLab },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorBioCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
