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

const MotionLab = defineAsyncComponent(() => import('./anim/MotionLab.vue'))
const AcousticsLab = defineAsyncComponent(() => import('./anim/AcousticsLab.vue'))
const ThermalLab = defineAsyncComponent(() => import('./anim/ThermalLab.vue'))
const OpticsLab = defineAsyncComponent(() => import('./anim/OpticsLab.vue'))
const LensLab = defineAsyncComponent(() => import('./anim/LensLab.vue'))
const DensityLab = defineAsyncComponent(() => import('./anim/DensityLab.vue'))
const LessonCoach = defineAsyncComponent(() => import('./anim/LessonCoach.vue'))
const TopicCoach = defineAsyncComponent(() => import('./anim/TopicCoach.vue'))

const GRADE = 'g8s1'
const TOPIC_LESSONS = new Set([
  'p8-motion-topic',
  'p8-sound-topic',
  'p8-thermal-topic',
  'p8-optics-topic',
  'p8-lens-topic',
  'p8-density-topic'
])

type LabMode =
  | 'length-time' | 'motion-desc' | 'speed' | 'avg-speed' | 'motion-topic'
  | 'sound-produce' | 'sound-features' | 'sound-use' | 'noise' | 'sound-topic'
  | 'temperature' | 'melting' | 'vaporization' | 'sublimation' | 'thermal-topic'
  | 'light-straight' | 'reflection' | 'plane-mirror' | 'refraction' | 'dispersion' | 'optics-topic'
  | 'lens' | 'lens-life' | 'convex-rules' | 'eyes-glasses' | 'microscope' | 'lens-topic'
  | 'mass' | 'density' | 'measure-density' | 'density-life' | 'density-topic'

interface LabConfig {
  component: Component
  mode: LabMode
  title: string
}

const LAB_CONFIG: Record<string, LabConfig> = {
  'p8-length-time': { component: MotionLab, mode: 'length-time', title: '长度和时间的测量 · 刻度尺与停表' },
  'p8-motion-desc': { component: MotionLab, mode: 'motion-desc', title: '运动的描述 · 参照物与相对运动' },
  'p8-speed': { component: MotionLab, mode: 'speed', title: '运动的快慢 · 限速与速度计算' },
  'p8-avg-speed': { component: MotionLab, mode: 'avg-speed', title: '测量平均速度 · 斜面实验' },
  'p8-motion-topic': { component: MotionLab, mode: 'motion-topic', title: '速度图像与测量综合实验台' },

  'p8-sound-produce': { component: AcousticsLab, mode: 'sound-produce', title: '声音的产生与传播 · 音叉振动' },
  'p8-sound-features': { component: AcousticsLab, mode: 'sound-features', title: '声音的特性 · 波形与频率' },
  'p8-sound-use': { component: AcousticsLab, mode: 'sound-use', title: '声的利用 · 回声测距' },
  'p8-noise': { component: AcousticsLab, mode: 'noise', title: '噪声的危害和控制 · 声级计' },
  'p8-sound-topic': { component: AcousticsLab, mode: 'sound-topic', title: '声现象实验与中考题型实验台' },

  'p8-temperature': { component: ThermalLab, mode: 'temperature', title: '温度 · 温度计读数' },
  'p8-melting': { component: ThermalLab, mode: 'melting', title: '熔化和凝固 · 晶体与非晶体图像' },
  'p8-vaporization': { component: ThermalLab, mode: 'vaporization', title: '汽化和液化 · 水的沸腾' },
  'p8-sublimation': { component: ThermalLab, mode: 'sublimation', title: '升华和凝华 · 碘升华实验' },
  'p8-thermal-topic': { component: ThermalLab, mode: 'thermal-topic', title: '物态变化图像与实验 · 六种物态变化' },

  'p8-light-straight': { component: OpticsLab, mode: 'light-straight', title: '光的直线传播 · 小孔成像' },
  'p8-reflection': { component: OpticsLab, mode: 'reflection', title: '光的反射 · 反射定律光路' },
  'p8-plane-mirror': { component: OpticsLab, mode: 'plane-mirror', title: '平面镜成像 · 对称与等距' },
  'p8-refraction': { component: OpticsLab, mode: 'refraction', title: '光的折射 · 空气到水或玻璃' },
  'p8-dispersion': { component: OpticsLab, mode: 'dispersion', title: '光的色散 · 三棱镜与七色光' },
  'p8-optics-topic': { component: OpticsLab, mode: 'optics-topic', title: '光现象作图与探究 · 反射与折射' },

  'p8-lens': { component: LensLab, mode: 'lens', title: '透镜 · 会聚与发散' },
  'p8-lens-life': { component: LensLab, mode: 'lens-life', title: '生活中的透镜 · 照相机投影仪放大镜' },
  'p8-convex-rules': { component: LensLab, mode: 'convex-rules', title: '凸透镜成像的规律 · 物距与像距' },
  'p8-eyes-glasses': { component: LensLab, mode: 'eyes-glasses', title: '眼睛和眼镜 · 近视远视矫正' },
  'p8-microscope': { component: LensLab, mode: 'microscope', title: '显微镜和望远镜 · 两次成像' },
  'p8-lens-topic': { component: LensLab, mode: 'lens-topic', title: '凸透镜成像实验与动态分析实验台' },

  'p8-mass': { component: DensityLab, mode: 'mass', title: '质量 · 托盘天平读数' },
  'p8-density': { component: DensityLab, mode: 'density', title: '密度 · 质量体积与材料' },
  'p8-measure-density': { component: DensityLab, mode: 'measure-density', title: '测量物质的密度 · 剩余法' },
  'p8-density-life': { component: DensityLab, mode: 'density-life', title: '密度与社会生活 · 浮沉与热胀冷缩' },
  'p8-density-topic': { component: DensityLab, mode: 'density-topic', title: '密度测量与中考计算实验台' }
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

export const juniorPhysics3: Subject = {
  id: 'junior-physics-3',
  name: '物理',
  short: '物理',
  icon: '🔭',
  color: '#0ea5e9',
  description: '八年级上册：机械运动、声现象、物态变化、光现象、透镜及其应用、质量与密度',
  chapters: chaptersWithExtras,
  anims: { ...labAnims, ...coachAnims },
  exercises: allExercises
}
