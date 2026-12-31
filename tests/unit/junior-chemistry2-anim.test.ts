import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import MetalLab from '../../src/subjects/junior-chemistry-2/anim/MetalLab.vue'
import MetalPropsLab from '../../src/subjects/junior-chemistry-2/anim/MetalPropsLab.vue'
import MetalResLab from '../../src/subjects/junior-chemistry-2/anim/MetalResLab.vue'
import SolutionLab from '../../src/subjects/junior-chemistry-2/anim/SolutionLab.vue'
import SolubilityLab from '../../src/subjects/junior-chemistry-2/anim/SolubilityLab.vue'
import ConcentrationLab from '../../src/subjects/junior-chemistry-2/anim/ConcentrationLab.vue'
import PhLab from '../../src/subjects/junior-chemistry-2/anim/PhLab.vue'
import AcidBaseLab from '../../src/subjects/junior-chemistry-2/anim/AcidBaseLab.vue'
import SaltLab from '../../src/subjects/junior-chemistry-2/anim/SaltLab.vue'
import HealthLab from '../../src/subjects/junior-chemistry-2/anim/HealthLab.vue'
import SustainLab from '../../src/subjects/junior-chemistry-2/anim/SustainLab.vue'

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
  ['MetalLab', MetalLab],
  ['MetalPropsLab', MetalPropsLab],
  ['MetalResLab', MetalResLab],
  ['SolutionLab', SolutionLab],
  ['SolubilityLab', SolubilityLab],
  ['ConcentrationLab', ConcentrationLab],
  ['PhLab', PhLab],
  ['AcidBaseLab', AcidBaseLab],
  ['SaltLab', SaltLab],
  ['HealthLab', HealthLab],
  ['SustainLab', SustainLab]
]

const LAB_FILES = [
  'MetalLab.vue',
  'MetalPropsLab.vue',
  'MetalResLab.vue',
  'SolutionLab.vue',
  'SolubilityLab.vue',
  'ConcentrationLab.vue',
  'PhLab.vue',
  'AcidBaseLab.vue',
  'SaltLab.vue',
  'HealthLab.vue',
  'SustainLab.vue'
]

const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-chemistry-2/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('九年级下册化学专属交互动画', () => {
  it('11 个实验台均可挂载，渲染 SVG 与交互按钮，标题互不重复', async () => {
    expect(labs).toHaveLength(11)
    const titles = new Set<string>()
    for (const [name, component] of labs) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.jc9d-lab'), name).toBeTruthy()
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
      expect(src, `${name} 应使用主题变量`).toContain('var(--jc9d-')
      expect(src, `${name} 不应使用 setInterval`).not.toContain('setInterval')
      expect(src, `${name} 不应包含高考`).not.toContain('高考')
      expect(src, `${name} 不应硬编码颜色`).not.toMatch(/#[0-9a-fA-F]{3,6}\b|rgb\(/)
    }
  })

  it('播放中的实验台按倍速推进，卸载后无残留 rAF', async () => {
    const { el, unmount } = await mountApp(MetalPropsLab)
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
    const css = fs.readFileSync(path.join(ANIM_DIR, 'junior-chemistry2.css'), 'utf8')
    expect(css).toContain('--jc9d-bg: #0f172a')
    expect(css).toContain('--jc9d-bg: #f8fafc')
    expect(css).toContain('.app-root.theme-light .player.jc9d-lab')
    expect(css).toContain('.player.jc9d-coach .lc-diagram-body')
    expect(css).toContain('.player.jc9d-coach .coach-figure')
    const common = fs.readFileSync(path.join(process.cwd(), 'src/theme-light.css'), 'utf8')
    expect(common).not.toContain('.player.jc9d-lab')
  })
})
