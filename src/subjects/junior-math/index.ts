import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesCoach } from './exercisesCoach'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const NumberLineLab = defineAsyncComponent(() => import('./anim/NumberLineLab.vue'))
const RationalOpsLab = defineAsyncComponent(() => import('./anim/RationalOpsLab.vue'))
const AlgebraLab = defineAsyncComponent(() => import('./anim/AlgebraLab.vue'))
const PolyLab = defineAsyncComponent(() => import('./anim/PolyLab.vue'))
const EquationLab = defineAsyncComponent(() => import('./anim/EquationLab.vue'))
const GeometryLab = defineAsyncComponent(() => import('./anim/GeometryLab.vue'))
const RationalBasicsLab = defineAsyncComponent(() => import('./anim/RationalBasicsLab.vue'))
const SolidMotionLab = defineAsyncComponent(() => import('./anim/SolidMotionLab.vue'))
const JuniorCoach = defineAsyncComponent(() => import('./anim/JuniorCoach.vue'))

const COACH_LESSONS = [
  'jm-positive-negative',
  'jm-rational',
  'jm-number-line',
  'jm-opposite-absolute',
  'jm-compare',
  'jm-topic-number-line',
  'jm-add-sub',
  'jm-mul-div',
  'jm-power',
  'jm-mixed-ops',
  'jm-scientific',
  'jm-topic-ops',
  'jm-algebraic-expr',
  'jm-algebraic-value',
  'jm-topic-algebra',
  'jm-monomial',
  'jm-like-terms',
  'jm-bracket',
  'jm-topic-poly',
  'jm-equation-concept',
  'jm-equation-property',
  'jm-solve-merge',
  'jm-solve-bracket',
  'jm-solve-denominator',
  'jm-word-basic',
  'jm-word-sales',
  'jm-topic-equation',
  'jm-solid-plane',
  'jm-point-line-body',
  'jm-line-segment',
  'jm-angle',
  'jm-angle-compare',
  'jm-complement',
  'jm-topic-geometry'
] as const

const GRADE = 'g7s1'

const lessonAnims: Record<string, string[]> = {
  'jm-positive-negative': ['positive-negative'],
  'jm-rational': ['rational-classify'],
  'jm-number-line': ['number-line'],
  'jm-opposite-absolute': ['opposite-absolute'],
  'jm-compare': ['compare-number'],
  'jm-topic-number-line': ['move-point'],
  'jm-add-sub': ['rational-add'],
  'jm-mul-div': ['rational-mul'],
  'jm-power': ['rational-power'],
  'jm-mixed-ops': ['rational-mixed'],
  'jm-scientific': ['scientific-notation'],
  'jm-topic-ops': ['rational-mixed', 'rational-power'],
  'jm-algebraic-expr': ['algebra-expr'],
  'jm-algebraic-value': ['algebra-value'],
  'jm-topic-algebra': ['pattern-rule', 'algebra-value'],
  'jm-monomial': ['monomial-poly'],
  'jm-like-terms': ['like-terms'],
  'jm-bracket': ['bracket-remove', 'like-terms'],
  'jm-topic-poly': ['poly-value', 'bracket-remove'],
  'jm-equation-concept': ['equation-concept'],
  'jm-equation-property': ['equation-property'],
  'jm-solve-merge': ['solve-equation', 'equation-property'],
  'jm-solve-bracket': ['solve-equation'],
  'jm-solve-denominator': ['solve-equation'],
  'jm-word-basic': ['word-equation'],
  'jm-word-sales': ['word-equation'],
  'jm-topic-equation': ['word-equation', 'solve-equation'],
  'jm-solid-plane': ['solid-net', 'solid-plane'],
  'jm-point-line-body': ['point-line-body'],
  'jm-line-segment': ['line-segment'],
  'jm-angle': ['angle-bisector'],
  'jm-angle-compare': ['angle-bisector'],
  'jm-complement': ['complement-angle'],
  'jm-topic-geometry': ['line-segment', 'angle-bisector']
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
for (const [key, list] of Object.entries(exercisesCoach)) {
  allExercises[key] = [
    ...withMeta(list, 2, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}

export const juniorMath: Subject = {
  id: 'junior-math',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#f97316',
  description: '人教版七年级上册（初一上册）：有理数、有理数的运算、代数式、整式的加减、一元一次方程、几何图形初步',
  chapters: chaptersWithExtras,
  anims: {
    'number-line': {
      component: NumberLineLab,
      props: { initialTab: 'line', title: '数轴：数轴上的点与距离', only: ['line'] }
    },
    'opposite-absolute': {
      component: NumberLineLab,
      props: { initialTab: 'opposite', title: '相反数与绝对值', only: ['opposite', 'absolute'] }
    },
    'absolute-value': {
      component: NumberLineLab,
      props: { initialTab: 'absolute', title: '绝对值', only: ['absolute'] }
    },
    'compare-number': {
      component: NumberLineLab,
      props: { initialTab: 'compare', title: '有理数的大小比较', only: ['compare'] }
    },
    'move-point': {
      component: NumberLineLab,
      props: { initialTab: 'move', title: '数轴上的动点', only: ['move'] }
    },
    'rational-add': { component: RationalOpsLab, props: { initialTab: 'add' } },
    'rational-mul': { component: RationalOpsLab, props: { initialTab: 'mul' } },
    'rational-power': { component: RationalOpsLab, props: { initialTab: 'power' } },
    'rational-mixed': { component: RationalOpsLab, props: { initialTab: 'mixed' } },
    'scientific-notation': { component: RationalOpsLab, props: { initialTab: 'scientific' } },
    'algebra-expr': { component: AlgebraLab, props: { initialTab: 'expr' } },
    'algebra-value': { component: AlgebraLab, props: { initialTab: 'value' } },
    'pattern-rule': { component: AlgebraLab, props: { initialTab: 'pattern' } },
    'monomial-poly': { component: PolyLab, props: { initialTab: 'monomial' } },
    'like-terms': { component: PolyLab, props: { initialTab: 'like' } },
    'bracket-remove': { component: PolyLab, props: { initialTab: 'bracket' } },
    'poly-value': { component: PolyLab, props: { initialTab: 'value' } },
    'equation-concept': { component: EquationLab, props: { initialTab: 'concept' } },
    'equation-property': { component: EquationLab, props: { initialTab: 'property' } },
    'solve-equation': { component: EquationLab, props: { initialTab: 'solve' } },
    'word-equation': { component: EquationLab, props: { initialTab: 'word' } },
    'positive-negative': {
      component: RationalBasicsLab,
      props: { initialTab: 'sign', only: ['sign'], title: '正负数与相反意义的量' }
    },
    'rational-classify': {
      component: RationalBasicsLab,
      props: { initialTab: 'classify', only: ['classify'], title: '有理数的分类' }
    },
    'point-line-body': {
      component: SolidMotionLab,
      props: { initialTab: 'motion', only: ['motion'], title: '点动成线、线动成面、面动成体' }
    },
    'solid-net': {
      component: SolidMotionLab,
      props: { initialTab: 'net', only: ['net', 'views'], title: '立体图形展开图与三视图' }
    },
    'solid-plane': { component: GeometryLab, props: { initialTab: 'solid', title: '常见立体图形认识' } },
    'line-segment': { component: GeometryLab, props: { initialTab: 'line' } },
    'angle-bisector': { component: GeometryLab, props: { initialTab: 'angle' } },
    'complement-angle': { component: GeometryLab, props: { initialTab: 'complement' } },
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
