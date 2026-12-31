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

const PhysicsLab = defineAsyncComponent(() => import('./anim/PhysicsLab.vue'))
const LessonCoach = defineAsyncComponent(() => import('./anim/LessonCoach.vue'))
const TopicCoach = defineAsyncComponent(() => import('./anim/TopicCoach.vue'))

const GRADE = 'g9s1'
const GRADE_IDS = ['g9s1', 'g9s2']
const TOPIC_LESSONS = new Set([
  'p9-internal-topic',
  'p9-heat-use-topic',
  'p9-circuit-topic',
  'p9-voltage-resistance-topic',
  'p9-ohm-topic',
  'p9-power-topic',
  'p9-life-electric-topic',
  'p9-magnet-topic',
  'p9-info-topic',
  'p9-energy-topic'
])

type LabMode =
  | 'molecular-heat' | 'specific-heat' | 'internal-topic'
  | 'heat-engine' | 'energy-conservation' | 'heat-use-topic'
  | 'charge-current' | 'series-parallel' | 'circuit-topic'
  | 'voltage' | 'resistance-rheostat' | 'voltage-resistance-topic'
  | 'ohm-law' | 'measure-resistance' | 'ohm-topic'
  | 'electric-power' | 'joule-law' | 'power-topic'
  | 'home-circuit' | 'safety-electric' | 'life-electric-topic'
  | 'magnetism' | 'electromagnetic' | 'magnet-topic'
  | 'phone-wave' | 'broadcast-info' | 'info-topic'
  | 'energy' | 'solar-sustain' | 'energy-topic'

interface LabConfig {
  component: Component
  mode: LabMode
  title: string
}

const LAB_CONFIG: Record<string, LabConfig> = {
  'p9-molecular-heat': { component: PhysicsLab, mode: 'molecular-heat', title: '分子热运动 · 扩散与内能' },
  'p9-specific-heat': { component: PhysicsLab, mode: 'specific-heat', title: '比热容 · 吸热计算' },
  'p9-internal-topic': { component: PhysicsLab, mode: 'internal-topic', title: '内能与热量综合实验台' },

  'p9-heat-engine': { component: PhysicsLab, mode: 'heat-engine', title: '热机 · 四冲程与飞轮转速' },
  'p9-energy-conservation': { component: PhysicsLab, mode: 'energy-conservation', title: '能量守恒 · 转化与损失' },
  'p9-heat-use-topic': { component: PhysicsLab, mode: 'heat-use-topic', title: '热机效率与能量流向实验台' },

  'p9-charge-current': { component: PhysicsLab, mode: 'charge-current', title: '两种电荷与电流 · 电荷量计算' },
  'p9-series-parallel': { component: PhysicsLab, mode: 'series-parallel', title: '串联与并联 · 电流规律' },
  'p9-circuit-topic': { component: PhysicsLab, mode: 'circuit-topic', title: '电路识别与电流规律实验台' },

  'p9-voltage': { component: PhysicsLab, mode: 'voltage', title: '电压与电压表 · 串并联电压' },
  'p9-resistance-rheostat': { component: PhysicsLab, mode: 'resistance-rheostat', title: '电阻与滑动变阻器 · 动态电路' },
  'p9-voltage-resistance-topic': { component: PhysicsLab, mode: 'voltage-resistance-topic', title: '电压电阻与变阻器实验台' },

  'p9-ohm-law': { component: PhysicsLab, mode: 'ohm-law', title: '欧姆定律 · 电流与电压电阻关系' },
  'p9-measure-resistance': { component: PhysicsLab, mode: 'measure-resistance', title: '伏安法测电阻 · 串并联电阻' },
  'p9-ohm-topic': { component: PhysicsLab, mode: 'ohm-topic', title: '欧姆定律动态电路与综合计算实验台' },

  'p9-electric-power': { component: PhysicsLab, mode: 'electric-power', title: '电功与电功率 · 额定与实际功率' },
  'p9-joule-law': { component: PhysicsLab, mode: 'joule-law', title: '焦耳定律 · 电热与效率' },
  'p9-power-topic': { component: PhysicsLab, mode: 'power-topic', title: '电功率极值与多状态计算实验台' },

  'p9-home-circuit': { component: PhysicsLab, mode: 'home-circuit', title: '家庭电路 · 火线零线与三孔插座' },
  'p9-safety-electric': { component: PhysicsLab, mode: 'safety-electric', title: '安全用电 · 电流过大与触电' },
  'p9-life-electric-topic': { component: PhysicsLab, mode: 'life-electric-topic', title: '家庭电路故障与安全用电实验台' },

  'p9-magnetism': { component: PhysicsLab, mode: 'magnetism', title: '磁现象 · 磁场与安培定则' },
  'p9-electromagnetic': { component: PhysicsLab, mode: 'electromagnetic', title: '电磁铁与电磁感应 · 电动机发电机' },
  'p9-magnet-topic': { component: PhysicsLab, mode: 'magnet-topic', title: '电与磁作图与实验探究实验台' },

  'p9-phone-wave': { component: PhysicsLab, mode: 'phone-wave', title: '现代顺风耳电话 · 电磁波与波速' },
  'p9-broadcast-info': { component: PhysicsLab, mode: 'broadcast-info', title: '广播通信 · 卫星与光纤通信' },
  'p9-info-topic': { component: PhysicsLab, mode: 'info-topic', title: '电磁波与信息传递计算实验台' },

  'p9-energy': { component: PhysicsLab, mode: 'energy', title: '能源分类 · 核能与化石能源' },
  'p9-solar-sustain': { component: PhysicsLab, mode: 'solar-sustain', title: '太阳能与可持续发展 · 能量效率' },
  'p9-energy-topic': { component: PhysicsLab, mode: 'energy-topic', title: '能源与可持续发展综合实验台' }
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
  gradeIds: GRADE_IDS,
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

export const juniorPhysics5: Subject = {
  id: 'junior-physics-5',
  name: '物理',
  short: '物理',
  icon: '🔭',
  color: '#0ea5e9',
  description: '九年级全一册：内能、内能的利用、电流和电路、电压电阻、欧姆定律、电功率、生活用电、电与磁、信息的传递、能源与可持续发展',
  chapters: chaptersWithExtras,
  anims: { ...labAnims, ...coachAnims },
  exercises: allExercises
}
