import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesComprehensiveMore } from './exercisesComprehensiveMore'
import { exercisesCoach } from './exercisesCoach'
import { exercisesCh3Extra } from './exercisesCh3Extra'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const NegativeNumbers = defineAsyncComponent(() => import('../primary-math/anim/NegativeNumbers.vue'))
const Pigeonhole = defineAsyncComponent(() => import('../primary-math/anim/Pigeonhole.vue'))
const PercentBusiness = defineAsyncComponent(() => import('./anim/PercentBusiness.vue'))
const CylinderCone = defineAsyncComponent(() => import('./anim/CylinderCone.vue'))
const CylinderNet = defineAsyncComponent(() => import('./anim/CylinderNet.vue'))
const CylinderSurface = defineAsyncComponent(() => import('./anim/CylinderSurface.vue'))
const CylinderVolume = defineAsyncComponent(() => import('./anim/CylinderVolume.vue'))
const ConeSurface = defineAsyncComponent(() => import('./anim/ConeSurface.vue'))
const ConeVolume = defineAsyncComponent(() => import('./anim/ConeVolume.vue'))
const ProportionLab = defineAsyncComponent(() => import('./anim/ProportionLab.vue'))
const ScaleDrawing = defineAsyncComponent(() => import('./anim/ScaleDrawing.vue'))
const GearMath = defineAsyncComponent(() => import('./anim/GearMath.vue'))
const PrimaryCoach = defineAsyncComponent(() => import('./anim/PrimaryCoach.vue'))

const COACH_LESSONS = [
  'pm2-negative-meaning',
  'pm2-negative-line',
  'pm2-negative-apply',
  'pm2-discount',
  'pm2-chengshu',
  'pm2-tax',
  'pm2-interest',
  'pm2-percent-life',
  'pm2-cylinder-know',
  'pm2-cylinder-surface',
  'pm2-cylinder-volume',
  'pm2-cone-know',
  'pm2-cone-volume',
  'pm2-cylinder-review',
  'pm2-ratio-meaning',
  'pm2-ratio-property',
  'pm2-ratio-solve',
  'pm2-direct',
  'pm2-inverse',
  'pm2-scale',
  'pm2-zoom',
  'pm2-proportion-apply',
  'pm2-bike',
  'pm2-pigeon-1',
  'pm2-pigeon-2',
  'pm2-review-number',
  'pm2-review-geometry',
  'pm2-review-stats',
  'pm2-review-thinking',
  'pm2-review-practice',
  'pm2-review-apply'
] as const

const GRADE = 'g6s2'

const lessonAnims: Record<string, string[]> = {
  'pm2-negative-meaning': ['negative-numbers'],
  'pm2-negative-line': ['negative-numbers'],
  'pm2-negative-apply': ['negative-numbers'],
  'pm2-discount': ['percent-discount'],
  'pm2-chengshu': ['percent-chengshu'],
  'pm2-tax': ['percent-tax'],
  'pm2-interest': ['percent-interest'],
  'pm2-percent-life': ['percent-life'],
  'pm2-cylinder-know': ['cylinder', 'cylinder-net'],
  'pm2-cylinder-surface': ['cylinder', 'cylinder-surface'],
  'pm2-cylinder-volume': ['cylinder', 'cylinder-volume'],
  'pm2-cone-know': ['cone', 'cone-surface'],
  'pm2-cone-volume': ['cone', 'cone-volume'],
  'pm2-cylinder-review': ['cylinder'],
  'pm2-ratio-meaning': ['proportion-meaning'],
  'pm2-ratio-property': ['proportion-meaning'],
  'pm2-ratio-solve': ['proportion-meaning'],
  'pm2-direct': ['proportion-direct'],
  'pm2-inverse': ['proportion-inverse'],
  'pm2-scale': ['scale'],
  'pm2-zoom': ['zoom'],
  'pm2-proportion-apply': ['proportion-direct'],
  'pm2-bike': ['gear'],
  'pm2-pigeon-1': ['pigeonhole'],
  'pm2-pigeon-2': ['pigeonhole'],
  'pm2-review-number': ['proportion-meaning'],
  'pm2-review-geometry': ['cylinder'],
  'pm2-review-stats': [],
  'pm2-review-thinking': [],
  'pm2-review-practice': [],
  'pm2-review-apply': ['percent-discount']
}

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
  exercises: unitExercises[c.id]?.map((e) => withMeta([e], 2, chapterTags[c.id] ?? [])[0]),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [...(lessonAnims[l.id] ?? []), `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensiveMore)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCoach)) {
  allExercises[key] = [
    ...withMeta(list, 2, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCh3Extra)) {
  allExercises[key] = [
    ...withMeta(list, 2, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}

export const primaryMath2: Subject = {
  id: 'primary-math-2',
  name: '数学',
  short: '数',
  icon: '🧮',
  color: '#0ea5e9',
  description: '人教版六年级下册：负数、百分数（二）、圆柱与圆锥、比例、鸽巢问题、整理和复习',
  chapters: chaptersWithExtras,
  anims: {
    'negative-numbers': { component: NegativeNumbers },
    'percent-discount': { component: PercentBusiness, props: { initialTab: 'discount' } },
    'percent-chengshu': { component: PercentBusiness, props: { initialTab: 'chengshu' } },
    'percent-tax': { component: PercentBusiness, props: { initialTab: 'tax' } },
    'percent-interest': { component: PercentBusiness, props: { initialTab: 'interest' } },
    'percent-life': { component: PercentBusiness, props: { initialTab: 'discount' } },
    cylinder: { component: CylinderCone, props: { initialTab: 'cylinder' } },
    'cylinder-net': { component: CylinderNet },
    'cylinder-surface': { component: CylinderSurface },
    'cylinder-volume': { component: CylinderVolume },
    'cone-surface': { component: ConeSurface },
    'cone-volume': { component: ConeVolume },
    cone: { component: CylinderCone, props: { initialTab: 'cone' } },
    'proportion-meaning': { component: ProportionLab, props: { initialTab: 'meaning' } },
    'proportion-direct': { component: ProportionLab, props: { initialTab: 'direct' } },
    'proportion-inverse': { component: ProportionLab, props: { initialTab: 'inverse' } },
    scale: { component: ScaleDrawing, props: { initialTab: 'scale' } },
    zoom: { component: ScaleDrawing, props: { initialTab: 'zoom' } },
    gear: { component: GearMath },
    pigeonhole: { component: Pigeonhole },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: PrimaryCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
