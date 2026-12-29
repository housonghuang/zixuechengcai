import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type Component } from 'vue'
import PrimaryCoach from '../../src/subjects/primary-math-2/anim/PrimaryCoach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/primary-math-2/anim/coachData'
import { chapters } from '../../src/subjects/primary-math-2/content'
import { exercisesCoach } from '../../src/subjects/primary-math-2/exercisesCoach'
import { primaryMath2 } from '../../src/subjects/primary-math-2'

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

describe('小学六年级下册通用例题精讲数据', () => {
  it('31 个小节各有 4~7 个例题精讲标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(31)
    const keys = new Set<string>()
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs.length, lessonId).toBeGreaterThanOrEqual(4)
      expect(tabs.length, lessonId).toBeLessThanOrEqual(7)
      const local = new Set(tabs.map((t) => t.key))
      expect(local.size, lessonId).toBe(tabs.length)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.key, lessonId).toMatch(new RegExp(`^${lessonId}-t\\d+$`))
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        expect(tab.title.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
        const letters = [...tab.answer]
        expect(letters, tab.key).toHaveLength(1)
        expect(/^[A-D]$/.test(tab.answer), tab.key).toBe(true)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
      }
    }
    expect(pages).toBe(138)
    expect(keys.size).toBe(138)
    expect(coachTabs['pm2-cylinder-know']).toHaveLength(5)
    expect(coachTabs['pm2-cylinder-surface']).toHaveLength(7)
    expect(coachTabs['pm2-cylinder-volume']).toHaveLength(7)
    expect(coachTabs['pm2-cone-know']).toHaveLength(6)
    expect(coachTabs['pm2-cone-volume']).toHaveLength(6)
    expect(coachTabs['pm2-cylinder-review']).toHaveLength(7)
  })

  it('31 个小节正文均已扩写，题型与例题已合并去重，含易错/常考标记和精讲指引', () => {
    for (const id of allLessonIds) {
      const lesson = allLessons.find((l) => l.id === id)!
      expect(lesson.body.length, id).toBeGreaterThan(1200)
      expect(lesson.body, id).toContain('知识梳理')
      expect(lesson.body, id).toContain('### 典型题型与典型例题')
      expect(lesson.body, id).toContain('**典型例题**')
      expect(lesson.body, id).not.toContain('### 典型题型与方法')
      expect(lesson.body, id).not.toContain('### 典型例题\n')
      expect(lesson.body, id).not.toMatch(/示例[：:]/)
      expect(lesson.body, id).toContain('典型例题')
      expect(lesson.body, id).toContain('📌')
      expect(lesson.body, id).toContain('> ⚠️')
      expect(lesson.body, id).toContain('> 🎯')
      const merged = primaryMath2.chapters.flatMap((c) => c.lessons).find((l) => l.id === id)!
      expect(merged.anims, id).toContain(`${id}-coach`)
      expect(primaryMath2.anims?.[`${id}-coach`], id).toBeTruthy()
    }
  })

  it('每个小节新增 4 道重点题型，格式合法并合并进学科题库', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...allLessonIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(4)
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(new RegExp(`^${lessonId}-c[1-4]$`))
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.stem.length, ex.id).toBeGreaterThan(5)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
        expect(ex.source, ex.id).toBeTruthy()
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        if (ex.id.endsWith('-c1')) {
          expect(ex.type, ex.id).toBe('single')
          expect(ex.options, ex.id).toHaveLength(4)
          expect([...ex.answer]).toHaveLength(1)
          expect(/^[A-D]$/.test(ex.answer), ex.id).toBe(true)
        } else if (ex.id.endsWith('-c2')) {
          expect(ex.type, ex.id).toBe('multiple')
          expect(ex.options, ex.id).toHaveLength(4)
          const letters = [...ex.answer]
          expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
          expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
          expect([...letters].sort().join(''), ex.id).toBe(ex.answer)
        } else if (ex.id.endsWith('-c3')) {
          expect(ex.type, ex.id).toBe('fill')
          expect(ex.stem, ex.id).toContain('____')
          expect(Array.isArray(ex.accept), ex.id).toBe(true)
          expect(ex.accept?.length ?? 0, ex.id).toBeGreaterThanOrEqual(1)
        } else {
          expect(ex.type, ex.id).toBe('short')
          expect(ex.autoGradable, ex.id).toBe(false)
          expect(ex.stem, ex.id).toContain('（1）')
        }
      }
      const merged = primaryMath2.exercises?.[lessonId] ?? []
      for (let i = 1; i <= 4; i++) {
        expect(merged.some((e) => e.id === `${lessonId}-c${i}`), `${lessonId}-c${i}`).toBe(true)
      }
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(4)
    }
    expect(count).toBe(124)
  })

  it('题库总量与动画注册统计正确', () => {
    const practice = Object.values(primaryMath2.exercises ?? {}).flat()
    const unit = primaryMath2.chapters.flatMap((c) => c.exercises ?? [])
    expect(practice).toHaveLength(459)
    expect(unit).toHaveLength(60)
    expect(practice.length + unit.length).toBe(519)
    expect(practice.filter((e) => e.tags?.includes('重点题型'))).toHaveLength(143)

    expect(Object.keys(primaryMath2.anims ?? {})).toHaveLength(54)
    const referenced = new Set<string>()
    for (const c of primaryMath2.chapters) {
      for (const l of c.lessons) {
        const anims = l.anims ?? []
        expect(new Set(anims).size, l.id).toBe(anims.length)
        expect(anims.some((a) => !a.endsWith('-coach')), `${l.id} 应有专属交互动画`).toBe(true)
        for (const a of anims) referenced.add(a)
      }
    }
    for (const a of referenced) expect(primaryMath2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
  })
})

describe('PrimaryCoach 通用例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(PrimaryCoach, { lessonId: 'pm2-negative-meaning' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()

    const first = coachTabs['pm2-negative-meaning'][0]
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

    const figBefore = el.querySelector('.cf-head b')?.textContent ?? ''
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    const steps = coachTabs['pm2-negative-meaning'][1].steps
    expect(el.querySelector('.step.active')?.textContent).toContain(steps[0].slice(0, 8))
    expect(el.querySelector('.cf-head b')?.textContent).not.toBe(figBefore)
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(PrimaryCoach, { lessonId: 'pm2-negative-meaning' })
    const steps = coachTabs['pm2-negative-meaning'][0].steps
    const activeStepText = () => el.querySelector('.step.active')?.textContent ?? ''

    findButton(el, '播放').click()
    await nextTick()
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(true)
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))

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
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(false)

    findButton(el, '上一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))
    findButton(el, '下一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))
    const stepEls = [...el.querySelectorAll('.step')] as HTMLElement[]
    stepEls[2].click()
    await nextTick()
    expect(activeStepText()).toContain(steps[2].slice(0, 8))

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    const nextSteps = coachTabs['pm2-negative-meaning'][2].steps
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
        const id = ref('pm2-negative-meaning')
        const api = { id }
        ;(window as unknown as { __primaryCoachHost?: typeof api }).__primaryCoachHost = api
        return () => h(PrimaryCoach, { lessonId: id.value })
      }
    })
    const { el, unmount } = await mountApp(Host)
    const firstLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(firstLabel).toContain('例 1')
    const first = coachTabs['pm2-negative-meaning'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')).toBeTruthy()

    const host = (
      window as unknown as { __primaryCoachHost: { id: { value: string } } }
    ).__primaryCoachHost
    host.id.value = 'pm2-cone-volume'
    await nextTick()
    const nextLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(nextLabel).not.toBe(firstLabel)
    expect(el.querySelector('.verdict')).toBeFalsy()
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    await unmount()
    delete (window as unknown as { __primaryCoachHost?: unknown }).__primaryCoachHost
  })
})

describe('浅色主题覆盖', () => {
  it('小学数学六下专属 css 已为 PrimaryCoach 补充浅色覆盖', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/subjects/primary-math-2/anim/primary-math2.css'), 'utf8')
    expect(css).toContain('.player.primary-coach .lc-diagram-body')
    expect(css).toContain('.player.primary-coach .lc-panel-on')
    expect(css).toContain('.player.primary-coach .lc-progress')
    expect(css).toContain('.player.primary-coach .cc-case-detail')
    expect(css).toContain('.player.primary-coach .lc-step-readout')
    expect(css).toContain('.player.primary-coach .coach-figure')
    expect(css).toContain('.player.primary-coach .coach-figure svg')
  })

  it('31 个小节的例题精讲都渲染内嵌动态示意图', async () => {
    for (const id of allLessonIds) {
      const { el, unmount } = await mountApp(PrimaryCoach, { lessonId: id })
      expect(el.querySelector('.coach-figure svg'), id).toBeTruthy()
      expect(el.querySelector('.cf-head')?.textContent, id).toBeTruthy()
      await unmount()
    }
  })
})
