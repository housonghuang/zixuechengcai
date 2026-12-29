import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import ObserveLab from '../../src/subjects/junior-biology/anim/ObserveLab.vue'
import FeaturesLab from '../../src/subjects/junior-biology/anim/FeaturesLab.vue'
import MicroscopeLab from '../../src/subjects/junior-biology/anim/MicroscopeLab.vue'
import PlantCellLab from '../../src/subjects/junior-biology/anim/PlantCellLab.vue'
import AnimalCellLab from '../../src/subjects/junior-biology/anim/AnimalCellLab.vue'
import CellLifeLab from '../../src/subjects/junior-biology/anim/CellLifeLab.vue'
import DivisionLab from '../../src/subjects/junior-biology/anim/DivisionLab.vue'
import AnimalLevelsLab from '../../src/subjects/junior-biology/anim/AnimalLevelsLab.vue'
import PlantLevelsLab from '../../src/subjects/junior-biology/anim/PlantLevelsLab.vue'
import UnicellularLab from '../../src/subjects/junior-biology/anim/UnicellularLab.vue'
import AlgaeLab from '../../src/subjects/junior-biology/anim/AlgaeLab.vue'
import SeedPlantsLab from '../../src/subjects/junior-biology/anim/SeedPlantsLab.vue'
import InvertebratesLab from '../../src/subjects/junior-biology/anim/InvertebratesLab.vue'
import VertebratesLab from '../../src/subjects/junior-biology/anim/VertebratesLab.vue'
import MicrobeDistributionLab from '../../src/subjects/junior-biology/anim/MicrobeDistributionLab.vue'
import BacteriaLab from '../../src/subjects/junior-biology/anim/BacteriaLab.vue'
import FungiLab from '../../src/subjects/junior-biology/anim/FungiLab.vue'
import VirusesLab from '../../src/subjects/junior-biology/anim/VirusesLab.vue'
import ClassifyLab from '../../src/subjects/junior-biology/anim/ClassifyLab.vue'
import TaxonomyLab from '../../src/subjects/junior-biology/anim/TaxonomyLab.vue'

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
  ['ObserveLab', ObserveLab],
  ['FeaturesLab', FeaturesLab],
  ['MicroscopeLab', MicroscopeLab],
  ['PlantCellLab', PlantCellLab],
  ['AnimalCellLab', AnimalCellLab],
  ['CellLifeLab', CellLifeLab],
  ['DivisionLab', DivisionLab],
  ['AnimalLevelsLab', AnimalLevelsLab],
  ['PlantLevelsLab', PlantLevelsLab],
  ['UnicellularLab', UnicellularLab],
  ['AlgaeLab', AlgaeLab],
  ['SeedPlantsLab', SeedPlantsLab],
  ['InvertebratesLab', InvertebratesLab],
  ['VertebratesLab', VertebratesLab],
  ['MicrobeDistributionLab', MicrobeDistributionLab],
  ['BacteriaLab', BacteriaLab],
  ['FungiLab', FungiLab],
  ['VirusesLab', VirusesLab],
  ['ClassifyLab', ClassifyLab],
  ['TaxonomyLab', TaxonomyLab]
]

const PLAYBACK_FILES = [
  'MicroscopeLab.vue',
  'DivisionLab.vue',
  'CellLifeLab.vue',
  'UnicellularLab.vue',
  'BacteriaLab.vue',
  'FungiLab.vue',
  'VirusesLab.vue'
]

const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-biology/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('七年级上生物动画组件', () => {
  it('20 个课程动画均可挂载，渲染 SVG、按钮并可点击交互', async () => {
    expect(components).toHaveLength(20)
    const titles = new Set<string>()
    for (const [name, component] of components) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.jb-player'), name).toBeTruthy()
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

  it('20 个动画组件中深色/高亮配色在浅色主题均有覆盖', () => {
    const lightCss = fs.readFileSync(path.join(ANIM_DIR, 'junior-biology.css'), 'utf8')
    const unsafe = /#(?:0b1220|0f172a|1e293b|172554|422006|14532d|164e63|1e3a8a|312e81|0e2a3a|78350f|7c2d12|67e8f9|93c5fd|fbbf24|4ade80|fb923c|a78bfa|fb7185|f472b6)\b/i
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue') && f !== 'JuniorBioCoach.vue')
    expect(files).toHaveLength(20)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      const style = src.split('<style scoped>')[1]?.split('</style>')[0] ?? ''
      for (const m of style.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        const sel = m[1].trim()
        if (sel.startsWith('@') || !unsafe.test(m[2])) continue
        for (const part of sel.split(',')) {
          const s = part.trim()
          expect(lightCss, `${file} 缺少浅色覆盖：${s}`).toContain(s)
        }
      }
    }
  })

  it('所有动画组件符合根元素、SVG、无定时器规范，播放动画接入统一倍速', () => {
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue'))
    expect(files).toHaveLength(21)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      if (file === 'JuniorBioCoach.vue') {
        expect(src, file).toContain('jb-coach')
      } else {
        expect(src, file).toContain('class="player jb-player"')
        expect(src, file).toContain('role="img"')
      }
      expect(src, file).not.toMatch(/window\.setInterval|window\.setTimeout|setInterval\(|setTimeout\(/)
    }
    for (const file of PLAYBACK_FILES) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      expect(src, file).toContain('PlaybackSpeedControl')
      expect(src, file).toContain('scalePlaybackDelta')
      expect(src, file).toContain('requestAnimationFrame')
      expect(src, file).toContain('cancelAnimationFrame')
      expect(src, file).toContain('onBeforeUnmount')
    }
  })

  it('MicroscopeLab 支持放大倍数切换、自动演示倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(MicroscopeLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.textContent).toContain('100×（10× × 10×）')
    findButton(el, '高倍镜').click()
    await nextTick()
    expect(el.textContent).toContain('400×')
    findButton(el, '低倍镜').click()
    await nextTick()

    findButton(el, '自动演示').click()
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
    findButton(el, '暂停演示').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('DivisionLab 支持播放分裂过程、倍速切换与暂停重置', async () => {
    const { el, unmount } = await mountApp(DivisionLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '播放分裂过程').click()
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
    findButton(el, '重置').click()
    await nextTick()
    findButton(el, '播放分裂过程').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('BacteriaLab 支持形态切换、分裂与芽孢播放及倍速', async () => {
    const { el, unmount } = await mountApp(BacteriaLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '播放分裂与芽孢').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 25; i++) {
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
