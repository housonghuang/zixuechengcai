import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import IntroLab from '../../src/subjects/junior-chemistry/anim/IntroLab.vue'
import ChangeLab from '../../src/subjects/junior-chemistry/anim/ChangeLab.vue'
import ExperimentLab from '../../src/subjects/junior-chemistry/anim/ExperimentLab.vue'
import AirLab from '../../src/subjects/junior-chemistry/anim/AirLab.vue'
import OxygenLab from '../../src/subjects/junior-chemistry/anim/OxygenLab.vue'
import OxygenPrepLab from '../../src/subjects/junior-chemistry/anim/OxygenPrepLab.vue'
import MoleculeLab from '../../src/subjects/junior-chemistry/anim/MoleculeLab.vue'
import AtomLab from '../../src/subjects/junior-chemistry/anim/AtomLab.vue'
import ElementLab from '../../src/subjects/junior-chemistry/anim/ElementLab.vue'
import WaterResLab from '../../src/subjects/junior-chemistry/anim/WaterResLab.vue'
import WaterCompLab from '../../src/subjects/junior-chemistry/anim/WaterCompLab.vue'
import FormulaLab from '../../src/subjects/junior-chemistry/anim/FormulaLab.vue'
import MassLab from '../../src/subjects/junior-chemistry/anim/MassLab.vue'
import EquationLab from '../../src/subjects/junior-chemistry/anim/EquationLab.vue'
import CarbonLab from '../../src/subjects/junior-chemistry/anim/CarbonLab.vue'
import CarbonOxideLab from '../../src/subjects/junior-chemistry/anim/CarbonOxideLab.vue'
import Co2PrepLab from '../../src/subjects/junior-chemistry/anim/Co2PrepLab.vue'
import CombustionLab from '../../src/subjects/junior-chemistry/anim/CombustionLab.vue'
import FossilLab from '../../src/subjects/junior-chemistry/anim/FossilLab.vue'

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

const labs: Array<[string, Component]> = [
  ['IntroLab', IntroLab],
  ['ChangeLab', ChangeLab],
  ['ExperimentLab', ExperimentLab],
  ['AirLab', AirLab],
  ['OxygenLab', OxygenLab],
  ['OxygenPrepLab', OxygenPrepLab],
  ['MoleculeLab', MoleculeLab],
  ['AtomLab', AtomLab],
  ['ElementLab', ElementLab],
  ['WaterResLab', WaterResLab],
  ['WaterCompLab', WaterCompLab],
  ['FormulaLab', FormulaLab],
  ['MassLab', MassLab],
  ['EquationLab', EquationLab],
  ['CarbonLab', CarbonLab],
  ['CarbonOxideLab', CarbonOxideLab],
  ['Co2PrepLab', Co2PrepLab],
  ['CombustionLab', CombustionLab],
  ['FossilLab', FossilLab]
]

const LAB_FILES = [
  'IntroLab.vue',
  'ChangeLab.vue',
  'ExperimentLab.vue',
  'AirLab.vue',
  'OxygenLab.vue',
  'OxygenPrepLab.vue',
  'MoleculeLab.vue',
  'AtomLab.vue',
  'ElementLab.vue',
  'WaterResLab.vue',
  'WaterCompLab.vue',
  'FormulaLab.vue',
  'MassLab.vue',
  'EquationLab.vue',
  'CarbonLab.vue',
  'CarbonOxideLab.vue',
  'Co2PrepLab.vue',
  'CombustionLab.vue',
  'FossilLab.vue'
]

const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-chemistry/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('九年级上册化学专属交互动画', () => {
  it('19 个实验台均可挂载，渲染 SVG 与交互按钮，标题互不重复', async () => {
    expect(labs).toHaveLength(19)
    const titles = new Set<string>()
    for (const [name, component] of labs) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.jc9-lab'), name).toBeTruthy()
      expect(el.querySelectorAll('svg').length, name).toBeGreaterThan(0)
      const title = el.querySelector('.title')?.textContent?.trim() ?? ''
      expect(title.length, name).toBeGreaterThan(2)
      expect(titles.has(title), `重复标题：${title}`).toBe(false)
      titles.add(title)
      const buttons = [...el.querySelectorAll('.picks button')] as HTMLButtonElement[]
      expect(buttons.length, name).toBeGreaterThan(0)
      buttons[0].click()
      await nextTick()
      await unmount()
    }
  })

  it('所有实验台均接入统一倍速控件与 rAF 清理', () => {
    for (const name of LAB_FILES) {
      const src = fs.readFileSync(path.join(ANIM_DIR, name), 'utf8')
      expect(src, `${name} 应包含 PlaybackSpeedControl`).toContain('PlaybackSpeedControl')
      expect(src, `${name} 应包含 scalePlaybackDelta`).toContain('scalePlaybackDelta')
      expect(src, `${name} 应包含 onBeforeUnmount`).toContain('onBeforeUnmount')
      expect(src, `${name} 应使用主题变量`).toContain('var(--jc9-')
      expect(src, `${name} 不应使用 setInterval`).not.toContain('setInterval')
      expect(src, `${name} 不应包含高考`).not.toContain('高考')
    }
  })

  it('播放中的实验台按倍速推进，卸载后无残留 rAF', async () => {
    const { el, unmount } = await mountApp(CarbonOxideLab)
    const play = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('播放'))
    expect(play).toBeTruthy()
    play!.click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const speed = [...el.querySelectorAll('.speed-buttons button')].find((b) =>
      b.textContent?.includes('0.2×')
    )
    expect(speed).toBeTruthy()
    speed!.click()
    await nextTick()
    flushFrame(100)
    flushFrame(150)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('CSS 提供深浅主题变量与专属覆盖，不修改公共样式', () => {
    const css = fs.readFileSync(path.join(ANIM_DIR, 'junior-chemistry.css'), 'utf8')
    expect(css).toContain('--jc9-bg: #0f172a')
    expect(css).toContain('--jc9-bg: #f8fafc')
    expect(css).toContain('.app-root.theme-light .player.jc9-lab')
    expect(css).toContain('.player.jc9-coach .lc-diagram-body')
    expect(css).toContain('.player.jc9-coach .coach-figure')
    const common = fs.readFileSync(path.join(process.cwd(), 'src/theme-light.css'), 'utf8')
    expect(common).not.toContain('.player.jc9-lab')
  })
})
