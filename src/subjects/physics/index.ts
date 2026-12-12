import { defineAsyncComponent } from 'vue'
import type { Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { unitExercises } from './unitExercises'

const MotionGraph = defineAsyncComponent(() => import('./anim/MotionGraph.vue'))
const FreeFall = defineAsyncComponent(() => import('./anim/FreeFall.vue'))
const ForceComposition = defineAsyncComponent(() => import('./anim/ForceComposition.vue'))
const ElevatorWeight = defineAsyncComponent(() => import('./anim/ElevatorWeight.vue'))

const GRADE = 'g1s1'

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: mindmaps[c.id],
  exercises: unitExercises[c.id],
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id]
  }))
}))

const allExercises: Record<string, Exercise[]> = { ...exercises }

export const physics: Subject = {
  id: 'physics',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '必修第一册：运动的描述、匀变速直线运动、相互作用、牛顿运动定律',
  chapters: chaptersWithExtras,
  anims: {
    'motion-graph': { component: MotionGraph },
    'free-fall': { component: FreeFall },
    'force-composition': { component: ForceComposition },
    'elevator-weight': { component: ElevatorWeight }
  },
  exercises: allExercises
}
