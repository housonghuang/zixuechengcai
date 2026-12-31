import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { math3 } from '../../src/subjects/math-3'
import { chapters } from '../../src/subjects/math-3/content'
import { coachTabs } from '../../src/subjects/math-3/anim/coachData'
import Math3Coach from '../../src/subjects/math-3/anim/Math3Coach.vue'
import CoachFigure from '../../src/subjects/math-3/anim/CoachFigure.vue'
import type { CoachVisual } from '../../src/subjects/math-3/anim/coachKit'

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

function findButton(el: Element, text: string): HTMLButtonElement {
  const buttons = [...el.querySelectorAll('button')]
  const btn =
    buttons.find((b) => b.textContent?.trim() === text) ??
    buttons.find((b) => b.textContent?.trim().includes(text))
  if (!btn) throw new Error(`未找到按钮：${text}`)
  return btn as HTMLButtonElement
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

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高二上数学交互动画注册', () => {
  it('13 个小节各挂 1 个例题精讲动画，且 props.lessonId 一一对应', () => {
    const lessons = math3.chapters.flatMap((c) => c.lessons)
    expect(lessons).toHaveLength(13)
    expect(Object.keys(math3.anims ?? {})).toHaveLength(13)
    for (const l of lessons) {
      const keys = l.anims ?? []
      expect(keys, l.id).toEqual([`${l.id}-coach`])
      const def = math3.anims?.[`${l.id}-coach`]
      expect(def, l.id).toBeTruthy()
      expect(def?.props, l.id).toEqual({ lessonId: l.id })
    }
  })

  it('每个小节的 4 页精讲均有合法动态示意图配置', () => {
    let total = 0
    const seen = new Set<string>()
    for (const c of chapters) {
      for (const l of c.lessons) {
        const tabs = coachTabs[l.id]
        expect(tabs, l.id).toHaveLength(4)
        for (const tab of tabs) {
          total += 1
          seen.add(`${tab.visual.kind}:${tab.visual.mode}`)
          expect(tab.visual.kind).toMatch(/^(space|line|conic)$/)
        }
      }
    }
    expect(total).toBe(52)
    expect(seen.size).toBe(13)
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  const visuals: CoachVisual[] = [
    { kind: 'space', mode: 'ops' },
    { kind: 'space', mode: 'basis' },
    { kind: 'space', mode: 'coord' },
    { kind: 'space', mode: 'apply' },
    { kind: 'line', mode: 'slope' },
    { kind: 'line', mode: 'equation' },
    { kind: 'line', mode: 'distance' },
    { kind: 'line', mode: 'circle' },
    { kind: 'line', mode: 'position' },
    { kind: 'conic', mode: 'ellipse' },
    { kind: 'conic', mode: 'hyperbola' },
    { kind: 'conic', mode: 'parabola' },
    { kind: 'conic', mode: 'conic-line' }
  ]

  it('全部 13 种图形都能渲染 SVG 与滑块读数，且路径坐标不含 NaN', async () => {
    for (const visual of visuals) {
      const { el, unmount } = await mountApp(CoachFigure, {
        visual,
        step: 1,
        playing: false
      })
      const key = `${visual.kind}:${visual.mode}`
      const svg = el.querySelector('.m3-figure svg')
      expect(svg, key).toBeTruthy()
      expect(el.querySelector('.m3-readout')?.textContent?.length ?? 0, key).toBeGreaterThan(5)
      const html = el.querySelector('.m3-figure')?.innerHTML ?? ''
      expect(html, key).not.toContain('NaN')
      expect(html, key).not.toContain('undefined')
      const input = el.querySelector('.m3-slider input[type="range"]') as HTMLInputElement
      expect(input, key).toBeTruthy()
      for (const value of [input.min, input.max]) {
        input.value = value
        input.dispatchEvent(new Event('input', { bubbles: true }))
        await nextTick()
        const after = el.querySelector('.m3-figure')?.innerHTML ?? ''
        expect(after, `${key} @${value}`).not.toContain('NaN')
        expect(after, `${key} @${value}`).not.toContain('undefined')
      }
      await unmount()
    }
  })

  it('滑块拖动会更新读数与图形内容', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      visual: { kind: 'conic', mode: 'conic-line' },
      step: 0,
      playing: false
    })
    const before = el.querySelector('.m3-readout')?.textContent ?? ''
    const input = el.querySelector('.m3-slider input[type="range"]') as HTMLInputElement
    input.value = '2'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(el.querySelector('.m3-readout')?.textContent).not.toBe(before)
    await unmount()
  })
})

describe('Math3Coach 与动画联动', () => {
  it('切换标签页时示意图切换为对应图形并重置步骤', async () => {
    const { el, unmount } = await mountApp(Math3Coach, { lessonId: 'line-slope' })
    expect(el.querySelector('.m3-figure')?.classList.contains('mode-slope')).toBe(true)
    findButton(el, '下一步').click()
    await nextTick()
    expect(el.querySelector('.m3-step-readout')?.textContent).toContain('步骤 2')
    const tabs = [...el.querySelectorAll('.m3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.querySelector('.m3-figure')?.classList.contains('mode-equation')).toBe(true)
    expect(el.querySelector('.m3-step-readout')?.textContent).toContain('步骤 1')
    await unmount()
  })
})
