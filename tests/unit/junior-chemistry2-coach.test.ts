import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import JuniorChem2Coach from '../../src/subjects/junior-chemistry-2/anim/JuniorChem2Coach.vue'
import AcidBaseCoach from '../../src/subjects/junior-chemistry-2/anim/AcidBaseCoach.vue'
import SaltNetworkCoach from '../../src/subjects/junior-chemistry-2/anim/SaltNetworkCoach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/junior-chemistry-2/anim/coachData'
import { chapters } from '../../src/subjects/junior-chemistry-2/content'
import { juniorChemistry2 } from '../../src/subjects/junior-chemistry-2'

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

const allLessonIds = chapters.flatMap((c) => c.lessons).map((l) => l.id)
const FLAGSHIPS = new Set(['jc9d-acid-base', 'jc9d-salt'])
const ANIM_DIR = path.join(process.cwd(), 'src/subjects/junior-chemistry-2/anim')

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('九年级下册化学例题精讲数据', () => {
  it('11 个小节共 50 页精讲（9 节 × 4 页 + 2 节旗舰 × 7 页），字段完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(11)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(FLAGSHIPS.has(lessonId) ? 7 : 4)
      expect(new Set(tabs.map((t) => t.key)).size, lessonId).toBe(tabs.length)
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
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.quizTitle + tab.analysis, tab.key).not.toContain('高考')
      }
    }
    expect(pages).toBe(50)
    expect(keys.size).toBe(50)
  })

  it('每个小节正文含易错、中考常考、典型题型与例题精讲指引', () => {
    for (const id of allLessonIds) {
      const lesson = chapters.flatMap((c) => c.lessons).find((l) => l.id === id)!
      expect(lesson.body.length, id).toBeGreaterThan(1200)
      expect(lesson.body, id).toContain('典型题型与典型例题')
      expect(lesson.body, id).toContain('📌')
      expect(lesson.body, id).toContain('> ⚠️')
      expect(lesson.body, id).toContain('> 🎯 **中考常考**')
      expect(lesson.body, id).not.toContain('高考')
      const registered = juniorChemistry2.chapters
        .flatMap((c) => c.lessons)
        .find((item) => item.id === id)
      expect(registered?.anims, id).toContain(`${id}-coach`)
      expect(juniorChemistry2.anims?.[`${id}-coach`], id).toBeTruthy()
    }
  })
})

describe('九年级下册化学例题精讲组件', () => {
  it('通用精讲支持自测、标签切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(JuniorChem2Coach, { lessonId: 'jc9d-metal-props' })
    expect(el.querySelector('.player.jc9d-coach')).toBeTruthy()
    expect(el.querySelector('.title')?.textContent).toContain('中考常考题型精讲')
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    const first = coachTabs['jc9d-metal-props'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)

    findButtonStartingWith(el, `${first.answer}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    await unmount()
  })

  it('两个旗舰精讲各 7 个标签页，动态 SVG 与分步播放接入倍速并清理 rAF', async () => {
    for (const [component, lessonId] of [
      [AcidBaseCoach, 'jc9d-acid-base'],
      [SaltNetworkCoach, 'jc9d-salt']
    ] as Array<[Component, string]>) {
      const { el, unmount } = await mountApp(component, { lessonId })
      expect(el.querySelector('.player.jc9d-coach'), lessonId).toBeTruthy()
      expect(el.querySelectorAll('.tabs button'), lessonId).toHaveLength(7)
      expect(el.querySelector('svg'), lessonId).toBeTruthy()
      expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
      const steps = coachTabs[lessonId][0].steps
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      findButton(el, '2×').click()
      let now = 1000
      for (let i = 0; i < 30; i++) {
        flushFrame(now)
        now += 50
      }
      await nextTick()
      expect(el.querySelector('.step.active')?.textContent).toContain(steps[1].slice(0, 6))
      findButton(el, '暂停').click()
      await nextTick()
      expect(frames.size).toBe(0)
      await unmount()
      expect(frames.size).toBe(0)
    }
  })

  it('三个精讲组件均使用 rAF + 统一倍速，且不配语音', () => {
    for (const name of ['JuniorChem2Coach.vue', 'AcidBaseCoach.vue', 'SaltNetworkCoach.vue', 'CoachFigure.vue']) {
      const src = fs.readFileSync(path.join(ANIM_DIR, name), 'utf8')
      expect(src, name).not.toContain('NarrationButton')
      expect(src, name).not.toContain('setInterval')
      expect(src, name).not.toContain('高考')
      if (name !== 'CoachFigure.vue') {
        expect(src, name).toContain('PlaybackSpeedControl')
        expect(src, name).toContain('scalePlaybackDelta')
        expect(src, name).toContain('onBeforeUnmount')
      }
    }
  })
})
