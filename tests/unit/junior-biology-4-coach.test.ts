import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import JuniorBio4Coach from '../../src/subjects/junior-biology-4/anim/JuniorBio4Coach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/junior-biology-4/anim/coachData'
import { chapters } from '../../src/subjects/junior-biology-4/content'
import { exercisesCoach } from '../../src/subjects/junior-biology-4/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/junior-biology-4/exercisesComprehensive'
import { juniorBiology4 } from '../../src/subjects/junior-biology-4'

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

describe('八年级下生物通用例题精讲数据', () => {
  it('13 个小节各有 4 个标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(13)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(4)
      const local = new Set(tabs.map((t) => t.key))
      expect(local.size, lessonId).toBe(4)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        expect(tab.title.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
        if (tab.multiple) {
          expect(tab.answer.length, tab.key).toBeGreaterThanOrEqual(2)
          expect([...tab.answer].every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        } else {
          expect(/^[A-D]$/.test(tab.answer), tab.key).toBe(true)
        }
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle, tab.key).not.toContain('高考')
      }
    }
    expect(pages).toBe(52)
    expect(keys.size).toBe(52)
  })

  it('每个小节正文均已扩写，含典型题型、易错/中考标记和精讲指引', () => {
    for (const id of allLessonIds) {
      const lesson = allLessons.find((l) => l.id === id)!
      expect(lesson.body.length, id).toBeGreaterThan(1200)
      expect(lesson.body, id).toContain('典型题型与典型例题')
      expect(lesson.body, id).toContain('📌')
      expect(lesson.body, id).toContain('> ⚠️')
      expect(lesson.body, id).toContain('> 🎯 **中考常考**')
      expect(juniorBiology4.chapters.flatMap((c) => c.lessons).find((l) => l.id === id)!.anims, id).toContain(`${id}-coach`)
      expect(juniorBiology4.anims?.[`${id}-coach`], id).toBeTruthy()
    }
  })

  it('每个小节有 4 道重点题型，格式合法并合并进学科题库', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...allLessonIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(4)
      const prefix = list[0].id.replace(/-c1$/, '')
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(new RegExp(`^${prefix}-c[1-4]$`))
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.stem.length, ex.id).toBeGreaterThan(5)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        if (ex.id.endsWith('-c1')) {
          expect(ex.type, ex.id).toBe('single')
          expect(ex.options, ex.id).toHaveLength(4)
          expect(ex.answer, ex.id).toMatch(/^[A-D]$/)
        } else if (ex.id.endsWith('-c2')) {
          expect(ex.type, ex.id).toBe('multiple')
          expect(ex.options, ex.id).toHaveLength(4)
          const letters = [...ex.answer]
          expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
          expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
        } else if (ex.id.endsWith('-c3')) {
          expect(ex.type, ex.id).toBe('fill')
          expect(ex.stem, ex.id).toContain('____')
        } else {
          expect(ex.type, ex.id).toBe('short')
          expect(ex.autoGradable, ex.id).toBe(false)
        }
      }
      const merged = juniorBiology4.exercises?.[lessonId] ?? []
      for (let i = 1; i <= 4; i++) {
        expect(merged.some((e) => e.id === `${prefix}-c${i}`), `${prefix}-c${i}`).toBe(true)
      }
    }
    expect(count).toBe(52)
  })

  it('综合题含 4 道重点多问综合题，题库与动画数量统计正确', () => {
    const comp = Object.values(exercisesComprehensive).flat()
    expect(comp).toHaveLength(12)
    for (const c of chapters) {
      const id = `${c.id}-c4`
      const ex = comp.find((e) => e.id === id)
      expect(ex, id).toBeTruthy()
      expect(ex!.tags, id).toContain('重点题型')
      expect(ex!.type, id).toBe('short')
      expect(ex!.autoGradable, id).toBe(false)
      expect(ex!.answer.length, id).toBeGreaterThan(10)
      expect(ex!.analysis?.length ?? 0, id).toBeGreaterThan(30)
    }
    const practice = Object.values(juniorBiology4.exercises ?? {}).flat()
    const unit = juniorBiology4.chapters.flatMap((c) => c.exercises ?? [])
    expect(practice).toHaveLength(220)
    expect(unit).toHaveLength(40)
    expect(practice.length + unit.length).toBe(260)
    expect(practice.filter((e) => e.tags?.includes('重点题型'))).toHaveLength(56)
    expect(Object.keys(juniorBiology4.anims ?? {})).toHaveLength(26)
  })
})

describe('JuniorBio4Coach 通用例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(JuniorBio4Coach, { lessonId: 'jb4-dominance' })
    expect(el.querySelector('.title')?.textContent).toContain('中考常考题型精讲')
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    const first = coachTabs['jb4-dominance'][0]
    expect(first.multiple).toBeFalsy()
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('再想一想')

    findButtonStartingWith(el, `${first.answer}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain(`回答正确：${first.answer}`)

    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    const steps = coachTabs['jb4-dominance'][1].steps
    expect(el.querySelector('.step.active')?.textContent).toContain(steps[0].slice(0, 8))
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(JuniorBio4Coach, { lessonId: 'jb4-natural-selection' })
    const steps = coachTabs['jb4-natural-selection'][0].steps
    const activeStepText = () => el.querySelector('.step.active')?.textContent ?? ''

    findButton(el, '播放').click()
    await nextTick()
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(true)
    expect(frames.size).toBeGreaterThan(0)

    findButton(el, '重置').click()
    await nextTick()
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '播放').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})
