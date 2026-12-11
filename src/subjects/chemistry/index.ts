import { defineAsyncComponent } from 'vue'
import type { Subject } from '../../core/types'
import { chapters } from './content'
import { reactions } from './reactions'
import { exercises } from './exercises'
import { mindmaps } from './mindmaps'

const chaptersWithMindmap = chapters.map((c) =>
  mindmaps[c.id] ? { ...c, mindmap: mindmaps[c.id] } : c
)

const ReactionPlayer = defineAsyncComponent(() => import('./anim/ReactionPlayer.vue'))
const ColorChange = defineAsyncComponent(() => import('./anim/ColorChange.vue'))
const IronTriangle = defineAsyncComponent(() => import('./anim/IronTriangle.vue'))

export const chemistry: Subject = {
  id: 'chemistry',
  name: '化学',
  short: '化',
  icon: '🧪',
  color: '#3b82f6',
  description: '必修第一册：物质变化、钠和氯、铁、元素周期律',
  chapters: chaptersWithMindmap,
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
    }
  },
  exercises
}
