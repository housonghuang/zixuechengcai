import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesCoach } from './exercisesCoach'
import { exercisesCoachMore } from './exercisesCoachMore'
import { exercisesExtra } from './exercisesExtra'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'
import { chaptersEm } from './contentEm'
import { emExercises } from './emExercises'
import { emUnitExercises } from './emUnitExercises'
import { emMindmaps } from './emMindmaps'
import { emLessonMindmaps } from './emLessonMindmaps'
import { emLessonTags, emChapterTags } from './emTags'

const ProjectileLab = defineAsyncComponent(() => import('./anim/ProjectileLab.vue'))
const CircularLab = defineAsyncComponent(() => import('./anim/CircularLab.vue'))
const GravitationLab = defineAsyncComponent(() => import('./anim/GravitationLab.vue'))
const EnergyLab = defineAsyncComponent(() => import('./anim/EnergyLab.vue'))
const ProjectileCoach = defineAsyncComponent(() => import('./anim/ProjectileCoach.vue'))
const CircularCoach = defineAsyncComponent(() => import('./anim/CircularCoach.vue'))
const GravitationCoach = defineAsyncComponent(() => import('./anim/GravitationCoach.vue'))
const EnergyCoach = defineAsyncComponent(() => import('./anim/EnergyCoach.vue'))
const EmLab = defineAsyncComponent(() => import('./anim/EmLab.vue'))
const EmCoach = defineAsyncComponent(() => import('./anim/EmCoach.vue'))

const GRADE = 'g1s2'

function withTags(e: Exercise, fallback: string[]): Exercise {
  return { ...e, tags: [...new Set([...(e.tags ?? []), ...(fallback ?? [])])] }
}

const allChapters = chapters
const allMindmaps = { ...mindmaps, ...emMindmaps }
const allLessonMindmaps = { ...lessonMindmaps, ...emLessonMindmaps }
const allUnitExercises = { ...unitExercises, ...emUnitExercises }
const allLessonTags = { ...lessonTags, ...emLessonTags }
const allChapterTags = { ...chapterTags, ...emChapterTags }

const chaptersWithExtras = allChapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: allMindmaps[c.id],
  exercises: allUnitExercises[c.id]?.map((e) => withTags(e, allChapterTags[c.id] ?? [])),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: allLessonMindmaps[l.id]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesCoach, exercisesCoachMore, exercisesExtra, emExercises]) {
  for (const [key, list] of Object.entries(source)) {
    allExercises[key] = [...(allExercises[key] ?? []), ...list]
  }
}
for (const [lessonId, list] of Object.entries(allExercises)) {
  allExercises[lessonId] = list.map((e) => withTags(e, allLessonTags[lessonId] ?? []))
}

const anims: Record<string, AnimDef> = {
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
      props: { initialTab: 'curve', only: ['curve', 'curve-2'] }
    },
    'projectile-coach-compose': {
      component: ProjectileCoach,
      props: { initialTab: 'compose', only: ['compose', 'rope', 'compose-kind'] }
    },
    'projectile-coach-experiment': {
      component: ProjectileCoach,
      props: { initialTab: 'experiment', only: ['experiment', 'experiment-2'] }
    },
    'projectile-coach-basic': {
      component: ProjectileCoach,
      props: { initialTab: 'basic', only: ['basic', 'basic-2', 'basic-3'] }
    },
    'projectile-coach-comprehensive': {
      component: ProjectileCoach,
      props: { initialTab: 'incline', only: ['incline', 'perp', 'critical', 'image', 'classify'] }
    },
    'circular-coach-transmission': {
      component: CircularCoach,
      props: { initialTab: 'transmission', only: ['transmission', 'basic', 'bike'] }
    },
    'circular-coach-force': {
      component: CircularCoach,
      props: { initialTab: 'force', only: ['force', 'disc-force', 'funnel'] }
    },
    'circular-coach-accel': {
      component: CircularCoach,
      props: { initialTab: 'accel', only: ['accel', 'accel-image'] }
    },
    'circular-coach-life': {
      component: CircularCoach,
      props: { initialTab: 'car', only: ['vertical', 'car', 'train', 'bridge'] }
    },
    'circular-coach-comprehensive': {
      component: CircularCoach,
      props: { initialTab: 'horizontal', only: ['horizontal', 'comprehensive', 'connect', 'vertical-comp'] }
    },
    'gravitation-coach-kepler': {
      component: GravitationCoach,
      props: { initialTab: 'kepler', only: ['kepler', 'kepler-area'] }
    },
    'gravitation-coach-law': {
      component: GravitationCoach,
      props: { initialTab: 'law', only: ['law', 'law-patch', 'law-rotation'] }
    },
    'gravitation-coach-mass': {
      component: GravitationCoach,
      props: { initialTab: 'weigh', only: ['weigh', 'mass', 'density'] }
    },
    'gravitation-coach-space': {
      component: GravitationCoach,
      props: { initialTab: 'launch', only: ['launch', 'cosmic', 'geostationary', 'transfer'] }
    },
    'gravitation-coach-relativity': {
      component: GravitationCoach,
      props: { initialTab: 'relativity', only: ['relativity', 'relativity-2'] }
    },
    'gravitation-coach-comprehensive': {
      component: GravitationCoach,
      props: { initialTab: 'binary', only: ['binary', 'binary-calc', 'chase', 'compare'] }
    },
    'energy-coach-work': {
      component: EnergyCoach,
      props: { initialTab: 'work', only: ['work', 'work-2', 'power', 'power-2'] }
    },
    'energy-coach-potential': {
      component: EnergyCoach,
      props: { initialTab: 'potential', only: ['potential', 'potential-2', 'potential-3'] }
    },
    'energy-coach-kinetic': {
      component: EnergyCoach,
      props: { initialTab: 'kinetic', only: ['kinetic', 'kinetic-2', 'curve-work'] }
    },
    'energy-coach-conservation': {
      component: EnergyCoach,
      props: { initialTab: 'conservation', only: ['conservation', 'conservation-2', 'conservation-3'] }
    },
    'energy-coach-experiment': {
      component: EnergyCoach,
      props: { initialTab: 'experiment', only: ['experiment', 'experiment-2', 'experiment-3'] }
    },
    'energy-coach-comprehensive': {
      component: EnergyCoach,
      props: { initialTab: 'relation', only: ['relation', 'relation-2', 'relation-3'] }
    }
}

for (const chapter of chaptersEm) {
  for (const lesson of chapter.lessons) {
    anims[`${lesson.id}-demo`] = { component: EmLab, props: { lessonId: lesson.id } }
    anims[`${lesson.id}-coach`] = { component: EmCoach, props: { lessonId: lesson.id } }
  }
}

export const physics2: Subject = {
  id: 'physics-2',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '必修第二册、第三册：抛体运动、圆周运动、万有引力与宇宙航行、机械能守恒定律、静电场、电路、电磁感应初步',
  chapters: chaptersWithExtras,
  anims,
  exercises: allExercises
}
