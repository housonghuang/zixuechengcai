import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import Physics4Lab from '../../src/subjects/physics-4/anim/Physics4Lab.vue'
import Physics4Coach from '../../src/subjects/physics-4/anim/Physics4Coach.vue'
import CoachFigure from '../../src/subjects/physics-4/anim/CoachFigure.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/physics-4/anim/coachData'
import { chapters } from '../../src/subjects/physics-4/content'
import { physics4 } from '../../src/subjects/physics-4'
import { exercisesS2 } from '../../src/subjects/physics-4/exercisesS2'
import { exercisesS3 } from '../../src/subjects/physics-4/exercisesS3'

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
const visualModes: Record<string, string[]> = {
  em: ['ampere', 'lorentz', 'circle-magnetic', 'mass-spec', 'cyclotron', 'lentz', 'faraday', 'self-induction', 'eddy', 'ac-gen', 'ac-graph', 'transformer', 'transmission', 'em-oscillation', 'em-wave', 'radio', 'em-spectrum', 'sensor', 'sensor-auto'],
  thermal: ['molecular', 'oil-film', 'velocity-dist', 'internal-energy', 'thermometer', 'isothermal', 'gas-laws', 'solid', 'liquid', 'work-heat', 'second-law', 'energy-thermo', 'blackbody', 'photoelectric', 'atomic-structure', 'hydrogen-atom', 'matter-wave', 'nucleus', 'decay', 'binding-energy', 'fission-fusion', 'elementary']
}

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高二下物理例题精讲数据与组件', () => {
  it('41 个小节各有 3 个例题精讲标签页，字段完整且示意图模式合法', () => {
    expect([...coachLessonIds].sort()).toEqual([...lessonIds].sort())
    expect(coachLessonIds).toHaveLength(41)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(3)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.key, lessonId).toMatch(new RegExp(`^${lessonId}-t[1-3]$`))
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(/^[A-D]+$/.test(tab.answer), tab.key).toBe(true)
        expect(new Set(tab.answer).size, tab.key).toBe(tab.answer.length)
        expect(tab.multiple, tab.key).toBe(tab.answer.length > 1)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(0)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(5)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(['em', 'thermal']).toContain(tab.visual.kind)
        expect(visualModes[tab.visual.kind], tab.key).toContain(tab.visual.mode)
      }
    }
    expect(pages).toBe(123)
    expect(keys.size).toBe(123)
  })

  it('每个小节有 3 道重点题型并合并进学科题库', () => {
    const practice = { ...exercisesS2, ...exercisesS3 }
    expect(Object.keys(practice).sort()).toEqual([...lessonIds].sort())
    for (const lessonId of lessonIds) {
      const keyList = practice[lessonId].filter((e) => e.tags?.includes('重点题型'))
      expect(keyList.length, lessonId).toBeGreaterThanOrEqual(3)
      for (const ex of keyList) expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(5)
    }
  })

  it('CoachFigure 能渲染全部精讲示意图', async () => {
    for (const lessonId of coachLessonIds) {
      for (const tab of coachTabs[lessonId]) {
        const { el, unmount } = await mountApp(CoachFigure, { visual: tab.visual, step: 1, playing: false })
        expect(el.querySelector('.p4-figure svg'), tab.key).toBeTruthy()
        expect(el.querySelector('.p4-diagram-body')?.getAttribute('data-step'), tab.key).toBe('1')
        expect(el.querySelectorAll('defs marker').length, tab.key).toBeGreaterThanOrEqual(4)
        await unmount()
      }
    }
  })

  it('Physics4Coach 支持自测判对错、标签页切换、倍速与分步播放', async () => {
    const { el, unmount } = await mountApp(Physics4Coach, { lessonId: 'ampere-force' })
    expect(el.querySelectorAll('.p4-tabs button')).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const first = coachTabs['ampere-force'][0]
    for (const key of first.answer) {
      findButtonStartingWith(el, `${key}.`).click()
      await nextTick()
    }
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.p4-qbox .p4-row')?.classList.contains('ok')).toBe(true)

    const tabs = [...el.querySelectorAll('.p4-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelector('.p4-steps .p4-step.active')?.textContent).toContain(coachTabs['ampere-force'][1].steps[0].slice(0, 8))

    const steps = coachTabs['ampere-force'][1].steps
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.querySelector('.p4-steps .p4-step.active')?.textContent).toContain(steps[1].slice(0, 8))
    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('.p4-steps .p4-step.active')?.textContent).toContain(steps[0].slice(0, 8))
    findButton(el, '播放').click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('Physics4Lab 支持多视角切换、播放/暂停/重置、倍速与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(Physics4Lab, { lessonId: 'transformer' })
    const tabs = [...el.querySelectorAll('.p4-tabs button')] as HTMLButtonElement[]
    expect(tabs).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    for (const tab of tabs) {
      tab.click()
      await nextTick()
      expect(el.querySelector('.p4-lab .p4-figure svg'), tab.textContent ?? '').toBeTruthy()
      const initialHtml = el.querySelector('.p4-lab')!.innerHTML
      findButton(el, '播放').click()
      await nextTick()
      expect(findButton(el, '暂停').classList.contains('on')).toBe(true)
      expect(frames.size).toBeGreaterThan(0)
      flushFrame(1000)
      flushFrame(1050)
      flushFrame(1100)
      await nextTick()
      expect(el.querySelector('.p4-lab')!.innerHTML).not.toBe(initialHtml)
      const speed2 = findButton(el, '2×')
      speed2.click()
      await nextTick()
      expect(speed2.classList.contains('on')).toBe(true)
      findButton(el, '暂停').click()
      await nextTick()
      expect(frames.size).toBe(0)
      findButton(el, '重置').click()
      await nextTick()
      findButton(el, '1×').click()
      await nextTick()
      expect(el.querySelector('.p4-lab')!.innerHTML).toBe(initialHtml)
    }
    tabs[1].click()
    await nextTick()
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '播放').click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('全部动画 key 已注册且未匹配 lessonId 安全渲染', async () => {
    expect(Object.keys(physics4.anims ?? {})).toHaveLength(82)
    const lab = await mountApp(Physics4Lab, { lessonId: 'not-exist' })
    expect(lab.el.querySelector('.p4-lab')).toBeNull()
    await lab.unmount()
    const coach = await mountApp(Physics4Coach, { lessonId: 'not-exist' })
    expect(coach.el.querySelector('.p4-coach')).toBeNull()
    await coach.unmount()
  })
})
