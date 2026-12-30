import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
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

const JuniorCoach = defineAsyncComponent(() => import('./anim/JuniorCoach.vue'))
const TriangleLab = defineAsyncComponent(() => import('./anim/TriangleLab.vue'))
const CongruentLab = defineAsyncComponent(() => import('./anim/CongruentLab.vue'))
const AxisLab = defineAsyncComponent(() => import('./anim/AxisLab.vue'))
const PolyLab = defineAsyncComponent(() => import('./anim/PolyLab.vue'))
const FactorLab = defineAsyncComponent(() => import('./anim/FactorLab.vue'))
const FractionLab = defineAsyncComponent(() => import('./anim/FractionLab.vue'))

const COACH_LESSONS = [
  'j3-triangle-concept',
  'j3-triangle-side',
  'j3-triangle-lines',
  'j3-triangle-angle',
  'j3-triangle-exterior',
  'j3-topic-triangle',
  'j3-congruent-concept',
  'j3-congruent-sss',
  'j3-congruent-sas',
  'j3-congruent-asa',
  'j3-congruent-hl',
  'j3-angle-bisector',
  'j3-topic-congruent',
  'j3-axis-concept',
  'j3-perp-bisector',
  'j3-axis-draw',
  'j3-isosceles',
  'j3-equilateral',
  'j3-shortest-path',
  'j3-power-multiply',
  'j3-power-power',
  'j3-poly-multiply',
  'j3-square-diff',
  'j3-perfect-square',
  'j3-factor-common',
  'j3-factor-formula',
  'j3-topic-factor',
  'j3-fraction-concept',
  'j3-fraction-property',
  'j3-fraction-multiply',
  'j3-fraction-add',
  'j3-integer-exponent',
  'j3-fraction-equation'
] as const

const GRADE = 'g8s1'

/** 专题交互动画：每个小节至少挂 1 个专属实验台；能多角度演示的再挂第 2 个 */
const LAB_ANIMS: Record<string, AnimDef> = {
  'triangle-concept': { component: TriangleLab, props: { initialTab: 'concept', only: ['concept'], title: '三角形概念与分类' } },
  'triangle-side': { component: TriangleLab, props: { initialTab: 'side', only: ['side'], title: '三角形的三边关系' } },
  'triangle-lines': { component: TriangleLab, props: { initialTab: 'lines', only: ['lines'], title: '三角形的高、中线与角平分线' } },
  'triangle-angle': { component: TriangleLab, props: { initialTab: 'angle', only: ['angle'], title: '三角形内角和' } },
  'triangle-exterior': { component: TriangleLab, props: { initialTab: 'exterior', only: ['exterior'], title: '三角形的外角性质' } },
  'triangle-topic': { component: TriangleLab, props: { initialTab: 'topic', only: ['topic'], title: '三角形常见模型' } },
  'congruent-concept': { component: CongruentLab, props: { initialTab: 'concept', only: ['concept'], title: '全等三角形与对应关系' } },
  'congruent-sss': { component: CongruentLab, props: { initialTab: 'sss', only: ['sss'], title: 'SSS 全等判定' } },
  'congruent-sas': { component: CongruentLab, props: { initialTab: 'sas', only: ['sas'], title: 'SAS 全等判定' } },
  'congruent-asa': { component: CongruentLab, props: { initialTab: 'asa', only: ['asa'], title: 'ASA 与 AAS 全等判定' } },
  'congruent-hl': { component: CongruentLab, props: { initialTab: 'hl', only: ['hl'], title: 'HL 直角三角形全等判定' } },
  'angle-bisector': { component: CongruentLab, props: { initialTab: 'bisector', only: ['bisector'], title: '角平分线的性质与判定' } },
  'congruent-model': { component: CongruentLab, props: { initialTab: 'model', only: ['model'], title: '全等三角形常见模型' } },
  'axis-concept': { component: AxisLab, props: { initialTab: 'concept', only: ['concept'], title: '轴对称与对称轴' } },
  'axis-perp': { component: AxisLab, props: { initialTab: 'perp', only: ['perp'], title: '线段垂直平分线' } },
  'axis-coord': { component: AxisLab, props: { initialTab: 'coord', only: ['coord'], title: '坐标中的轴对称' } },
  'axis-isosceles': { component: AxisLab, props: { initialTab: 'isosceles', only: ['isosceles'], title: '等腰三角形的性质与判定' } },
  'axis-equilateral': { component: AxisLab, props: { initialTab: 'equilateral', only: ['equilateral'], title: '等边三角形' } },
  'axis-shortest': { component: AxisLab, props: { initialTab: 'shortest', only: ['shortest'], title: '轴对称与最短路径' } },
  'poly-power': { component: PolyLab, props: { initialTab: 'power', only: ['power'], title: '同底数幂的乘法' } },
  'poly-powerpower': { component: PolyLab, props: { initialTab: 'powerpower', only: ['powerpower'], title: '幂的乘方与积的乘方' } },
  'poly-poly': { component: PolyLab, props: { initialTab: 'poly', only: ['poly'], title: '整式乘法与面积模型' } },
  'poly-squarediff': { component: PolyLab, props: { initialTab: 'squarediff', only: ['squarediff'], title: '平方差公式' } },
  'poly-perfect': { component: PolyLab, props: { initialTab: 'perfect', only: ['perfect'], title: '完全平方公式' } },
  'factor-common': { component: FactorLab, props: { initialTab: 'common', only: ['common'], title: '提公因式法' } },
  'factor-formula': { component: FactorLab, props: { initialTab: 'formula', only: ['formula'], title: '公式法因式分解' } },
  'factor-topic': { component: FactorLab, props: { initialTab: 'topic', only: ['topic'], title: '因式分解综合与模型' } },
  'fraction-concept': { component: FractionLab, props: { initialTab: 'concept', only: ['concept'], title: '分式的概念与取值' } },
  'fraction-property': { component: FractionLab, props: { initialTab: 'property', only: ['property'], title: '分式的基本性质与约分通分' } },
  'fraction-multiply': { component: FractionLab, props: { initialTab: 'multiply', only: ['multiply'], title: '分式的乘除与乘方' } },
  'fraction-add': { component: FractionLab, props: { initialTab: 'add', only: ['add'], title: '分式的加减运算' } },
  'fraction-exponent': { component: FractionLab, props: { initialTab: 'exponent', only: ['exponent'], title: '整数指数幂' } },
  'fraction-equation': { component: FractionLab, props: { initialTab: 'equation', only: ['equation'], title: '分式方程与验根' } }
}

const lessonLabs: Record<string, string[]> = {
  'j3-triangle-concept': ['triangle-concept'],
  'j3-triangle-side': ['triangle-side'],
  'j3-triangle-lines': ['triangle-lines'],
  'j3-triangle-angle': ['triangle-angle'],
  'j3-triangle-exterior': ['triangle-exterior'],
  'j3-topic-triangle': ['triangle-topic', 'triangle-side'],
  'j3-congruent-concept': ['congruent-concept'],
  'j3-congruent-sss': ['congruent-sss'],
  'j3-congruent-sas': ['congruent-sas'],
  'j3-congruent-asa': ['congruent-asa'],
  'j3-congruent-hl': ['congruent-hl'],
  'j3-angle-bisector': ['angle-bisector'],
  'j3-topic-congruent': ['congruent-model', 'congruent-sas'],
  'j3-axis-concept': ['axis-concept'],
  'j3-perp-bisector': ['axis-perp'],
  'j3-axis-draw': ['axis-coord'],
  'j3-isosceles': ['axis-isosceles'],
  'j3-equilateral': ['axis-equilateral'],
  'j3-shortest-path': ['axis-shortest'],
  'j3-power-multiply': ['poly-power'],
  'j3-power-power': ['poly-powerpower'],
  'j3-poly-multiply': ['poly-poly'],
  'j3-square-diff': ['poly-squarediff'],
  'j3-perfect-square': ['poly-perfect'],
  'j3-factor-common': ['factor-common'],
  'j3-factor-formula': ['factor-formula'],
  'j3-topic-factor': ['factor-topic', 'factor-formula'],
  'j3-fraction-concept': ['fraction-concept'],
  'j3-fraction-property': ['fraction-property'],
  'j3-fraction-multiply': ['fraction-multiply'],
  'j3-fraction-add': ['fraction-add'],
  'j3-integer-exponent': ['fraction-exponent'],
  'j3-fraction-equation': ['fraction-equation']
}

const lessonAnims: Record<string, string[]> = lessonLabs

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

export const juniorMath3: Subject = {
  id: 'junior-math-3',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#0ea5e9',
  description:
    '人教版八年级上册：三角形、全等三角形、轴对称、整式的乘法与乘法公式、因式分解、分式',
  chapters: chaptersWithExtras,
  anims: {
    ...LAB_ANIMS,
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
