import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { math4 } from '../../src/subjects/math-4'
import { chapters } from '../../src/subjects/math-4/content'
import { coachTabs } from '../../src/subjects/math-4/anim/coachData'
import Math4Coach from '../../src/subjects/math-4/anim/Math4Coach.vue'
import CoachFigure from '../../src/subjects/math-4/anim/CoachFigure.vue'
import type { CoachVisual } from '../../src/subjects/math-4/anim/coachKit'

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

describe('高二下数学交互动画注册', () => {
  it('18 个小节各挂 1 个例题精讲动画，且 props.lessonId 一一对应', () => {
    const lessons = math4.chapters.flatMap((c) => c.lessons)
    expect(lessons).toHaveLength(18)
    expect(Object.keys(math4.anims ?? {})).toHaveLength(18)
    for (const l of lessons) {
      const keys = l.anims ?? []
      expect(keys, l.id).toEqual([`${l.id}-coach`])
      const def = math4.anims?.[`${l.id}-coach`]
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
          expect(tab.visual.kind).toMatch(/^(seq|deriv|count|prob|stat)$/)
        }
      }
    }
    expect(total).toBe(72)
    expect(seen.size).toBe(18)
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  const visuals: CoachVisual[] = [
    { kind: 'seq', mode: 'concept' },
    { kind: 'seq', mode: 'arithmetic' },
    { kind: 'seq', mode: 'geometric' },
    { kind: 'seq', mode: 'induction' },
    { kind: 'deriv', mode: 'concept' },
    { kind: 'deriv', mode: 'calc' },
    { kind: 'deriv', mode: 'apply' },
    { kind: 'count', mode: 'principles' },
    { kind: 'count', mode: 'perm' },
    { kind: 'count', mode: 'binom' },
    { kind: 'prob', mode: 'cprob' },
    { kind: 'prob', mode: 'rvar' },
    { kind: 'prob', mode: 'numc' },
    { kind: 'prob', mode: 'bino' },
    { kind: 'prob', mode: 'normal' },
    { kind: 'stat', mode: 'corr' },
    { kind: 'stat', mode: 'regress' },
    { kind: 'stat', mode: 'indep' }
  ]

  it('全部 18 种图形都能渲染 SVG 与滑块读数，且路径坐标不含 NaN', async () => {
    for (const visual of visuals) {
      const { el, unmount } = await mountApp(CoachFigure, {
        visual,
        step: 1,
        playing: false
      })
      const key = `${visual.kind}:${visual.mode}`
      const svg = el.querySelector('.m4-figure svg')
      expect(svg, key).toBeTruthy()
      expect(el.querySelector('.m4-readout')?.textContent?.length ?? 0, key).toBeGreaterThan(5)
      const html = el.querySelector('.m4-figure')?.innerHTML ?? ''
      expect(html, key).not.toContain('NaN')
      expect(html, key).not.toContain('undefined')
      const input = el.querySelector('.m4-slider input[type="range"]') as HTMLInputElement
      expect(input, key).toBeTruthy()
      for (const value of [input.min, input.max]) {
        input.value = value
        input.dispatchEvent(new Event('input', { bubbles: true }))
        await nextTick()
        const after = el.querySelector('.m4-figure')?.innerHTML ?? ''
        expect(after, `${key} @${value}`).not.toContain('NaN')
        expect(after, `${key} @${value}`).not.toContain('undefined')
      }
      await unmount()
    }
  })

  it('滑块拖动会更新读数与图形内容', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      visual: { kind: 'stat', mode: 'corr' },
      step: 0,
      playing: false
    })
    const before = el.querySelector('.m4-readout')?.textContent ?? ''
    const input = el.querySelector('.m4-slider input[type="range"]') as HTMLInputElement
    input.value = '-0.5'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(el.querySelector('.m4-readout')?.textContent).not.toBe(before)
    await unmount()
  })
})

describe('Math4Coach 与动画联动', () => {
  it('切换步骤与标签页时示意图与步骤条同步更新', async () => {
    const { el, unmount } = await mountApp(Math4Coach, { lessonId: 'seq-concept' })
    expect(el.querySelector('.m4-figure')?.classList.contains('mode-concept')).toBe(true)
    findButton(el, '下一步').click()
    await nextTick()
    expect(el.querySelector('.m4-step-readout')?.textContent).toContain('步骤 2')
    const tabs = [...el.querySelectorAll('.m4-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.querySelector('.m4-figure')?.classList.contains('mode-concept')).toBe(true)
    expect(el.querySelector('.m4-step-readout')?.textContent).toContain('步骤 1')
    const nextSteps = coachTabs['seq-concept'][1].steps
    expect(el.querySelector('.m4-steps .step.active')?.textContent).toContain(nextSteps[0].slice(0, 8))
    await unmount()
  })
})
