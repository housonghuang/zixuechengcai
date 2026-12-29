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
const LinesLab = defineAsyncComponent(() => import('./anim/LinesLab.vue'))
const RealLab = defineAsyncComponent(() => import('./anim/RealLab.vue'))
const CoordinateLab = defineAsyncComponent(() => import('./anim/CoordinateLab.vue'))
const SystemLab = defineAsyncComponent(() => import('./anim/SystemLab.vue'))
const InequalityLab = defineAsyncComponent(() => import('./anim/InequalityLab.vue'))
const DataLab = defineAsyncComponent(() => import('./anim/DataLab.vue'))

const COACH_LESSONS = [
  'j2-lines-intersect',
  'j2-perpendicular',
  'j2-three-lines',
  'j2-parallel-concept',
  'j2-parallel-judge',
  'j2-parallel-property',
  'j2-proposition',
  'j2-translation',
  'j2-topic-parallel',
  'j2-square-root',
  'j2-cube-root',
  'j2-real-number',
  'j2-topic-real',
  'j2-coord-concept',
  'j2-coord-figure',
  'j2-coord-location',
  'j2-coord-translate',
  'j2-topic-coord',
  'j2-system-concept',
  'j2-system-substitution',
  'j2-system-elimination',
  'j2-system-application',
  'j2-system-triple',
  'j2-topic-system',
  'j2-inequality-concept',
  'j2-inequality-property',
  'j2-linear-inequality',
  'j2-inequality-system',
  'j2-topic-inequality',
  'j2-survey',
  'j2-histogram',
  'j2-topic-data'
] as const

const GRADE = 'g7s2'

/** 专题交互动画：每个小节至少挂 1 个专属实验台；能多角度演示的再挂第 2 个 */
const LAB_ANIMS: Record<string, AnimDef> = {
  'lines-intersect': { component: LinesLab, props: { initialTab: 'intersect', only: ['intersect'], title: '对顶角与邻补角' } },
  'lines-perpendicular': { component: LinesLab, props: { initialTab: 'perpendicular', only: ['perpendicular'], title: '垂直与垂线段最短' } },
  'lines-three': { component: LinesLab, props: { initialTab: 'three', only: ['three'], title: '三线八角' } },
  'lines-parallel-concept': { component: LinesLab, props: { initialTab: 'concept', only: ['concept'], title: '平行公理与推论' } },
  'lines-parallel-judge': { component: LinesLab, props: { initialTab: 'judge', only: ['judge'], title: '平行线的判定' } },
  'lines-parallel-property': { component: LinesLab, props: { initialTab: 'property', only: ['property'], title: '平行线的性质' } },
  'lines-proposition': { component: LinesLab, props: { initialTab: 'proposition', only: ['proposition'], title: '命题与反例' } },
  'lines-translation': { component: LinesLab, props: { initialTab: 'translation', only: ['translation'], title: '平移的方向与距离' } },
  'lines-inflection': { component: LinesLab, props: { initialTab: 'inflection', only: ['inflection'], title: '平行线拐点模型' } },
  'real-square-root': { component: RealLab, props: { initialTab: 'square', only: ['square'], title: '平方根与正方形面积' } },
  'real-cube-root': { component: RealLab, props: { initialTab: 'cube', only: ['cube'], title: '立方根与正方体体积' } },
  'real-number': { component: RealLab, props: { initialTab: 'real', only: ['real'], title: '实数与数轴' } },
  'real-estimate': { component: RealLab, props: { initialTab: 'estimate', only: ['estimate'], title: '无理数估算' } },
  'coord-concept': { component: CoordinateLab, props: { initialTab: 'concept', only: ['concept'], title: '平面直角坐标系与象限' } },
  'coord-figure': { component: CoordinateLab, props: { initialTab: 'figure', only: ['figure'], title: '坐标与图形面积' } },
  'coord-location': { component: CoordinateLab, props: { initialTab: 'location', only: ['location'], title: '用坐标表示地理位置' } },
  'coord-translate': { component: CoordinateLab, props: { initialTab: 'translate', only: ['translate'], title: '坐标表示平移' } },
  'coord-topic': { component: CoordinateLab, props: { initialTab: 'topic', only: ['topic'], title: '坐标面积与规律探究' } },
  'system-concept': { component: SystemLab, props: { initialTab: 'concept', only: ['concept'], title: '二元一次方程与解' } },
  'system-substitute': { component: SystemLab, props: { initialTab: 'substitute', only: ['substitute'], title: '代入消元法' } },
  'system-eliminate': { component: SystemLab, props: { initialTab: 'eliminate', only: ['eliminate'], title: '加减消元法' } },
  'system-application': { component: SystemLab, props: { initialTab: 'application', only: ['application'], title: '实际问题与方程组' } },
  'system-triple': { component: SystemLab, props: { initialTab: 'triple', only: ['triple'], title: '三元一次方程组消元' } },
  'system-topic': { component: SystemLab, props: { initialTab: 'topic', only: ['topic'], title: '含参方程组与整体消元' } },
  'inequality-concept': { component: InequalityLab, props: { initialTab: 'concept', only: ['concept'], title: '不等式及其解集' } },
  'inequality-property': { component: InequalityLab, props: { initialTab: 'property', only: ['property'], title: '不等式的性质' } },
  'inequality-linear': { component: InequalityLab, props: { initialTab: 'linear', only: ['linear'], title: '解一元一次不等式' } },
  'inequality-system': { component: InequalityLab, props: { initialTab: 'system', only: ['system'], title: '一元一次不等式组' } },
  'inequality-topic': { component: InequalityLab, props: { initialTab: 'topic', only: ['topic'], title: '含参不等式与方案设计' } },
  'data-survey': { component: DataLab, props: { initialTab: 'survey', only: ['survey'], title: '统计调查与频率' } },
  'data-histogram': { component: DataLab, props: { initialTab: 'histogram', only: ['histogram'], title: '频数分布直方图' } },
  'data-chart': { component: DataLab, props: { initialTab: 'chart', only: ['chart'], title: '统计图的选择与读取' } }
}

const lessonLabs: Record<string, string[]> = {
  'j2-lines-intersect': ['lines-intersect'],
  'j2-perpendicular': ['lines-perpendicular'],
  'j2-three-lines': ['lines-three'],
  'j2-parallel-concept': ['lines-parallel-concept'],
  'j2-parallel-judge': ['lines-parallel-judge', 'lines-three'],
  'j2-parallel-property': ['lines-parallel-property', 'lines-three'],
  'j2-proposition': ['lines-proposition'],
  'j2-translation': ['lines-translation'],
  'j2-topic-parallel': ['lines-inflection', 'lines-parallel-property'],
  'j2-square-root': ['real-square-root'],
  'j2-cube-root': ['real-cube-root'],
  'j2-real-number': ['real-number', 'real-estimate'],
  'j2-topic-real': ['real-estimate', 'real-number'],
  'j2-coord-concept': ['coord-concept'],
  'j2-coord-figure': ['coord-figure', 'coord-concept'],
  'j2-coord-location': ['coord-location'],
  'j2-coord-translate': ['coord-translate'],
  'j2-topic-coord': ['coord-topic', 'coord-figure'],
  'j2-system-concept': ['system-concept'],
  'j2-system-substitution': ['system-substitute', 'system-concept'],
  'j2-system-elimination': ['system-eliminate', 'system-substitute'],
  'j2-system-application': ['system-application', 'system-eliminate'],
  'j2-system-triple': ['system-triple'],
  'j2-topic-system': ['system-topic', 'system-eliminate'],
  'j2-inequality-concept': ['inequality-concept'],
  'j2-inequality-property': ['inequality-property'],
  'j2-linear-inequality': ['inequality-linear', 'inequality-concept'],
  'j2-inequality-system': ['inequality-system', 'inequality-linear'],
  'j2-topic-inequality': ['inequality-topic', 'inequality-system'],
  'j2-survey': ['data-survey'],
  'j2-histogram': ['data-histogram'],
  'j2-topic-data': ['data-chart', 'data-histogram']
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

export const juniorMath2: Subject = {
  id: 'junior-math-2',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#f97316',
  description:
    '人教版七年级下册：相交线与平行线、实数、平面直角坐标系、二元一次方程组、不等式与不等式组、数据的收集整理与描述',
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
