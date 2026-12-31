import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import Physics3Coach from '../../src/subjects/physics-3/anim/Physics3Coach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/physics-3/anim/coachData'
import { chapters } from '../../src/subjects/physics-3/content'
import { exercisesCoach } from '../../src/subjects/physics-3/exercisesCoach'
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

const allLessons = chapters.flatMap((c) => c.lessons)
const allLessonIds = allLessons.map((l) => l.id)

const visualModes: Record<string, string[]> = {
  momentum: ['p-vector', 'delta-p', 'impulse', 'buffer', 'two-body', 'elastic', 'inelastic', 'human-boat', 'experiment', 'rocket', 'bullet', 'spring-blocks', 'board', 'arc-cart'],
  oscillation: ['spring-shm', 'xt-graph', 'energy', 'pendulum', 'g-exp', 't2-l', 'resonance', 'vertical-spring'],
  wave: ['wave-sine', 'wave-pairs', 'wave-refract', 'wave-diffract', 'wave-interfere', 'doppler'],
  optics: ['refraction', 'tir', 'double-slit', 'thin-film', 'diffraction-slit', 'polarization', 'dispersion']
}

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高二上物理通用例题精讲数据', () => {
  it('27 个小节各有 3 个例题精讲标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(27)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(3)
      const local = new Set(tabs.map((t) => t.key))
      expect(local.size, lessonId).toBe(tabs.length)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.key, lessonId).toMatch(new RegExp(`^${lessonId}-t[1-3]$`))
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        expect(tab.title.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
        expect(/^[A-D]+$/.test(tab.answer), tab.key).toBe(true)
        expect(new Set(tab.answer).size, tab.key).toBe(tab.answer.length)
        expect(tab.multiple, tab.key).toBe(tab.answer.length > 1)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(0)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(5)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(['momentum', 'oscillation', 'wave', 'optics']).toContain(tab.visual.kind)
        expect(visualModes[tab.visual.kind], tab.key).toContain(tab.visual.mode)
      }
    }
    expect(pages).toBe(81)
    expect(keys.size).toBe(81)
  })

  it('每个小节有 3 道重点题型，格式合法并合并进学科题库', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...allLessonIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(3)
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(/-k[1-3]$/)
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.stem.length, ex.id).toBeGreaterThan(5)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
        if (ex.type === 'single' || ex.type === 'multiple') {
          expect(ex.options, ex.id).toHaveLength(4)
        }
        if (ex.type === 'fill') {
          expect(ex.stem, ex.id).toContain('____')
          expect(Array.isArray(ex.accept), ex.id).toBe(true)
          expect(ex.accept?.length ?? 0, ex.id).toBeGreaterThanOrEqual(1)
        }
        if (ex.type === 'short') {
          expect(ex.stem, ex.id).toContain('（1）')
        }
      }
      const merged = physics3.exercises?.[lessonId] ?? []
      for (const ex of list) {
        expect(merged.some((e) => e.id === ex.id), `${lessonId} 未合并 ${ex.id}`).toBe(true)
      }
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(3)
    }
    expect(count).toBe(81)
  })
})

describe('Physics3Coach 例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(Physics3Coach, { lessonId: 'momentum' })
    expect(el.querySelectorAll('.p3-tabs button')).toHaveLength(3)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.p3-figure')).toBeTruthy()
    expect(el.querySelector('.p3-figure svg')).toBeTruthy()

    const first = coachTabs['momentum'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.p3-qbox .p3-row')?.classList.contains('bad')).toBe(true)
    expect(el.querySelector('.p3-qbox .p3-row')?.textContent).toContain('再想一想')

    findButtonStartingWith(el, `${first.answer}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.p3-qbox .p3-row')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.p3-qbox .p3-row')?.textContent).toContain(`回答正确！答案 ${first.answer}`)

    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.p3-picks button.on')).toHaveLength(0)
    const steps = coachTabs['momentum'][1].steps
    expect(el.querySelector('.p3-steps .p3-step.active')?.textContent).toContain(steps[0].slice(0, 8))
    await unmount()
  })

  it('支持多选题作答与提交判分', async () => {
    const { el, unmount } = await mountApp(Physics3Coach, { lessonId: 'oscillation-comprehensive' })
    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    const tab = coachTabs['oscillation-comprehensive'][1]
    for (const key of tab.answer) {
      findButtonStartingWith(el, `${key}.`).click()
      await nextTick()
    }
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.p3-qbox .p3-row')?.classList.contains('ok')).toBe(true)
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(Physics3Coach, { lessonId: 'momentum-energy' })
    const steps = coachTabs['momentum-energy'][0].steps
    const activeStepText = () => el.querySelector('.p3-steps .p3-step.active')?.textContent ?? ''

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))

    findButton(el, '重置').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '播放').click()
    await nextTick()
    now = 1000
    for (let i = 0; i < 35; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '上一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))
    findButton(el, '下一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))
    const stepEls = [...el.querySelectorAll('.p3-steps .p3-step')] as HTMLElement[]
    stepEls[2].click()
    await nextTick()
    expect(activeStepText()).toContain(steps[2].slice(0, 8))

    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(activeStepText()).toContain(coachTabs['momentum-energy'][1].steps[0].slice(0, 8))

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('点击滑块参数会更新示意图读数', async () => {
    const { el, unmount } = await mountApp(Physics3Coach, { lessonId: 'total-reflection' })
    const tabs = [...el.querySelectorAll('.p3-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    const slider = el.querySelector('.p3-figure-slider input[type="range"]') as HTMLInputElement | null
    expect(slider).toBeTruthy()
    if (slider) {
      slider.value = '20'
      slider.dispatchEvent(new Event('input'))
      await nextTick()
      expect(el.querySelector('.p3-figure-p')?.textContent).toContain('20')
    }
    await unmount()
  })
})
