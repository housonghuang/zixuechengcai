import { defineAsyncComponent } from 'vue'
import type { Subject } from '../../core/types'
import { chapters } from './content'
import { reactions } from './reactions'
import { exercises } from './exercises'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'

const ReactionPlayer = defineAsyncComponent(() => import('./anim/ReactionPlayer.vue'))
const ColorChange = defineAsyncComponent(() => import('./anim/ColorChange.vue'))
const IronTriangle = defineAsyncComponent(() => import('./anim/IronTriangle.vue'))
const TyndallEffect = defineAsyncComponent(() => import('./anim/TyndallEffect.vue'))
const SodiumWater = defineAsyncComponent(() => import('./anim/SodiumWater.vue'))
const ChlorinePrep = defineAsyncComponent(() => import('./anim/ChlorinePrep.vue'))
const SolutionPrep = defineAsyncComponent(() => import('./anim/SolutionPrep.vue'))
const PeriodicTrend = defineAsyncComponent(() => import('./anim/PeriodicTrend.vue'))

/** 不写在 content.ts 里的附加动画，按 lessonId 挂载 */
const extraAnims: Record<string, string[]> = {
  classification: ['tyndall'],
  sodium: ['sodium-water'],
  chlorine: ['chlorine-prep'],
  'solution-prep': ['solution-prep'],
  'periodic-law': ['periodic-trend']
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  mindmap: mindmaps[c.id],
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [...(l.anims ?? []), ...(extraAnims[l.id] ?? [])]
  }))
}))

export const chemistry: Subject = {
  id: 'chemistry',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#3b82f6',
  description: '必修第一册：物质变化、钠和氯、铁、元素周期律',
  chapters: chaptersWithExtras,
  anims: {
    'electron-transfer': {
      component: ReactionPlayer,
      props: { reaction: reactions.feCu }
    },
    'color-change': {
      component: ColorChange
    },
    'iron-triangle': {
      component: IronTriangle
    },
    tyndall: {
      component: TyndallEffect
    },
    'sodium-water': {
      component: SodiumWater
    },
    'chlorine-prep': {
      component: ChlorinePrep
    },
    'solution-prep': {
      component: SolutionPrep
    },
    'periodic-trend': {
      component: PeriodicTrend
    }
  },
  exercises
}
