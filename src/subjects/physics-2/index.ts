import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesCoach } from './exercisesCoach'
import { exercisesExtra } from './exercisesExtra'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const ProjectileLab = defineAsyncComponent(() => import('./anim/ProjectileLab.vue'))
const CircularLab = defineAsyncComponent(() => import('./anim/CircularLab.vue'))
const GravitationLab = defineAsyncComponent(() => import('./anim/GravitationLab.vue'))
const EnergyLab = defineAsyncComponent(() => import('./anim/EnergyLab.vue'))
const ProjectileCoach = defineAsyncComponent(() => import('./anim/ProjectileCoach.vue'))
const CircularCoach = defineAsyncComponent(() => import('./anim/CircularCoach.vue'))
const GravitationCoach = defineAsyncComponent(() => import('./anim/GravitationCoach.vue'))
const EnergyCoach = defineAsyncComponent(() => import('./anim/EnergyCoach.vue'))

const GRADE = 'g1s2'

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
    mindmap: lessonMindmaps[l.id]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesCoach, exercisesExtra]) {
  for (const [key, list] of Object.entries(source)) {
    allExercises[key] = [...(allExercises[key] ?? []), ...list]
  }
}
for (const [lessonId, list] of Object.entries(allExercises)) {
  allExercises[lessonId] = list.map((e) => withTags(e, lessonTags[lessonId] ?? []))
}

export const physics2: Subject = {
  id: 'physics-2',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '必修第二册：抛体运动、圆周运动、万有引力与宇宙航行、机械能守恒定律',
  chapters: chaptersWithExtras,
  anims: {
    'curve-motion-demo': { component: ProjectileLab, props: { initialMode: 'curve' } },
    'motion-composition-demo': { component: ProjectileLab, props: { initialMode: 'compose' } },
    'projectile-experiment-demo': { component: ProjectileLab, props: { initialMode: 'experiment' } },
    'projectile-motion-demo': { component: ProjectileLab, props: { initialMode: 'projectile' } },
    'projectile-incline-demo': { component: ProjectileLab, props: { initialMode: 'incline' } },
    'circular-motion-demo': { component: CircularLab, props: { initialMode: 'basic' } },
    'centripetal-force-demo': { component: CircularLab, props: { initialMode: 'force' } },
    'centripetal-acceleration-demo': { component: CircularLab, props: { initialMode: 'accel' } },
    'circular-applications-demo': { component: CircularLab, props: { initialMode: 'applications' } },
    'circular-critical-demo': { component: CircularLab, props: { initialMode: 'critical' } },
    'planet-motion-demo': { component: GravitationLab, props: { initialMode: 'planets' } },
    'gravitation-demo': { component: GravitationLab, props: { initialMode: 'law' } },
    'gravitation-achievements-demo': { component: GravitationLab, props: { initialMode: 'achievements' } },
    'spaceflight-demo': { component: GravitationLab, props: { initialMode: 'spaceflight' } },
    'relativity-demo': { component: GravitationLab, props: { initialMode: 'relativity' } },
    'gravitation-binary-demo': { component: GravitationLab, props: { initialMode: 'binary' } },
    'work-power-demo': { component: EnergyLab, props: { initialMode: 'work' } },
    'gravitational-potential-demo': { component: EnergyLab, props: { initialMode: 'potential' } },
    'kinetic-energy-demo': { component: EnergyLab, props: { initialMode: 'kinetic' } },
    'mechanical-energy-demo': { component: EnergyLab, props: { initialMode: 'conservation' } },
    'mechanical-energy-experiment-demo': { component: EnergyLab, props: { initialMode: 'experiment' } },
    'energy-relation-demo': { component: EnergyLab, props: { initialMode: 'relation' } },
    'projectile-coach-curve': {
      component: ProjectileCoach,
      props: { initialTab: 'curve', only: ['curve'] }
    },
    'projectile-coach-compose': {
      component: ProjectileCoach,
      props: { initialTab: 'compose', only: ['compose', 'rope'] }
    },
    'projectile-coach-experiment': {
      component: ProjectileCoach,
      props: { initialTab: 'experiment', only: ['experiment'] }
    },
    'projectile-coach-basic': {
      component: ProjectileCoach,
      props: { initialTab: 'basic', only: ['basic'] }
    },
    'projectile-coach-comprehensive': {
      component: ProjectileCoach,
      props: { initialTab: 'incline', only: ['incline', 'critical', 'image'] }
    },
    'circular-coach-transmission': {
      component: CircularCoach,
      props: { initialTab: 'transmission', only: ['transmission', 'basic'] }
    },
    'circular-coach-force': {
      component: CircularCoach,
      props: { initialTab: 'force', only: ['force'] }
    },
    'circular-coach-accel': {
      component: CircularCoach,
      props: { initialTab: 'accel', only: ['accel'] }
    },
    'circular-coach-life': {
      component: CircularCoach,
      props: { initialTab: 'car', only: ['vertical', 'car'] }
    },
    'circular-coach-comprehensive': {
      component: CircularCoach,
      props: { initialTab: 'horizontal', only: ['horizontal', 'comprehensive'] }
    },
    'gravitation-coach-kepler': {
      component: GravitationCoach,
      props: { initialTab: 'kepler', only: ['kepler'] }
    },
    'gravitation-coach-law': {
      component: GravitationCoach,
      props: { initialTab: 'law', only: ['law'] }
    },
    'gravitation-coach-mass': {
      component: GravitationCoach,
      props: { initialTab: 'weigh', only: ['weigh', 'mass'] }
    },
    'gravitation-coach-space': {
      component: GravitationCoach,
      props: { initialTab: 'launch', only: ['launch', 'geostationary'] }
    },
    'gravitation-coach-relativity': {
      component: GravitationCoach,
      props: { initialTab: 'relativity', only: ['relativity'] }
    },
    'gravitation-coach-comprehensive': {
      component: GravitationCoach,
      props: { initialTab: 'binary', only: ['binary', 'geostationary'] }
    },
    'energy-coach-work': {
      component: EnergyCoach,
      props: { initialTab: 'work', only: ['work', 'power'] }
    },
    'energy-coach-potential': {
      component: EnergyCoach,
      props: { initialTab: 'potential', only: ['potential'] }
    },
    'energy-coach-kinetic': {
      component: EnergyCoach,
      props: { initialTab: 'kinetic', only: ['kinetic', 'curve-work'] }
    },
    'energy-coach-conservation': {
      component: EnergyCoach,
      props: { initialTab: 'conservation', only: ['conservation'] }
    },
    'energy-coach-experiment': {
      component: EnergyCoach,
      props: { initialTab: 'experiment', only: ['experiment'] }
    },
    'energy-coach-comprehensive': {
      component: EnergyCoach,
      props: { initialTab: 'relation', only: ['relation'] }
    }
  },
  exercises: allExercises
}
