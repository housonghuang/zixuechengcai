import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import EmCoach from '../../src/subjects/physics-2/anim/EmCoach.vue'
import EmLab from '../../src/subjects/physics-2/anim/EmLab.vue'
import EmFigure from '../../src/subjects/physics-2/anim/EmFigure.vue'
import { emCoachTabs } from '../../src/subjects/physics-2/emCoachData'
import { chaptersEm } from '../../src/subjects/physics-2/contentEm'
import { emExercises } from '../../src/subjects/physics-2/emExercises'
import { emUnitExercises } from '../../src/subjects/physics-2/emUnitExercises'
import { emMindmaps } from '../../src/subjects/physics-2/emMindmaps'
import { emLessonMindmaps } from '../../src/subjects/physics-2/emLessonMindmaps'
import { emLessonTags, emChapterTags } from '../../src/subjects/physics-2/emTags'
import { physics2 } from '../../src/subjects/physics-2'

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

const lessons = chaptersEm.flatMap((c) => c.lessons)
const lessonIds = lessons.map((l) => l.id)
const modes = ['charge', 'coulomb', 'field', 'field-lines', 'potential', 'capacitor', 'particle-deflect', 'current', 'resistance', 'circuit', 'series-parallel', 'multimeter', 'closed-circuit', 'power', 'magnet', 'flux', 'induction-intro', 'em-wave-intro', 'quantum']

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高一下物理必修第三册（静电场、电路、电磁初步）', () => {
  it('组织 5 章 22 节，正文、导图、标签、练习与单元题齐全', () => {
    expect(chaptersEm.map((c) => c.id)).toEqual(['p9', 'p10', 'p11', 'p12', 'p13'])
    expect(chaptersEm.map((c) => c.title)).toEqual([
      '第九章 静电场及其应用',
      '第十章 静电场中的能量',
      '第十一章 电路及其应用',
      '第十二章 电能 能量守恒定律',
      '第十三章 电磁感应与电磁波初步'
    ])
    expect(lessons).toHaveLength(22)
    for (const l of lessons) {
      expect(l.body.length, l.id).toBeGreaterThan(500)
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('⚠️')
      expect(l.body, l.id).toContain('🎯')
      expect(emLessonMindmaps[l.id], l.id).toBeTruthy()
      expect(emLessonTags[l.id], l.id).toBeTruthy()
      expect(emExercises[l.id], l.id).toBeTruthy()
      expect(emExercises[l.id].length, l.id).toBeGreaterThanOrEqual(10)
      expect(emExercises[l.id].filter((e) => e.tags?.includes('重点题型')).length, l.id).toBeGreaterThanOrEqual(3)
      expect(l.anims, l.id).toEqual([`${l.id}-demo`, `${l.id}-coach`])
      for (const a of l.anims ?? []) expect(physics2.anims?.[a], a).toBeTruthy()
    }
    for (const c of chaptersEm) {
      expect(emMindmaps[c.id], c.id).toBeTruthy()
      expect(emChapterTags[c.id], c.id).toBeTruthy()
      expect(emUnitExercises[c.id], c.id).toHaveLength(10)
    }
    expect(physics2.chapters).toHaveLength(9)
    expect(physics2.chapters.flatMap((c) => c.lessons)).toHaveLength(44)
    expect(Object.keys(physics2.anims ?? {})).toHaveLength(88)
  })

  it('全部新增题目 id 唯一、答案与解析完整', () => {
    const ids = new Set<string>()
    const lists = [...Object.values(emExercises).flat(), ...Object.values(emUnitExercises).flat()]
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(5)
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options, ex.id).toHaveLength(4)
        const letters = ex.answer.split('')
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
        expect(new Set(letters).size, ex.id).toBe(letters.length)
        if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
        if (ex.type === 'multiple') expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
      }
      if (ex.type === 'judge') expect(['对', '错']).toContain(ex.answer)
      if (ex.type === 'fill') {
        expect(ex.stem, ex.id).toContain('____')
        expect((ex.accept ?? []).length, ex.id).toBeGreaterThanOrEqual(1)
      }
      if (ex.type === 'short' && !ex.autoGradable) {
        expect(ex.stem, ex.id).toContain('（1）')
      }
    }
  })

  it('22 个小节各有 3 个精讲标签页，示意图模式合法', () => {
    expect(Object.keys(emCoachTabs).sort()).toEqual([...lessonIds].sort())
    let pages = 0
    const keys = new Set<string>()
    for (const lessonId of lessonIds) {
      const tabs = emCoachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(3)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), tab.key).toBe(false)
        keys.add(tab.key)
        expect(tab.key, lessonId).toMatch(new RegExp(`^${lessonId}-t[1-3]$`))
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(/^[A-D]+$/.test(tab.answer), tab.key).toBe(true)
        expect(new Set(tab.answer).size, tab.key).toBe(tab.answer.length)
        expect(tab.multiple, tab.key).toBe(tab.answer.length > 1)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(5)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(tab.visual.kind, tab.key).toBe('em')
        expect(modes, tab.key).toContain(tab.visual.mode)
      }
    }
    expect(pages).toBe(66)
    expect(keys.size).toBe(66)
  })

  it('EmFigure 渲染全部示意图，EmCoach 支持作答、播放与倍速', async () => {
    for (const lessonId of lessonIds) {
      for (const tab of emCoachTabs[lessonId]) {
        const { el, unmount } = await mountApp(EmFigure, { visual: tab.visual, step: 1, playing: false })
        expect(el.querySelector('.p2e-figure svg'), tab.key).toBeTruthy()
        expect(el.querySelectorAll('defs marker').length, tab.key).toBeGreaterThanOrEqual(4)
        await unmount()
      }
    }
    const { el, unmount } = await mountApp(EmCoach, { lessonId: 'coulomb-law' })
    expect(el.querySelectorAll('.p2e-tabs button')).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const first = emCoachTabs['coulomb-law'][0]
    for (const key of first.answer) {
      findButtonStartingWith(el, `${key}.`).click()
      await nextTick()
    }
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.p2e-qbox .p2e-row')?.classList.contains('ok')).toBe(true)

    const tabs = [...el.querySelectorAll('.p2e-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.querySelector('.p2e-steps .p2e-step.active')?.textContent).toContain(emCoachTabs['coulomb-law'][1].steps[0].slice(0, 8))
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    flushFrame(1000)
    flushFrame(1050)
    flushFrame(1100)
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    await unmount()
  })

  it('EmLab 支持切换视角、播放/暂停/重置、倍速与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(EmLab, { lessonId: 'coulomb-law' })
    const tabs = [...el.querySelectorAll('.p2e-tabs button')] as HTMLButtonElement[]
    expect(tabs).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    for (const tab of tabs) {
      tab.click()
      await nextTick()
      expect(el.querySelector('.p2e-lab .p2e-figure svg'), tab.textContent ?? '').toBeTruthy()
      const initialHtml = el.querySelector('.p2e-lab')!.innerHTML
      findButton(el, '播放').click()
      await nextTick()
      expect(findButton(el, '暂停').classList.contains('on')).toBe(true)
      expect(frames.size).toBeGreaterThan(0)
      flushFrame(1000)
      flushFrame(1050)
      flushFrame(1100)
      await nextTick()
      expect(el.querySelector('.p2e-lab')!.innerHTML).not.toBe(initialHtml)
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
      expect(el.querySelector('.p2e-lab')!.innerHTML).toBe(initialHtml)
    }
    tabs[1].click()
    await nextTick()
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
    const empty = await mountApp(EmLab, { lessonId: 'not-exist' })
    expect(empty.el.querySelector('.p2e-lab')).toBeNull()
    await empty.unmount()
  })
})
