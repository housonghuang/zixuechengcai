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

const CellLevels = defineAsyncComponent(() => import('./anim/CellLevels.vue'))
const CellDiversity = defineAsyncComponent(() => import('./anim/CellDiversity.vue'))
const CompoundDetect = defineAsyncComponent(() => import('./anim/CompoundDetect.vue'))
const MoleculeExplorer = defineAsyncComponent(() => import('./anim/MoleculeExplorer.vue'))
const ProteinStructure = defineAsyncComponent(() => import('./anim/ProteinStructure.vue'))
const NucleicAcid = defineAsyncComponent(() => import('./anim/NucleicAcid.vue'))
const CellMembrane = defineAsyncComponent(() => import('./anim/CellMembrane.vue'))
const CellExplore = defineAsyncComponent(() => import('./anim/CellExplore.vue'))
const Nucleus = defineAsyncComponent(() => import('./anim/Nucleus.vue'))
const MembraneTransport = defineAsyncComponent(() => import('./anim/MembraneTransport.vue'))
const EnzymeCatalysis = defineAsyncComponent(() => import('./anim/EnzymeCatalysis.vue'))
const AtpCycle = defineAsyncComponent(() => import('./anim/AtpCycle.vue'))
const CellularRespiration = defineAsyncComponent(() => import('./anim/CellularRespiration.vue'))
const Photosynthesis = defineAsyncComponent(() => import('./anim/Photosynthesis.vue'))
const Mitosis = defineAsyncComponent(() => import('./anim/Mitosis.vue'))
const CellFate = defineAsyncComponent(() => import('./anim/CellFate.vue'))
const BioCoach = defineAsyncComponent(() => import('./anim/BioCoach.vue'))

const COACH_LESSONS = [
  'cell-unit',
  'cell-diversity',
  'elements-compounds',
  'water-inorganic',
  'sugars-lipids',
  'proteins',
  'nucleic-acids',
  'cell-membrane',
  'organelles',
  'nucleus',
  'passive-transport',
  'active-transport',
  'enzymes',
  'atp',
  'respiration',
  'photosynthesis',
  'cell-proliferation',
  'cell-differentiation',
  'cell-aging'
] as const

const GRADE = 'g1s1'

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    tags: [...new Set([...tags, ...(e.tags ?? [])])]
  }))
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: c.gradeId ?? GRADE,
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

export const biology: Subject = {
  id: 'biology',
  name: '生物',
  short: '生',
  icon: '🧬',
  color: '#10b981',
  description: '人教版必修第一册：走近细胞、组成细胞的分子、细胞的基本结构、物质输入输出、能量供应和利用、生命历程',
  chapters: chaptersWithExtras,
  anims: {
    'cell-levels': { component: CellLevels },
    'cell-diversity': { component: CellDiversity },
    'compound-detect': { component: CompoundDetect },
    'water-salts': { component: MoleculeExplorer, props: { initialTab: 'water' } },
    'sugar-lipid': { component: MoleculeExplorer, props: { initialTab: 'lipid' } },
    'protein-structure': { component: ProteinStructure },
    'nucleic-acid': { component: NucleicAcid },
    'cell-membrane': { component: CellMembrane },
    'cell-explore': { component: CellExplore },
    nucleus: { component: Nucleus },
    'passive-transport': { component: MembraneTransport, props: { initialMode: 'passive' } },
    'active-transport': { component: MembraneTransport, props: { initialMode: 'active' } },
    'enzyme-catalysis': { component: EnzymeCatalysis },
    'atp-cycle': { component: AtpCycle },
    'cellular-respiration': { component: CellularRespiration },
    photosynthesis: { component: Photosynthesis },
    mitosis: { component: Mitosis },
    'cell-differentiation': { component: CellFate, props: { initialTab: 'differentiation' } },
    'cell-aging': { component: CellFate, props: { initialTab: 'aging' } },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: BioCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
