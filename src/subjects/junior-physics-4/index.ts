import { defineAsyncComponent, type Component } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps, lessonMindmaps, lessonTags, chapterTags } from './tags'
import {
  exercises,
  exercisesMore,
  exercisesHard,
  exercisesCoach,
  exercisesComprehensive
} from './exercises'
import { unitExercises } from './unitExercises'
import { coachLessonIds } from './coachData'

const ForceLab = defineAsyncComponent(() => import('./anim/ForceLab.vue'))
const MotionForceLab = defineAsyncComponent(() => import('./anim/MotionForceLab.vue'))
const PressureLab = defineAsyncComponent(() => import('./anim/PressureLab.vue'))
const BuoyancyLab = defineAsyncComponent(() => import('./anim/BuoyancyLab.vue'))
const WorkEnergyLab = defineAsyncComponent(() => import('./anim/WorkEnergyLab.vue'))
const SimpleMachineLab = defineAsyncComponent(() => import('./anim/SimpleMachineLab.vue'))
const LessonCoach = defineAsyncComponent(() => import('./anim/LessonCoach.vue'))
const TopicCoach = defineAsyncComponent(() => import('./anim/TopicCoach.vue'))

const GRADE = 'g8s2'
const TOPIC_LESSONS = new Set([
  'p8-force-topic',
  'p8-motion-force-topic',
  'p8-pressure-topic',
  'p8-buoyancy-topic',
  'p8-work-energy-topic',
  'p8-simple-machine-topic'
])

type LabMode =
  | 'force' | 'elastic' | 'gravity' | 'force-topic'
  | 'newton-first' | 'balance' | 'friction' | 'motion-force-topic'
  | 'pressure' | 'liquid-pressure' | 'atmosphere' | 'fluid-pressure' | 'pressure-topic'
  | 'buoyancy' | 'archimedes' | 'float-sink' | 'buoyancy-topic'
  | 'work' | 'power' | 'energy' | 'energy-conversion' | 'work-energy-topic'
  | 'lever' | 'pulley' | 'mechanical-efficiency' | 'simple-machine-topic'

interface LabConfig {
  component: Component
  mode: LabMode
  title: string
}

const LAB_CONFIG: Record<string, LabConfig> = {
  'p8-force': { component: ForceLab, mode: 'force', title: '力 · 作用效果与三要素' },
  'p8-elastic': { component: ForceLab, mode: 'elastic', title: '弹力 · 弹簧伸长量与拉力' },
  'p8-gravity': { component: ForceLab, mode: 'gravity', title: '重力 · G=mg 与 G-m 图像' },
  'p8-force-topic': { component: ForceLab, mode: 'force-topic', title: '力的示意图与相互作用综合实验台' },

  'p8-newton-first': { component: MotionForceLab, mode: 'newton-first', title: '牛顿第一定律 · 斜面小车实验' },
  'p8-balance': { component: MotionForceLab, mode: 'balance', title: '二力平衡 · 平衡条件' },
  'p8-friction': { component: MotionForceLab, mode: 'friction', title: '摩擦力 · 压力与粗糙程度' },
  'p8-motion-force-topic': { component: MotionForceLab, mode: 'motion-force-topic', title: '力与运动综合实验台 · 测滑动摩擦力' },

  'p8-pressure': { component: PressureLab, mode: 'pressure', title: '压强 · 压力作用效果' },
  'p8-liquid-pressure': { component: PressureLab, mode: 'liquid-pressure', title: '液体的压强 · p=ρgh' },
  'p8-atmosphere': { component: PressureLab, mode: 'atmosphere', title: '大气压强 · 托里拆利实验' },
  'p8-fluid-pressure': { component: PressureLab, mode: 'fluid-pressure', title: '流体压强与流速 · 机翼升力' },
  'p8-pressure-topic': { component: PressureLab, mode: 'pressure-topic', title: '压强综合计算与实验 · 容器底压力' },

  'p8-buoyancy': { component: BuoyancyLab, mode: 'buoyancy', title: '浮力 · 称重法测浮力' },
  'p8-archimedes': { component: BuoyancyLab, mode: 'archimedes', title: '阿基米德原理 · 溢水杯实验' },
  'p8-float-sink': { component: BuoyancyLab, mode: 'float-sink', title: '物体的浮沉条件 · 密度比较' },
  'p8-buoyancy-topic': { component: BuoyancyLab, mode: 'buoyancy-topic', title: '浮力综合计算与实验 · 轮船与密度计' },

  'p8-work': { component: WorkEnergyLab, mode: 'work', title: '功 · 做功的两个必要因素' },
  'p8-power': { component: WorkEnergyLab, mode: 'power', title: '功率 · P=W/t' },
  'p8-energy': { component: WorkEnergyLab, mode: 'energy', title: '动能和势能 · 影响因素' },
  'p8-energy-conversion': { component: WorkEnergyLab, mode: 'energy-conversion', title: '机械能及其转化 · 轨道小球' },
  'p8-work-energy-topic': { component: WorkEnergyLab, mode: 'work-energy-topic', title: '功和机械能综合实验台 · P=Fv' },

  'p8-lever': { component: SimpleMachineLab, mode: 'lever', title: '杠杆 · 平衡条件 F₁l₁=F₂l₂' },
  'p8-pulley': { component: SimpleMachineLab, mode: 'pulley', title: '滑轮 · 定滑轮动滑轮与滑轮组' },
  'p8-mechanical-efficiency': { component: SimpleMachineLab, mode: 'mechanical-efficiency', title: '机械效率 · η=W有/W总' },
  'p8-simple-machine-topic': { component: SimpleMachineLab, mode: 'simple-machine-topic', title: '简单机械综合与机械效率实验台' }
}

const labAnims: Record<string, AnimDef> = {}
for (const [lessonId, cfg] of Object.entries(LAB_CONFIG)) {
  labAnims[`${lessonId}-lab`] = {
    component: cfg.component,
    props: { mode: cfg.mode, title: cfg.title }
  }
}

const coachAnims: Record<string, AnimDef> = {}
for (const lessonId of coachLessonIds) {
  if (TOPIC_LESSONS.has(lessonId)) {
    coachAnims[`${lessonId}-coach`] = {
      component: TopicCoach,
      props: { lessonId, title: '专题精讲' }
    }
  } else {
    coachAnims[`${lessonId}-coach`] = {
      component: LessonCoach,
      props: { lessonId, title: '例题精讲' }
    }
  }
}

function withTags(e: Exercise, fallback: string[]): Exercise {
  return { ...e, tags: [...new Set([...(e.tags ?? []), ...(fallback ?? [])])] }
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: mindmaps[c.id],
  exercises: unitExercises[c.id]?.map((e) => withTags(e, chapterTags[c.id] ?? [])),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [`${l.id}-lab`, `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const part of [exercises, exercisesMore, exercisesHard, exercisesComprehensive, exercisesCoach]) {
  for (const [key, list] of Object.entries(part)) {
    allExercises[key] = [...(allExercises[key] ?? []), ...list]
  }
}
for (const [lessonId, list] of Object.entries(allExercises)) {
  allExercises[lessonId] = list.map((e) => withTags(e, lessonTags[lessonId] ?? []))
}

export const juniorPhysics4: Subject = {
  id: 'junior-physics-4',
  name: '物理',
  short: '物理',
  icon: '⚙️',
  color: '#6366f1',
  description: '八年级下册：力、运动和力、压强、浮力、功和机械能、简单机械',
  chapters: chaptersWithExtras,
  anims: { ...labAnims, ...coachAnims },
  exercises: allExercises
}
