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

const MendelLab = defineAsyncComponent(() => import('./anim/MendelLab.vue'))
const MeiosisLab = defineAsyncComponent(() => import('./anim/MeiosisLab.vue'))
const GenesChromosomes = defineAsyncComponent(() => import('./anim/GenesChromosomes.vue'))
const SexLinked = defineAsyncComponent(() => import('./anim/SexLinked.vue'))
const DnaEvidence = defineAsyncComponent(() => import('./anim/DnaEvidence.vue'))
const DnaStructure = defineAsyncComponent(() => import('./anim/DnaStructure.vue'))
const DnaReplication = defineAsyncComponent(() => import('./anim/DnaReplication.vue'))
const GeneFragment = defineAsyncComponent(() => import('./anim/GeneFragment.vue'))
const GeneExpression = defineAsyncComponent(() => import('./anim/GeneExpression.vue'))
const GeneTrait = defineAsyncComponent(() => import('./anim/GeneTrait.vue'))
const GeneMutation = defineAsyncComponent(() => import('./anim/GeneMutation.vue'))
const ChromosomeVariation = defineAsyncComponent(() => import('./anim/ChromosomeVariation.vue'))
const GeneticDisease = defineAsyncComponent(() => import('./anim/GeneticDisease.vue'))
const EvolutionEvidence = defineAsyncComponent(() => import('./anim/EvolutionEvidence.vue'))
const NaturalSelectionLab = defineAsyncComponent(() => import('./anim/NaturalSelectionLab.vue'))
const GeneFrequencyLab = defineAsyncComponent(() => import('./anim/GeneFrequencyLab.vue'))
const Coevolution = defineAsyncComponent(() => import('./anim/Coevolution.vue'))
const BioCoach = defineAsyncComponent(() => import('./anim/BioCoach.vue'))

const COACH_LESSONS = [
  'mendel-one',
  'mendel-two',
  'meiosis',
  'genes-chromosomes',
  'sex-linked',
  'dna-main-material',
  'dna-structure',
  'dna-replication',
  'gene-dna-fragment',
  'gene-expression',
  'gene-trait',
  'gene-mutation',
  'chromosome-variation',
  'human-genetic-disease',
  'common-ancestor',
  'natural-selection',
  'population-speciation',
  'coevolution-biodiversity'
] as const

const GRADE = 'g1s2'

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

export const biology2: Subject = {
  id: 'biology-2',
  name: '生物',
  short: '生',
  icon: '🧬',
  color: '#10b981',
  description: '人教版必修第二册：遗传因子的发现、基因和染色体的关系、基因的本质、基因的表达、基因突变及其他变异、生物的进化',
  chapters: chaptersWithExtras,
  anims: {
    'mendel-one-sim': { component: MendelLab, props: { initialMode: 'one' } },
    'mendel-two-sim': { component: MendelLab, props: { initialMode: 'two' } },
    'meiosis-anim': { component: MeiosisLab },
    'gene-chromosome': { component: GenesChromosomes },
    'sex-linked': { component: SexLinked },
    'dna-evidence': { component: DnaEvidence },
    'dna-structure': { component: DnaStructure },
    'dna-replication': { component: DnaReplication },
    'gene-fragment': { component: GeneFragment },
    'gene-expression': { component: GeneExpression },
    'gene-trait': { component: GeneTrait },
    'gene-mutation': { component: GeneMutation },
    'chromosome-variation': { component: ChromosomeVariation },
    'genetic-disease': { component: GeneticDisease },
    'evolution-evidence': { component: EvolutionEvidence },
    'natural-selection': { component: NaturalSelectionLab },
    'gene-frequency': { component: GeneFrequencyLab },
    'coevolution': { component: Coevolution },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: BioCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
