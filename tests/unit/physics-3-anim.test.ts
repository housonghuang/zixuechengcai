import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import Physics3Lab from '../../src/subjects/physics-3/anim/Physics3Lab.vue'
import Physics3Coach from '../../src/subjects/physics-3/anim/Physics3Coach.vue'
import CoachFigure from '../../src/subjects/physics-3/anim/CoachFigure.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/physics-3/anim/coachData'
import { chapters } from '../../src/subjects/physics-3/content'
import { physics3 } from '../../src/subjects/physics-3'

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

const lessonIds = chapters.flatMap((c) => c.lessons.map((l) => l.id))

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高二上物理互动演示台与示意图', () => {
  it('27 个小节的 demo/coach 动画均已注册且使用异步组件', () => {
    expect(Object.keys(physics3.anims ?? {})).toHaveLength(54)
    for (const lessonId of lessonIds) {
      expect(physics3.anims?.[`${lessonId}-demo`], `${lessonId}-demo`).toBeTruthy()
      expect(physics3.anims?.[`${lessonId}-coach`], `${lessonId}-coach`).toBeTruthy()
    }
  })

  it('CoachFigure 能渲染全部精讲示意图与参数滑块', async () => {
    for (const lessonId of coachLessonIds) {
      for (const tab of coachTabs[lessonId]) {
        const { el, unmount } = await mountApp(CoachFigure, { visual: tab.visual, step: 1, playing: false })
        const svg = el.querySelector('.p3-figure svg')
        expect(svg, `${tab.key} 缺少 SVG`).toBeTruthy()
        expect(el.querySelector('.p3-diagram-body')?.getAttribute('data-step'), tab.key).toBe('1')
        expect(el.querySelectorAll('defs marker').length, tab.key).toBeGreaterThanOrEqual(4)
        if (tab.visual.param !== undefined) {
          expect(el.querySelector('.p3-figure-slider input[type="range"]'), tab.key).toBeTruthy()
        }
        await unmount()
      }
    }
  })

  it('互动演示台支持切换视角、参数滑块、播放/重置与四档倍速', async () => {
    const { el, unmount } = await mountApp(Physics3Lab, { lessonId: 'double-slit-experiment' })
    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    expect(tabs).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])

    for (const tab of tabs) {
      tab.click()
      await nextTick()
      expect(el.querySelector('.p3-lab .p3-figure svg'), tab.textContent ?? '').toBeTruthy()
      const playBtn = findButton(el, '播放')
      expect(playBtn).toBeTruthy()
      expect(findButton(el, '重置')).toBeTruthy()

      const initialHtml = el.querySelector('.p3-lab')!.innerHTML
      playBtn.click()
      await nextTick()
      expect(findButton(el, '暂停').classList.contains('on')).toBe(true)
      expect(frames.size).toBeGreaterThan(0)

      flushFrame(1000)
      flushFrame(1050)
      flushFrame(1100)
      await nextTick()
      expect(el.querySelector('.p3-lab')!.innerHTML).not.toBe(initialHtml)

      const speed2 = findButton(el, '2×')
      speed2.click()
      await nextTick()
      expect(speed2.classList.contains('on')).toBe(true)
      flushFrame(1150)
      await nextTick()

      findButton(el, '暂停').click()
      await nextTick()
      expect(findButton(el, '播放')).toBeTruthy()
      expect(frames.size).toBe(0)

      findButton(el, '重置').click()
      await nextTick()
      findButton(el, '1×').click()
      await nextTick()
      expect(el.querySelector('.p3-lab')!.innerHTML).toBe(initialHtml)
    }

    tabs[1].click()
    await nextTick()
    const slider = el.querySelector('.p3-lab .p3-figure-slider input[type="range"]')
    expect(slider, '双缝干涉演示应提供参数滑块').toBeTruthy()
    ;(slider as HTMLInputElement).value = '0.5'
    slider!.dispatchEvent(new Event('input'))
    await nextTick()
    expect(el.querySelector('.p3-figure-p')?.textContent).toContain('0.5')
    await unmount()
  })

  it('播放中切换视角或卸载组件会清理 rAF', async () => {
    const { el, unmount } = await mountApp(Physics3Lab, { lessonId: 'refraction' })
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(findButton(el, '播放')).toBeTruthy()
    expect(frames.size).toBe(0)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('演示台与精讲组件在未匹配 lessonId 时安全渲染', async () => {
    const lab = await mountApp(Physics3Lab, { lessonId: 'not-exist' })
    expect(lab.el.querySelector('.p3-lab')).toBeNull()
    await lab.unmount()
    const coach = await mountApp(Physics3Coach, { lessonId: 'not-exist' })
    expect(coach.el.querySelector('.p3-coach')).toBeNull()
    await coach.unmount()
  })
})
