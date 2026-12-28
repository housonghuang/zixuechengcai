import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import MendelLab from '../../src/subjects/biology-2/anim/MendelLab.vue'
import MeiosisLab from '../../src/subjects/biology-2/anim/MeiosisLab.vue'
import GenesChromosomes from '../../src/subjects/biology-2/anim/GenesChromosomes.vue'
import SexLinked from '../../src/subjects/biology-2/anim/SexLinked.vue'
import DnaEvidence from '../../src/subjects/biology-2/anim/DnaEvidence.vue'
import DnaStructure from '../../src/subjects/biology-2/anim/DnaStructure.vue'
import DnaReplication from '../../src/subjects/biology-2/anim/DnaReplication.vue'
import GeneFragment from '../../src/subjects/biology-2/anim/GeneFragment.vue'
import GeneExpression from '../../src/subjects/biology-2/anim/GeneExpression.vue'
import GeneTrait from '../../src/subjects/biology-2/anim/GeneTrait.vue'
import GeneMutation from '../../src/subjects/biology-2/anim/GeneMutation.vue'
import ChromosomeVariation from '../../src/subjects/biology-2/anim/ChromosomeVariation.vue'
import GeneticDisease from '../../src/subjects/biology-2/anim/GeneticDisease.vue'
import EvolutionEvidence from '../../src/subjects/biology-2/anim/EvolutionEvidence.vue'
import NaturalSelectionLab from '../../src/subjects/biology-2/anim/NaturalSelectionLab.vue'
import GeneFrequencyLab from '../../src/subjects/biology-2/anim/GeneFrequencyLab.vue'
import Coevolution from '../../src/subjects/biology-2/anim/Coevolution.vue'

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

function findButtonStartingWith(el: Element, prefix: string): HTMLButtonElement {
  const btn = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith(prefix))
  if (!btn) throw new Error(`未找到按钮前缀：${prefix}`)
  return btn as HTMLButtonElement
}

function speedTexts(el: Element) {
  return [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
}

async function mountApp(component: Component, props: Record<string, unknown> = {}) {
  const el = document.createElement('div')
  el.className = 'app-root theme-light'
  document.body.appendChild(el)
  const app = createApp(component, props)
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
  ['MendelLab', MendelLab],
  ['MeiosisLab', MeiosisLab],
  ['GenesChromosomes', GenesChromosomes],
  ['SexLinked', SexLinked],
  ['DnaEvidence', DnaEvidence],
  ['DnaStructure', DnaStructure],
  ['DnaReplication', DnaReplication],
  ['GeneFragment', GeneFragment],
  ['GeneExpression', GeneExpression],
  ['GeneTrait', GeneTrait],
  ['GeneMutation', GeneMutation],
  ['ChromosomeVariation', ChromosomeVariation],
  ['GeneticDisease', GeneticDisease],
  ['EvolutionEvidence', EvolutionEvidence],
  ['NaturalSelectionLab', NaturalSelectionLab],
  ['GeneFrequencyLab', GeneFrequencyLab],
  ['Coevolution', Coevolution]
]

const PLAYBACK_FILES = [
  'MendelLab.vue',
  'MeiosisLab.vue',
  'DnaReplication.vue',
  'GeneExpression.vue',
  'NaturalSelectionLab.vue',
  'GeneFrequencyLab.vue'
]

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高一下生物动画组件', () => {
  it('17 个课程动画均可挂载，渲染 SVG 与按钮并可点击交互', async () => {
    expect(components).toHaveLength(17)
    for (const [name, component] of components) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.player.bio2-player'), name).toBeTruthy()
      expect(el.querySelectorAll('svg[role="img"]').length, name).toBeGreaterThan(0)
      const buttons = [...el.querySelectorAll('button')] as HTMLButtonElement[]
      expect(buttons.length, name).toBeGreaterThan(0)
      for (const btn of buttons) {
        btn.click()
        await nextTick()
      }
      await unmount()
      expect(frames.size, `${name} 卸载后应清理 rAF`).toBe(0)
    }
  })

  it('可播放动画接入 PlaybackSpeedControl、统一倍速与 rAF 清理，且不含定时器', () => {
    const dir = path.join(process.cwd(), 'src/subjects/biology-2/anim')
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.vue'))) {
      const src = fs.readFileSync(path.join(dir, file), 'utf8')
      if (file === 'BioCoach.vue') {
        expect(src, file).toContain('bio2-coach')
      } else {
        expect(src, file).toContain('class="player bio2-player"')
      }
      if (file !== 'BioCoach.vue') expect(src, file).toContain('role="img"')
      expect(src, file).not.toMatch(/window\.setInterval|window\.setTimeout|setInterval\(|setTimeout\(/)
    }
    for (const file of PLAYBACK_FILES) {
      const src = fs.readFileSync(path.join(dir, file), 'utf8')
      expect(src, file).toContain('PlaybackSpeedControl')
      expect(src, file).toContain('scalePlaybackDelta')
      expect(src, file).toContain('requestAnimationFrame')
      expect(src, file).toContain('cancelAnimationFrame')
      expect(src, file).toContain('onBeforeUnmount')
    }
  })

  it('MendelLab 支持一对/两对相对性状切换、自动演示倍速与 rAF 清理', async () => {
    const { el, unmount } = await mountApp(MendelLab, { initialMode: 'one' })
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.textContent).toContain('Dd')
    expect(el.textContent).toContain('已展示 4 / 4 种组合')

    findButton(el, '两对相对性状').click()
    await nextTick()
    expect(el.textContent).toContain('YyRr')
    findButton(el, '一对相对性状').click()
    await nextTick()

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.textContent).toContain('已展示 4 / 4 种组合')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(el.textContent).toContain('已展示 4 / 4 种组合')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('MeiosisLab 自动演示切换时期，支持暂停、重置、精卵切换与卸载清理', async () => {
    const { el, unmount } = await mountApp(MeiosisLab)
    const stageName = () => el.querySelector('.name-row b')?.textContent ?? ''
    expect(stageName()).toBe('分裂间期')
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 25; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(stageName()).toBe('减Ⅰ前期')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(stageName()).toBe('分裂间期')
    findButton(el, '卵细胞形成').click()
    await nextTick()
    expect(el.textContent).toContain('卵细胞形成（不均等分裂）')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('DnaReplication 支持阶段切换、离心世代切换、自动演示倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(DnaReplication)
    const phaseName = () => el.querySelector('.phase-desc b')?.textContent ?? ''
    expect(phaseName()).toBe('解旋')
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 25; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(phaseName()).toBe('合成子链')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(phaseName()).toBe('解旋')
    findButton(el, '第 2 次复制').click()
    await nextTick()
    expect(el.textContent).toContain('中带 : 轻带 = 1 : 1')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('GeneExpression 支持转录/翻译切换、自动演示倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(GeneExpression)
    const stepName = () => el.querySelector('.info-head b')?.textContent ?? ''
    expect(stepName()).toBe('解旋')
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '自动演示').click()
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
    expect(stepName()).toBe('互补配对与延伸')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '翻译').click()
    await nextTick()
    expect(stepName()).toBe('起始')
    expect(el.textContent).toContain('多肽链')
    findButton(el, '下一步').click()
    await nextTick()
    expect(stepName()).toBe('延伸')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '转录').click()
    await nextTick()
    expect(frames.size).toBe(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('NaturalSelectionLab 支持环境切换、推进世代、倍速播放与卸载清理', async () => {
    const { el, unmount } = await mountApp(NaturalSelectionLab)
    expect(el.textContent).toContain('第 0 代')
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 20; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.textContent).not.toContain('第 0 代')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '停用农药').click()
    await nextTick()
    expect(el.textContent).toContain('停用农药（抗药个体有生存代价）')
    findButton(el, '重置').click()
    await nextTick()
    expect(el.textContent).toContain('第 0 代')
    expect(frames.size).toBe(0)

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('GeneFrequencyLab 支持遗传平衡计算、选择模拟、物种形成与倍速播放', async () => {
    const { el, unmount } = await mountApp(GeneFrequencyLab)
    expect(el.textContent).toContain('A 基因频率 p = 40.0%')
    expect(el.textContent).toContain('a 基因频率 q = 60.0%')
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButtonStartingWith(el, '预设：AA 50').click()
    await nextTick()
    expect(el.textContent).toContain('A 基因频率 p = 65.0%')
    findButton(el, '随机交配一代').click()
    await nextTick()
    expect(el.textContent).toContain('已随机交配 1 代')

    findButton(el, '自然选择/突变作用').click()
    await nextTick()
    findButton(el, '淘汰显性 A_').click()
    await nextTick()
    findButton(el, '推进一代').click()
    await nextTick()
    expect(el.textContent).toContain('第 1 代种群')

    findButton(el, '隔离与物种形成').click()
    await nextTick()
    findButton(el, '下一阶段').click()
    await nextTick()
    expect(el.textContent).toContain('阶段 2')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 6; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    findButton(el, '重置').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.textContent).toContain('A 基因频率 p = 40.0%')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})
