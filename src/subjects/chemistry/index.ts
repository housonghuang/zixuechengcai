import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { reactions } from './reactions'
import { exercises } from './exercises'
import { exercisesExtra } from './exercisesExtra'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesMole } from './exercisesMole'
import { exercisesIron } from './exercisesIron'
import { exercisesIronAcidBase } from './exercisesIronAcidBase'
import { exercisesMore } from './exercisesMore'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { equations } from './equations'
import { chapterExercises } from './chapterExercises'
import { lessonTags, chapterTags } from './tags'

const ReactionPlayer = defineAsyncComponent(() => import('./anim/ReactionPlayer.vue'))
const ColorChange = defineAsyncComponent(() => import('./anim/ColorChange.vue'))
const IronTriangle = defineAsyncComponent(() => import('./anim/IronTriangle.vue'))
const TyndallEffect = defineAsyncComponent(() => import('./anim/TyndallEffect.vue'))
const SodiumWater = defineAsyncComponent(() => import('./anim/SodiumWater.vue'))
const ChlorinePrep = defineAsyncComponent(() => import('./anim/ChlorinePrep.vue'))
const SolutionPrep = defineAsyncComponent(() => import('./anim/SolutionPrep.vue'))
const PeriodicTrend = defineAsyncComponent(() => import('./anim/PeriodicTrend.vue'))
const IonSplit = defineAsyncComponent(() => import('./anim/IonSplit.vue'))
const RedoxBridge = defineAsyncComponent(() => import('./anim/RedoxBridge.vue'))
const IronNitric = defineAsyncComponent(() => import('./anim/IronNitric.vue'))
const AtomicShells = defineAsyncComponent(() => import('./anim/AtomicShells.vue'))
const BondFormation = defineAsyncComponent(() => import('./anim/BondFormation.vue'))
const MoleConcept = defineAsyncComponent(() => import('./anim/MoleConcept.vue'))
const MoleCoach = defineAsyncComponent(() => import('./anim/MoleCoach.vue'))
const IronTriangleCoach = defineAsyncComponent(() => import('./anim/IronTriangleCoach.vue'))
const IronAcidBaseCoach = defineAsyncComponent(() => import('./anim/IronAcidBaseCoach.vue'))
const ValenceGrid = defineAsyncComponent(() => import('./anim/ValenceGrid.vue'))
const Thermite = defineAsyncComponent(() => import('./anim/Thermite.vue'))
const PeriodicTableWidget = defineAsyncComponent(() => import('./anim/PeriodicTable.vue'))
const FlameTestWidget = defineAsyncComponent(() => import('./anim/FlameTest.vue'))
const ChlorineWaterWidget = defineAsyncComponent(() => import('./anim/ChlorineWater.vue'))

/** 不写在 content.ts 里的附加动画，按 lessonId 挂载 */
const extraAnims: Record<string, string[]> = {
  classification: ['tyndall'],
  ions: ['ion-split'],
  redox: ['redox-bridge'],
  sodium: ['sodium-water'],
  chlorine: ['chlorine-prep'],
  mol: ['mole-concept', 'mole-coach'],
  'solution-prep': ['solution-prep'],
  'iron-triangle': ['iron-nitric', 'iron-triangle-coach'],
  'iron-acid-base': ['valence-grid', 'iron-ab-coach'],
  'periodic-law': ['periodic-trend'],
  atom: ['atomic-shells'],
  bond: ['bond-formation'],
  metals: ['thermite']
}

const AUTO_GRADABLE_SHORT = new Set([
  'ions-6',
  'sodium-6',
  'chlorine-6',
  'iron-triangle-6',
  'iron-triangle-28',
  'iron-acid-base-6',
  'feoh2-6',
  'metals-6',
  'ch3-u7'
])

function withDifficulty(list: Exercise[], fallback: 1 | 2 | 3, tags: string[] = []): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    autoGradable: e.autoGradable ?? (e.type === 'short' && AUTO_GRADABLE_SHORT.has(e.id)),
    tags: [...new Set([...(e.tags ?? []), ...tags])]
  }))
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: c.gradeId ?? 'g1s1',
  mindmap: mindmaps[c.id],
  exercises: chapterExercises[c.id]
    ? withDifficulty(chapterExercises[c.id], 2, chapterTags[c.id] ?? [])
    : undefined,
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    equations: equations[l.id],
    anims: [...(l.anims ?? []), ...(extraAnims[l.id] ?? [])]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withDifficulty(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesExtra)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 3, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesMole)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesIron)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesIronAcidBase)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withDifficulty(list, 3, lessonTags[key] ?? [])
  ]
}

export const chemistry: Subject = {
  id: 'chemistry',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#3b82f6',
  description: '必修第一册：物质变化、钠和氯、铁、元素周期律',
  chapters: chaptersWithExtras,
  anims: {
    'electron-transfer': {
      component: ReactionPlayer,
      props: { reaction: reactions.feCu }
    },
    'color-change': {
      component: ColorChange
    },
    'iron-triangle': {
      component: IronTriangle
    },
    tyndall: {
      component: TyndallEffect
    },
    'sodium-water': {
      component: SodiumWater
    },
    'chlorine-prep': {
      component: ChlorinePrep
    },
    'solution-prep': {
      component: SolutionPrep
    },
    'periodic-trend': {
      component: PeriodicTrend
    },
    'ion-split': {
      component: IonSplit
    },
    'redox-bridge': {
      component: RedoxBridge
    },
    'iron-nitric': {
      component: IronNitric
    },
    'iron-triangle-coach': {
      component: IronTriangleCoach
    },
    'atomic-shells': {
      component: AtomicShells
    },
    'bond-formation': {
      component: BondFormation
    },
    'mole-concept': {
      component: MoleConcept
    },
    'mole-coach': {
      component: MoleCoach
    },
    'valence-grid': {
      component: ValenceGrid
    },
    'iron-ab-coach': {
      component: IronAcidBaseCoach
    },
    thermite: {
      component: Thermite
    },
    'periodic-table': {
      component: PeriodicTableWidget
    },
    'flame-test': {
      component: FlameTestWidget
    },
    'chlorine-water': {
      component: ChlorineWaterWidget
    }
  },
  exercises: allExercises
}
