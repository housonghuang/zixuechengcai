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

const AsexualLab = defineAsyncComponent(() => import('./anim/AsexualLab.vue'))
const SexualLab = defineAsyncComponent(() => import('./anim/SexualLab.vue'))
const GeneTraitLab = defineAsyncComponent(() => import('./anim/GeneTraitLab.vue'))
const GenePassLab = defineAsyncComponent(() => import('./anim/GenePassLab.vue'))
const DominanceLab = defineAsyncComponent(() => import('./anim/DominanceLab.vue'))
const SexDetermLab = defineAsyncComponent(() => import('./anim/SexDetermLab.vue'))
const VariationLab = defineAsyncComponent(() => import('./anim/VariationLab.vue'))
const OriginLab = defineAsyncComponent(() => import('./anim/OriginLab.vue'))
const EvidenceLab = defineAsyncComponent(() => import('./anim/EvidenceLab.vue'))
const NaturalSelectionLab = defineAsyncComponent(() => import('./anim/NaturalSelectionLab.vue'))
const HumanOriginLab = defineAsyncComponent(() => import('./anim/HumanOriginLab.vue'))
const BiodiversityLab = defineAsyncComponent(() => import('./anim/BiodiversityLab.vue'))
const HarmonyLab = defineAsyncComponent(() => import('./anim/HarmonyLab.vue'))
const JuniorBio4Coach = defineAsyncComponent(() => import('./anim/JuniorBio4Coach.vue'))

const COACH_LESSONS = [
  'jb4-asexual',
  'jb4-sexual',
  'jb4-gene-trait',
  'jb4-gene-pass',
  'jb4-dominance',
  'jb4-sex-determ',
  'jb4-variation',
  'jb4-origin',
  'jb4-evidence',
  'jb4-natural-selection',
  'jb4-human-origin',
  'jb4-biodiversity',
  'jb4-harmony'
] as const

const GRADE = 'g8s2'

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

export const juniorBiology4: Subject = {
  id: 'junior-biology-4',
  name: '生物',
  short: '生',
  icon: '🌱',
  color: '#10b981',
  description: '人教版（2024）八年级下册：生物的生殖、生物的遗传与变异、生物的进化、生物多样性及其保护',
  chapters: chaptersWithExtras,
  anims: {
    'jb4-asexual-lab': { component: AsexualLab },
    'jb4-sexual-lab': { component: SexualLab },
    'jb4-gene-trait-lab': { component: GeneTraitLab },
    'jb4-gene-pass-lab': { component: GenePassLab },
    'jb4-dominance-lab': { component: DominanceLab },
    'jb4-sex-determ-lab': { component: SexDetermLab },
    'jb4-variation-lab': { component: VariationLab },
    'jb4-origin-lab': { component: OriginLab },
    'jb4-evidence-lab': { component: EvidenceLab },
    'jb4-natural-selection-lab': { component: NaturalSelectionLab },
    'jb4-human-origin-lab': { component: HumanOriginLab },
    'jb4-biodiversity-lab': { component: BiodiversityLab },
    'jb4-harmony-lab': { component: HarmonyLab },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorBio4Coach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
