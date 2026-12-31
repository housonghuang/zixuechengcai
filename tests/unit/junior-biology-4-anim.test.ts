import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import AsexualLab from '../../src/subjects/junior-biology-4/anim/AsexualLab.vue'
import SexualLab from '../../src/subjects/junior-biology-4/anim/SexualLab.vue'
import GeneTraitLab from '../../src/subjects/junior-biology-4/anim/GeneTraitLab.vue'
import GenePassLab from '../../src/subjects/junior-biology-4/anim/GenePassLab.vue'
import DominanceLab from '../../src/subjects/junior-biology-4/anim/DominanceLab.vue'
import SexDetermLab from '../../src/subjects/junior-biology-4/anim/SexDetermLab.vue'
import VariationLab from '../../src/subjects/junior-biology-4/anim/VariationLab.vue'
import OriginLab from '../../src/subjects/junior-biology-4/anim/OriginLab.vue'
import EvidenceLab from '../../src/subjects/junior-biology-4/anim/EvidenceLab.vue'
import NaturalSelectionLab from '../../src/subjects/junior-biology-4/anim/NaturalSelectionLab.vue'
import HumanOriginLab from '../../src/subjects/junior-biology-4/anim/HumanOriginLab.vue'
import BiodiversityLab from '../../src/subjects/junior-biology-4/anim/BiodiversityLab.vue'
import HarmonyLab from '../../src/subjects/junior-biology-4/anim/HarmonyLab.vue'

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
  ['AsexualLab', AsexualLab],
  ['SexualLab', SexualLab],
  ['GeneTraitLab', GeneTraitLab],
  ['GenePassLab', GenePassLab],
  ['DominanceLab', DominanceLab],
  ['SexDetermLab', SexDetermLab],
  ['VariationLab', VariationLab],
  ['OriginLab', OriginLab],
  ['EvidenceLab', EvidenceLab],
  ['NaturalSelectionLab', NaturalSelectionLab],
  ['HumanOriginLab', HumanOriginLab],
  ['BiodiversityLab', BiodiversityLab],
  ['HarmonyLab', HarmonyLab]
]

const PLAYBACK_FILES = [
  'AsexualLab.vue',
  'SexualLab.vue',
  'GeneTraitLab.vue',
  'GenePassLab.vue',
  'DominanceLab.vue',
  'SexDetermLab.vue',
  'VariationLab.vue',
  'OriginLab.vue',
  'EvidenceLab.vue',
  'NaturalSelectionLab.vue',
  'HumanOriginLab.vue'
]

const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-biology-4/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('八年级下生物动画组件', () => {
  it('13 个课程动画均可挂载，渲染 SVG、按钮并可点击交互', async () => {
    expect(components).toHaveLength(13)
    const titles = new Set<string>()
    for (const [name, component] of components) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.jb4-player'), name).toBeTruthy()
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
    const css = fs.readFileSync(path.join(ANIM_DIR, 'junior-biology-4.css'), 'utf8')
    expect(css).toContain('--jb4-bg: #0f172a')
    expect(css).toContain('--jb4-bg: #f8fafc')
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue') && f !== 'JuniorBio4Coach.vue')
    expect(files).toHaveLength(13)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      const style = src.split('<style scoped>')[1]?.split('</style>')[0] ?? ''
      expect(style, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
      expect(style, file).not.toMatch(/\brgba?\s*\(/)
      const template = src.split('<template>')[1]?.split('</template>')[0] ?? ''
      expect(template, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
      expect(template, file).not.toMatch(/\brgba?\s*\(/)
      for (const m of src.matchAll(/(?<![:\w-])(?:fill|stroke)="([^"]+)"/g)) {
        const value = m[1].trim()
        expect(value, `${file} 未使用主题变量：${value}`).toContain('var(--jb4-')
        expect(value, `${file} 含硬编码色值：${value}`).not.toMatch(
          /#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsl?a?\s*\(|'(?:white|black|red|blue|green|yellow|orange|purple|gray|grey|pink|cyan)'/
        )
      }
      for (const m of src.matchAll(/:\s*(?:fill|stroke)="([^"]+)"/g)) {
        const binding = m[1].trim()
        expect(binding, `${file} 动态配色应使用主题变量`).not.toMatch(
          /#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsl?a?\s*\(|'(?:white|black|red|blue|green|yellow|orange|purple|gray|grey|pink|cyan)'/
        )
      }
    }
  })

  it('所有动画组件符合根元素、SVG、无定时器规范，播放动画接入统一倍速', () => {
    const files = fs.readdirSync(ANIM_DIR).filter((f) => f.endsWith('.vue'))
    expect(files).toHaveLength(14)
    for (const file of files) {
      const src = fs.readFileSync(path.join(ANIM_DIR, file), 'utf8')
      if (file === 'JuniorBio4Coach.vue') {
        expect(src, file).toContain('jb4-coach')
      } else {
        expect(src, file).toContain('class="player jb4-player"')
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

  it('AsexualLab 支持无性生殖方式切换、播放、倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(AsexualLab)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '播放').click()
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

  it('NaturalSelectionLab 支持实例与环境切换、播放与倍速，卸载后清理 rAF', async () => {
    const { el, unmount } = await mountApp(NaturalSelectionLab)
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
