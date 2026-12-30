import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import GerminationLab from '../../src/subjects/junior-biology-2/anim/GerminationLab.vue'
import GrowthLab from '../../src/subjects/junior-biology-2/anim/GrowthLab.vue'
import FloweringLab from '../../src/subjects/junior-biology-2/anim/FloweringLab.vue'
import WaterLab from '../../src/subjects/junior-biology-2/anim/WaterLab.vue'
import PhotosynthesisLab from '../../src/subjects/junior-biology-2/anim/PhotosynthesisLab.vue'
import RespirationLab from '../../src/subjects/junior-biology-2/anim/RespirationLab.vue'
import PlantRoleLab from '../../src/subjects/junior-biology-2/anim/PlantRoleLab.vue'
import ReproductionLab from '../../src/subjects/junior-biology-2/anim/ReproductionLab.vue'
import PubertyLab from '../../src/subjects/junior-biology-2/anim/PubertyLab.vue'
import NutrientsLab from '../../src/subjects/junior-biology-2/anim/NutrientsLab.vue'
import DigestionLab from '../../src/subjects/junior-biology-2/anim/DigestionLab.vue'
import DietLab from '../../src/subjects/junior-biology-2/anim/DietLab.vue'
import AirwayLab from '../../src/subjects/junior-biology-2/anim/AirwayLab.vue'
import LungExchangeLab from '../../src/subjects/junior-biology-2/anim/LungExchangeLab.vue'
import BloodLab from '../../src/subjects/junior-biology-2/anim/BloodLab.vue'
import VesselsLab from '../../src/subjects/junior-biology-2/anim/VesselsLab.vue'
import HeartLab from '../../src/subjects/junior-biology-2/anim/HeartLab.vue'
import ExcretionLab from '../../src/subjects/junior-biology-2/anim/ExcretionLab.vue'

let frames: Map<number, FrameRequestCallback>
let nextFrameId: number

function installRaf() {
  frames = new Map()
  nextFrameId = 0
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    nextFrameId += 1
    frames.set(nextFrameId, cb)
    return nextFrameId
  })
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    frames.delete(id)
  })
}

function flushFrame(now: number) {
  const pending = [...frames.values()]
  frames.clear()
  for (const cb of pending) cb(now)
}

function findButton(el: Element, text: string): HTMLButtonElement {
  const buttons = [...el.querySelectorAll('button')]
  const btn =
    buttons.find((b) => b.textContent?.trim() === text) ??
    buttons.find((b) => b.textContent?.trim().includes(text))
  if (!btn) throw new Error(`未找到按钮：${text}`)
  return btn as HTMLButtonElement
}

function speedTexts(el: Element) {
  return [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
}

async function mountApp(component: Component) {
  const el = document.createElement('div')
  el.className = 'app-root theme-light'
  document.body.appendChild(el)
  const app = createApp(component)
  app.mount(el)
  await nextTick()
  return {
    el,
    async unmount() {
      app.unmount()
      el.remove()
      await nextTick()
    }
  }
}

const components: Array<[string, Component]> = [
  ['GerminationLab', GerminationLab],
  ['GrowthLab', GrowthLab],
  ['FloweringLab', FloweringLab],
  ['WaterLab', WaterLab],
  ['PhotosynthesisLab', PhotosynthesisLab],
  ['RespirationLab', RespirationLab],
  ['PlantRoleLab', PlantRoleLab],
  ['ReproductionLab', ReproductionLab],
  ['PubertyLab', PubertyLab],
  ['NutrientsLab', NutrientsLab],
  ['DigestionLab', DigestionLab],
  ['DietLab', DietLab],
  ['AirwayLab', AirwayLab],
  ['LungExchangeLab', LungExchangeLab],
  ['BloodLab', BloodLab],
  ['VesselsLab', VesselsLab],
  ['HeartLab', HeartLab],
  ['ExcretionLab', ExcretionLab]
]

const PLAYBACK_FILES = [
  'GerminationLab.vue',
  'PhotosynthesisLab.vue',
  'RespirationLab.vue',
  'ReproductionLab.vue',
  'DigestionLab.vue',
  'AirwayLab.vue',
  'LungExchangeLab.vue',
  'HeartLab.vue',
  'ExcretionLab.vue'
]

const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-biology-2/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('七年级下生物动画组件', () => {
  it('18 个课程动画均可挂载，渲染 SVG、按钮并可点击交互', async () => {
    expect(components).toHaveLength(18)
    const titles = new Set<string>()
    for (const [name, component] of components) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.jb2-player'), name).toBeTruthy()
      expect(el.querySelectorAll('svg[role="img"]').length, name).toBeGreaterThan(0)
      const title = el.querySelector('.title')?.textContent?.trim() ?? ''
      expect(title.length, name).toBeGreaterThan(0)
      expect(titles.has(title), `标题重复：${title}`).toBe(false)
      titles.add(title)
      const buttons = [...el.querySelectorAll('button')] as HTMLButtonElement[]
      expect(buttons.length, name).toBeGreaterThan(1)
      for (const btn of buttons) {
        btn.click()
        await nextTick()
      }
      await unmount()
      expect(frames.size, `${name} 卸载后应清理 rAF`).toBe(0)
    }
  })

  it('所有动画仅使用主题变量着色，浅色主题无硬编码深色块', () => {
    const css = fs.readFileSync(path.join(ANIM_DIR, 'junior-biology-2.css'), 'utf8')
    expect(css).toContain('--jb2-bg: #0f172a')
    expect(css).toContain('--jb2-bg: #f8fafc')
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue') && f !== 'JuniorBio2Coach.vue')
    expect(files).toHaveLength(18)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      const style = src.split('<style scoped>')[1]?.split('</style>')[0] ?? ''
      expect(style, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
      expect(style, file).not.toMatch(/\brgba?\s*\(/)
      const template = src.split('<template>')[1]?.split('</template>')[0] ?? ''
      expect(template, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
      expect(template, file).not.toMatch(/\brgba?\s*\(/)
      for (const m of src.matchAll(/(?:fill|stroke)="([^"]+)"/g)) {
        const value = m[1].trim()
        expect(value, `${file} 未使用主题变量：${value}`).toContain('var(--jb2-')
        expect(value, `${file} 含硬编码色值：${value}`).not.toMatch(
          /#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsl?a?\s*\(|'(?:white|black|red|blue|green|yellow|orange|purple|gray|grey|pink|cyan)'/
        )
      }
    }
  })

  it('所有动画组件符合根元素、SVG、无定时器规范，播放动画接入统一倍速', () => {
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue'))
    expect(files).toHaveLength(19)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      if (file === 'JuniorBio2Coach.vue') {
        expect(src, file).toContain('jb2-coach')
      } else {
        expect(src, file).toContain('class="player jb2-player"')
        expect(src, file).toContain('role="img"')
      }
      expect(src, file).not.toMatch(/window\.setInterval|window\.setTimeout|setInterval\(|setTimeout\(/)
    }
    expect(PLAYBACK_FILES.length).toBeGreaterThanOrEqual(5)
    for (const file of PLAYBACK_FILES) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      expect(src, file).toContain('PlaybackSpeedControl')
      expect(src, file).toContain('scalePlaybackDelta')
      expect(src, file).toContain('requestAnimationFrame')
      expect(src, file).toContain('cancelAnimationFrame')
      expect(src, file).toContain('onBeforeUnmount')
    }
  })

  it('GerminationLab 支持条件切换、播放萌发过程、倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(GerminationLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const play = findButton(el, '播放')
    play.click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    expect(findButton(el, '2×').classList.contains('on')).toBe(true)
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('HeartLab 支持循环切换、播放与倍速，卸载后清理 rAF', async () => {
    const { el, unmount } = await mountApp(HeartLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})
