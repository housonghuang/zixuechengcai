import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type Component } from 'vue'
import Math4Coach from '../../src/subjects/math-4/anim/Math4Coach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/math-4/anim/coachData'
import { chapters } from '../../src/subjects/math-4/content'
import { exercisesCoach } from '../../src/subjects/math-4/exercisesCoach'
import { math4 } from '../../src/subjects/math-4'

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

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高二下数学通用例题精讲数据', () => {
  it('18 个小节各有 4 个例题精讲标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(18)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(4)
      const local = new Set(tabs.map((t) => t.key))
      expect(local.size, lessonId).toBe(tabs.length)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.key, lessonId).toMatch(new RegExp(`^${lessonId}-t[1-4]$`))
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        expect(tab.title.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
        expect(/^[A-D]$/.test(tab.answer), tab.key).toBe(true)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(8)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(5)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle, tab.key).not.toContain('\\')
        expect(JSON.stringify(tab.options), tab.key).not.toContain('\\')
        expect(['seq', 'deriv', 'count', 'prob', 'stat']).toContain(tab.visual.kind)
        const modes: Record<string, string[]> = {
          seq: ['concept', 'arithmetic', 'geometric', 'induction'],
          deriv: ['concept', 'calc', 'apply'],
          count: ['principles', 'perm', 'binom'],
          prob: ['cprob', 'rvar', 'numc', 'bino', 'normal'],
          stat: ['corr', 'regress', 'indep']
        }
        expect(modes[tab.visual.kind], tab.key).toContain(tab.visual.mode)
      }
    }
    expect(pages).toBe(72)
    expect(keys.size).toBe(72)
  })

  it('每个小节新增 3 道重点题型，格式合法并合并进学科题库', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...allLessonIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(3)
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(/-c[1-3]$/)
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.stem.length, ex.id).toBeGreaterThan(5)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
        expect(ex.source, ex.id).toBeTruthy()
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        if (ex.type === 'single' || ex.type === 'multiple') {
          expect(ex.options, ex.id).toHaveLength(4)
        }
        if (ex.type === 'fill') {
          expect(ex.stem, ex.id).toContain('____')
          expect(Array.isArray(ex.accept), ex.id).toBe(true)
          expect(ex.accept?.length ?? 0, ex.id).toBeGreaterThanOrEqual(1)
        }
        if (ex.type === 'short') {
          expect(ex.autoGradable, ex.id).toBe(false)
          expect(ex.stem, ex.id).toContain('（1）')
        }
      }
      const merged = math4.exercises?.[lessonId] ?? []
      for (const ex of list) {
        expect(merged.some((e) => e.id === ex.id), `${lessonId} 未合并 ${ex.id}`).toBe(true)
      }
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(3)
    }
    expect(count).toBe(54)
  })
})

describe('Math4Coach 例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(Math4Coach, { lessonId: 'seq-concept' })
    expect(el.querySelectorAll('.m4-tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.m4-figure')).toBeTruthy()
    expect(el.querySelector('.m4-figure svg')).toBeTruthy()

    const first = coachTabs['seq-concept'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.m4-verdict')?.classList.contains('bad')).toBe(true)
    expect(el.querySelector('.m4-verdict')?.textContent).toContain('再想一想')

    findButtonStartingWith(el, `${first.answer}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.m4-verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.m4-verdict')?.textContent).toContain(`回答正确：${first.answer}`)

    const formulaBefore = el.querySelector('.m4-formula')?.textContent ?? ''
    const tabs = [...el.querySelectorAll('.m4-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.m4-opts button.on')).toHaveLength(0)
    const steps = coachTabs['seq-concept'][1].steps
    expect(el.querySelector('.m4-steps .step.active')?.textContent).toContain(steps[0].slice(0, 8))
    expect(el.querySelector('.m4-formula')?.textContent).not.toBe(formulaBefore)
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(Math4Coach, { lessonId: 'seq-geometric' })
    const steps = coachTabs['seq-geometric'][0].steps
    const activeStepText = () => el.querySelector('.m4-steps .step.active')?.textContent ?? ''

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
    const stepEls = [...el.querySelectorAll('.m4-steps .step')] as HTMLElement[]
    stepEls[2].click()
    await nextTick()
    expect(activeStepText()).toContain(steps[2].slice(0, 8))

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.m4-tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    const nextSteps = coachTabs['seq-geometric'][2].steps
    expect(activeStepText()).toContain(nextSteps[0].slice(0, 8))

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('切换 lessonId 时自动加载对应的新例题并重置状态', async () => {
    const Host = defineComponent({
      setup() {
        const id = ref('seq-concept')
        const api = { id }
        ;(window as unknown as { __math4CoachHost?: typeof api }).__math4CoachHost = api
        return () => h(Math4Coach, { lessonId: id.value })
      }
    })
    const { el, unmount } = await mountApp(Host)
    const firstLabel = el.querySelector('.m4-tabs button')?.textContent ?? ''
    expect(firstLabel).toContain('例 1')
    const first = coachTabs['seq-concept'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.m4-verdict')).toBeTruthy()

    const host = (
      window as unknown as { __math4CoachHost: { id: { value: string } } }
    ).__math4CoachHost
    host.id.value = 'binomial-theorem'
    await nextTick()
    const nextLabel = el.querySelector('.m4-tabs button')?.textContent ?? ''
    expect(nextLabel).not.toBe(firstLabel)
    expect(el.querySelector('.m4-verdict')).toBeFalsy()
    expect(el.querySelectorAll('.m4-opts button.on')).toHaveLength(0)
    await unmount()
    delete (window as unknown as { __math4CoachHost?: unknown }).__math4CoachHost
  })
})
