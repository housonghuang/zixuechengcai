import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { equations } from './equations'
import { exercises } from './exercises'
import { exercisesExtra } from './exercisesExtra'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesCoach } from './exercisesCoach'
import { chapterExercises } from './chapterExercises'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { lessonTags, chapterTags } from './tags'
import { coachTabs } from './anim/coachData'
import ChemCoach from '../chemistry/anim/ChemCoach.vue'

const SulfurLab = defineAsyncComponent(() => import('./anim/SulfurLab.vue'))
const NitrogenValence = defineAsyncComponent(() => import('./anim/NitrogenValence.vue'))
const ReactionEnergy = defineAsyncComponent(() => import('./anim/ReactionEnergy.vue'))
const RateLimit = defineAsyncComponent(() => import('./anim/RateLimit.vue'))
const OrganicLab = defineAsyncComponent(() => import('./anim/OrganicLab.vue'))

const GRADE = 'g1s2'

const COACH_LESSONS = [
  'sulfur',
  'nitrogen',
  'nonmetal-materials',
  'energy-change',
  'rate-limit',
  'organic-basics',
  'ethylene-polymers',
  'ethanol-acetic',
  'nutrients',
  'resources',
  'chemicals-use',
  'environment'
] as const

/** 不写在 content.ts 里的附加动画，按 lessonId 挂载 */
const extraAnims: Record<string, string[]> = Object.fromEntries(
  COACH_LESSONS.map((id) => [id, [`${id}-coach`]])
)

const AUTO_GRADABLE_SHORT = new Set([
  'ch5-u8',
  'ch6-u8',
  'ch7-u8',
  'ch8-u8',
  ...COACH_LESSONS.map((id) => `${id}-c4`)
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
  gradeId: GRADE,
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
const sources: Array<[Record<string, Exercise[]>, 1 | 2 | 3]> = [
  [exercises, 1],
  [exercisesExtra, 2],
  [exercisesHard, 3],
  [exercisesCoach, 2],
  [exercisesComprehensive, 3]
]
for (const [source, fallback] of sources) {
  for (const [key, list] of Object.entries(source)) {
    allExercises[key] = [
      ...(allExercises[key] ?? []),
      ...withDifficulty(list, fallback, lessonTags[key] ?? [])
    ]
  }
}

export const chemistry2: Subject = {
  id: 'chemistry-2',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#3b82f6',
  description: '必修第二册：硫和氮、化学反应与能量、有机化合物、可持续发展',
  chapters: chaptersWithExtras,
  anims: {
    'sulfur-lab': { component: SulfurLab },
    'nitrogen-valence': { component: NitrogenValence },
    'reaction-energy': { component: ReactionEnergy },
    'rate-limit': { component: RateLimit },
    'methane-lab': { component: OrganicLab, props: { mode: 'methane' } },
    'ethylene-lab': { component: OrganicLab, props: { mode: 'ethylene' } },
    'ethanol-lab': { component: OrganicLab, props: { mode: 'ethanol' } },
    'nutrient-lab': { component: OrganicLab, props: { mode: 'nutrient' } },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: ChemCoach, props: { lessonId, title: '例题精讲', tabs: coachTabs[lessonId] } }
      ])
    )
  },
  exercises: allExercises
}
