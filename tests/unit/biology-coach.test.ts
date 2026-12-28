import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type Component } from 'vue'
import BioCoach from '../../src/subjects/biology/anim/BioCoach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/biology/anim/coachData'
import Mitosis from '../../src/subjects/biology/anim/Mitosis.vue'
import MembraneTransport from '../../src/subjects/biology/anim/MembraneTransport.vue'
import CellExplore from '../../src/subjects/biology/anim/CellExplore.vue'
import CellularRespiration from '../../src/subjects/biology/anim/CellularRespiration.vue'
import AtpCycle from '../../src/subjects/biology/anim/AtpCycle.vue'
import CellMembrane from '../../src/subjects/biology/anim/CellMembrane.vue'
import { chapters } from '../../src/subjects/biology/content'
import { exercisesCoach } from '../../src/subjects/biology/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/biology/exercisesComprehensive'
import { biology } from '../../src/subjects/biology'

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

describe('高一上生物通用例题精讲数据', () => {
  it('19 个小节各有 4 个标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...allLessonIds].sort())
    expect(coachLessonIds).toHaveLength(19)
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
        const letters = [...tab.answer]
        expect(letters.length, tab.key).toBeGreaterThanOrEqual(1)
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        expect(new Set(letters).size, tab.key).toBe(letters.length)
        if (tab.multiple) expect(letters.length, tab.key).toBeGreaterThanOrEqual(2)
        else expect(letters, tab.key).toHaveLength(1)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
      }
    }
    expect(pages).toBe(76)
    expect(keys.size).toBe(76)
  })

  it('19 个小节正文均已扩写，含典型例题、易错/高考标记和精讲指引', () => {
    for (const id of allLessonIds) {
      const lesson = allLessons.find((l) => l.id === id)!
      expect(lesson.body.length, id).toBeGreaterThan(1200)
      expect(lesson.body, id).toContain('典型例题')
      expect(lesson.body, id).toContain('📌')
      expect(lesson.body, id).toContain('> ⚠️')
      expect(lesson.body, id).toContain('> 🎯')
      const merged = biology.chapters.flatMap((c) => c.lessons).find((l) => l.id === id)!
      expect(merged.anims, id).toContain(`${id}-coach`)
      expect(biology.anims?.[`${id}-coach`], id).toBeTruthy()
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
        } else {
          expect(ex.type, ex.id).toBe('short')
          expect(ex.autoGradable, ex.id).toBe(false)
        }
      }
      const merged = biology.exercises?.[lessonId] ?? []
      for (let i = 1; i <= 4; i++) {
        expect(merged.some((e) => e.id === `${lessonId}-c${i}`), `${lessonId}-c${i}`).toBe(true)
      }
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(4)
    }
    expect(count).toBe(76)
  })

  it('综合题新增 6 道重点多问综合题，题库与动画数量统计正确', () => {
    const comp = Object.values(exercisesComprehensive).flat()
    expect(comp).toHaveLength(24)
    for (const id of ['b1-c4', 'b2-c4', 'b3-c4', 'b4-c4', 'b5-c4', 'b6-c4']) {
      const ex = comp.find((e) => e.id === id)
      expect(ex, id).toBeTruthy()
      expect(ex!.tags, id).toContain('重点题型')
      expect(ex!.type, id).toBe('short')
      expect(ex!.autoGradable, id).toBe(false)
      expect(ex!.answer.length, id).toBeGreaterThan(10)
      expect(ex!.analysis?.length ?? 0, id).toBeGreaterThan(30)
      const merged = Object.values(biology.exercises ?? {})
        .flat()
        .find((e) => e.id === id)
      expect(merged, id).toBeTruthy()
    }

    const practice = Object.values(biology.exercises ?? {}).flat()
    const unit = biology.chapters.flatMap((c) => c.exercises ?? [])
    expect(practice).toHaveLength(328)
    expect(unit).toHaveLength(60)
    expect(practice.length + unit.length).toBe(388)
    expect(practice.filter((e) => e.tags?.includes('重点题型'))).toHaveLength(82)

    expect(Object.keys(biology.anims ?? {})).toHaveLength(38)
    const referenced = new Set<string>()
    for (const c of biology.chapters) {
      for (const l of c.lessons) {
        const anims = l.anims ?? []
        expect(new Set(anims).size, l.id).toBe(anims.length)
        for (const a of anims) referenced.add(a)
      }
    }
    for (const a of referenced) expect(biology.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
  })
})

describe('BioCoach 通用例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(BioCoach, { lessonId: 'cell-unit' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    const first = coachTabs['cell-unit'][0]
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
    const steps = coachTabs['cell-unit'][1].steps
    expect(el.querySelector('.step.active')?.textContent).toContain(steps[0].slice(0, 8))
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(BioCoach, { lessonId: 'cell-unit' })
    const steps = coachTabs['cell-unit'][0].steps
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
    const nextSteps = coachTabs['cell-unit'][2].steps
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
        const id = ref('cell-unit')
        const api = { id }
        ;(window as unknown as { __bioCoachHost?: typeof api }).__bioCoachHost = api
        return () => h(BioCoach, { lessonId: id.value })
      }
    })
    const { el, unmount } = await mountApp(Host)
    const firstLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(firstLabel).toContain('例 1')
    const first = coachTabs['cell-unit'][0]
    const wrongKey = first.options.find((o) => o.key !== first.answer)!.key
    findButtonStartingWith(el, `${wrongKey}.`).click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')).toBeTruthy()

    const host = (window as unknown as { __bioCoachHost: { id: { value: string } } }).__bioCoachHost
    host.id.value = 'photosynthesis'
    await nextTick()
    const nextLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(nextLabel).not.toBe(firstLabel)
    expect(el.querySelector('.verdict')).toBeFalsy()
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    await unmount()
    delete (window as unknown as { __bioCoachHost?: unknown }).__bioCoachHost
  })
})

describe('旧动画补齐统一播放倍速与 rAF 清理', () => {
  it('所有带播放控制的旧动画均接入 PlaybackSpeedControl 与 scalePlaybackDelta', () => {
    const files = [
      'Mitosis.vue',
      'MembraneTransport.vue',
      'CellExplore.vue',
      'CellularRespiration.vue',
      'AtpCycle.vue',
      'CellMembrane.vue'
    ]
    for (const file of files) {
      const src = fs.readFileSync(
        path.join(process.cwd(), 'src/subjects/biology/anim', file),
        'utf8'
      )
      expect(src, file).toContain('PlaybackSpeedControl')
      expect(src, file).toContain('scalePlaybackDelta')
      expect(src, file).toContain('requestAnimationFrame')
      expect(src, file).toContain('cancelAnimationFrame')
      expect(src, file).toContain('onBeforeUnmount')
      expect(src, file).not.toMatch(/window\.setInterval|window\.setTimeout/)
    }
  })

  it('Mitosis 自动演示支持倍速、暂停与重置，清理 rAF', async () => {
    const { el, unmount } = await mountApp(Mitosis)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.querySelector('.name-row b')?.textContent).not.toBe('分裂间期')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('.name-row b')?.textContent).toBe('分裂间期')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('MembraneTransport 自动播放支持倍速、暂停与切换模式，卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(MembraneTransport, { initialMode: 'passive' })
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    flushFrame(1000)
    flushFrame(1050)
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '主动运输').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('CellExplore 分泌蛋白路线自动演示支持倍速、暂停、重置与卸载清理', async () => {
    const { el, unmount } = await mountApp(CellExplore)
    expect(frames.size).toBe(0)
    findButton(el, '分泌蛋白路线').click()
    await nextTick()
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 80; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.flow-step.on b')?.textContent).toBe('细胞外')

    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('.flow-step.on b')?.textContent).toBe('核糖体')
    findButton(el, '下一步').click()
    await nextTick()
    expect(el.querySelector('.flow-step.on b')?.textContent).toBe('内质网')
    findButton(el, '上一步').click()
    await nextTick()
    expect(el.querySelector('.flow-step.on b')?.textContent).toBe('核糖体')

    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '自动演示').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('CellularRespiration 有氧呼吸自动播放支持倍速、暂停、切换标签与卸载清理', async () => {
    const { el, unmount } = await mountApp(CellularRespiration)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.querySelector('.step-card.on')?.textContent ?? el.textContent).toContain('第二阶段')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(el.textContent).toContain('第一阶段')

    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '无氧呼吸').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '有氧呼吸').click()
    await nextTick()
    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('AtpCycle 自动播放支持倍速、暂停、单步、重置与卸载清理', async () => {
    const { el, unmount } = await mountApp(AtpCycle)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const title = () => el.querySelector('.m-title')?.textContent ?? ''
    expect(title()).toContain('ATP')
    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 25; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(title()).toContain('ADP')

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '单步切换').click()
    await nextTick()
    expect(title()).toContain('ATP')
    findButton(el, '重置').click()
    await nextTick()
    expect(title()).toContain('ATP')

    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('CellMembrane 模拟膜流动支持倍速、停止、切换标签与卸载清理', async () => {
    const { el, unmount } = await mountApp(CellMembrane)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    findButton(el, '模拟膜流动').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    flushFrame(1000)
    flushFrame(1050)
    await nextTick()
    const lipid = el.querySelector('.lipid') as SVGElement | null
    expect(lipid?.style.transform ?? lipid?.getAttribute('style') ?? '').toContain('translateX')

    findButton(el, '停止模拟').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '模拟膜流动').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '三大功能').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '流动镶嵌模型').click()
    await nextTick()
    findButton(el, '模拟膜流动').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('浅色主题覆盖', () => {
  it('生物专属 css 已为 BioCoach 补充浅色覆盖', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/subjects/biology/anim/biology.css'), 'utf8')
    expect(css).toContain('.player.bio-coach .lc-diagram-body')
    expect(css).toContain('.player.bio-coach .lc-panel-on')
    expect(css).toContain('.player.bio-coach .lc-progress')
    expect(css).toContain('.player.bio-coach .cc-case-detail')
    expect(css).toContain('.player.bio-coach .lc-step-readout')
  })
})
