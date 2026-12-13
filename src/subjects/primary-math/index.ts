import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesComprehensive } from './exercisesComprehensive'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const PositionPair = defineAsyncComponent(() => import('./anim/PositionPair.vue'))
const PositionDirection = defineAsyncComponent(() => import('./anim/PositionDirection.vue'))
const FractionMultiply = defineAsyncComponent(() => import('./anim/FractionMultiply.vue'))
const ReciprocalLab = defineAsyncComponent(() => import('./anim/ReciprocalLab.vue'))
const FractionDivide = defineAsyncComponent(() => import('./anim/FractionDivide.vue'))
const NegativeNumbers = defineAsyncComponent(() => import('./anim/NegativeNumbers.vue'))
const CircleLab = defineAsyncComponent(() => import('./anim/CircleLab.vue'))
const CircleDesign = defineAsyncComponent(() => import('./anim/CircleDesign.vue'))
const SportsMath = defineAsyncComponent(() => import('./anim/SportsMath.vue'))
const PercentLab = defineAsyncComponent(() => import('./anim/PercentLab.vue'))
const WaterMath = defineAsyncComponent(() => import('./anim/WaterMath.vue'))
const Pigeonhole = defineAsyncComponent(() => import('./anim/Pigeonhole.vue'))

const GRADE = 'g6s1'

const lessonAnims: Record<string, string[]> = {
  'pm-position-pair': ['position-pair'],
  'pm-position-direction': ['position-direction'],
  'pm-position-review': ['position-direction'],
  'pm-fraction-mul-int': ['fraction-multiply'],
  'pm-fraction-mul-number': ['fraction-multiply-decimal'],
  'pm-fraction-mul-mixed': ['fraction-multiply-decimal'],
  'pm-fraction-mul-review': ['fraction-multiply'],
  'pm-reciprocal': ['reciprocal'],
  'pm-fraction-div-int': ['fraction-divide'],
  'pm-fraction-div-number': ['fraction-divide-frac'],
  'pm-fraction-div-review': ['fraction-divide-frac'],
  'pm-negative-find': ['negative-numbers'],
  'pm-negative-know': ['negative-numbers'],
  'pm-negative-apply': ['negative-numbers'],
  'pm-circle-recognize': ['circle-lab'],
  'pm-circle-circumference': ['circle-circumference'],
  'pm-circle-area': ['circle-area'],
  'pm-circle-design': ['circle-design'],
  'pm-circle-review': ['circle-area'],
  'pm-sports-math': ['sports-math'],
  'pm-percent-meaning': ['percent-lab'],
  'pm-percent-apply': ['percent-discount'],
  'pm-percent-target': ['percent-target'],
  'pm-percent-review': ['percent-rate'],
  'pm-water-math': ['water-math'],
  'pm-review-number': ['fraction-multiply'],
  'pm-review-geometry': ['circle-area'],
  'pm-review-position': ['position-pair'],
  'pm-review-data': ['sports-math'],
  'pm-review-apply': ['percent-discount'],
  'pm-pigeonhole': ['pigeonhole']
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
    anims: lessonAnims[l.id] ?? []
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
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}

export const primaryMath: Subject = {
  id: 'primary-math',
  name: '数学',
  short: '数',
  icon: '🧮',
  color: '#0ea5e9',
  description: '人教版六年级上册：确定位置、分数乘除法、生活中的负数、圆、百分数、复习与关联',
  chapters: chaptersWithExtras,
  anims: {
    'position-pair': { component: PositionPair },
    'position-direction': { component: PositionDirection },
    'fraction-multiply': { component: FractionMultiply },
    'fraction-multiply-decimal': { component: FractionMultiply, props: { initialMode: 'decimal' } },
    reciprocal: { component: ReciprocalLab },
    'fraction-divide': { component: FractionDivide },
    'fraction-divide-frac': { component: FractionDivide, props: { initialMode: 'fraction' } },
    'negative-numbers': { component: NegativeNumbers },
    'circle-lab': { component: CircleLab },
    'circle-circumference': { component: CircleLab, props: { initialTab: 'perimeter' } },
    'circle-area': { component: CircleLab, props: { initialTab: 'area' } },
    'circle-design': { component: CircleDesign },
    'sports-math': { component: SportsMath },
    'percent-lab': { component: PercentLab },
    'percent-discount': { component: PercentLab, props: { initialTab: 'discount' } },
    'percent-target': { component: PercentLab, props: { initialTab: 'target' } },
    'percent-rate': { component: PercentLab, props: { initialTab: 'rate' } },
    'water-math': { component: WaterMath },
    pigeonhole: { component: Pigeonhole }
  },
  exercises: allExercises
}
