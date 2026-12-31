import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath6 } from '../../src/subjects/junior-math-6'
import { chapters } from '../../src/subjects/junior-math-6/content'
import { coachVisuals } from '../../src/subjects/junior-math-6/anim/coachVisuals'
import CoachFigure from '../../src/subjects/junior-math-6/anim/CoachFigure.vue'
import SimilarLab from '../../src/subjects/junior-math-6/anim/SimilarLab.vue'
import TrigLab from '../../src/subjects/junior-math-6/anim/TrigLab.vue'
import ViewModelLab from '../../src/subjects/junior-math-6/anim/ViewModelLab.vue'
import ProbabilityLab from '../../src/subjects/junior-math-6/anim/ProbabilityLab.vue'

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

async function setRange(el: Element, labelText: string, value: number) {
  const labels = [...el.querySelectorAll('.sliders label, .cf-sliders label')] as HTMLElement[]
  const target = labels.find((l) => l.textContent?.includes(labelText))
  if (!target) throw new Error(`未找到滑块：${labelText}`)
  const input = target.querySelector('input[type="range"]') as HTMLInputElement
  input.value = String(value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
}

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

const allLessons = chapters.flatMap((c) => c.lessons)
const mergedLessons = juniorMath6.chapters.flatMap((c) => c.lessons)

describe('九年级下册专题交互动画注册', () => {
  it('每个小节至少挂 1 个专属实验台动画，且已全部注册', () => {
    const labKeys = Object.keys(juniorMath6.anims ?? {}).filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(17)
    expect(Object.keys(juniorMath6.anims ?? {})).toHaveLength(34)
    const titles = new Set<string>()
    for (const key of labKeys) {
      const def = juniorMath6.anims?.[key]
      expect(def, key).toBeTruthy()
      const title = def?.props?.title
      expect(typeof title, key).toBe('string')
      expect(titles.has(title as string), `重复动画标题 ${title}`).toBe(false)
      titles.add(title as string)
    }
    for (const lesson of mergedLessons) {
      const anims = lesson.anims ?? []
      expect(anims.length, lesson.id).toBeGreaterThanOrEqual(2)
      const labAnims = anims.filter((a) => !a.endsWith('-coach'))
      expect(labAnims.length, `${lesson.id} 应有专属交互动画`).toBeGreaterThanOrEqual(1)
      for (const a of anims) expect(juniorMath6.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
  })

  it('各章重点小节交给对应交互实验台（相似、锐角三角函数、投影与视图、随机事件的概率）', () => {
    const byLesson = Object.fromEntries(
      juniorMath6.chapters.flatMap((c) => c.lessons).map((l) => [l.id, l.anims ?? []])
    )
    expect(byLesson['j6-similar-concept']).toEqual(expect.arrayContaining(['similar-concept', 'j6-similar-concept-coach']))
    expect(byLesson['j6-similar-judge']).toEqual(expect.arrayContaining(['similar-judge']))
    expect(byLesson['j6-trig-concept']).toEqual(expect.arrayContaining(['trig-concept']))
    expect(byLesson['j6-trig-special']).toEqual(expect.arrayContaining(['trig-special']))
    expect(byLesson['j6-projection']).toEqual(expect.arrayContaining(['view-projection']))
    expect(byLesson['j6-view-restore']).toEqual(expect.arrayContaining(['view-restore']))
    expect(byLesson['j6-prob-event']).toEqual(expect.arrayContaining(['prob-event']))
    expect(byLesson['j6-prob-list']).toEqual(expect.arrayContaining(['prob-list']))
  })

  it('例题精讲 68 页均配置了动态示意图，模式和类型合法', () => {
    const lessonIds = allLessons.map((l) => l.id)
    expect(Object.keys(coachVisuals).sort()).toEqual([...lessonIds].sort())
    let total = 0
    for (const id of lessonIds) {
      const list = coachVisuals[id]
      expect(list, id).toHaveLength(4)
      for (const v of list) {
        total += 1
        expect(v.caption.length, id).toBeGreaterThan(2)
        expect(['similar', 'trig', 'view', 'prob']).toContain(v.kind)
      }
    }
    expect(total).toBe(68)
  })
})

describe('四个互动实验台均可运行并清理 rAF', () => {
  const labs: Array<[string, Component]> = [
    ['SimilarLab', SimilarLab],
    ['TrigLab', TrigLab],
    ['ViewModelLab', ViewModelLab],
    ['ProbabilityLab', ProbabilityLab]
  ]
  for (const [name, component] of labs) {
    it(`${name} 渲染 SVG、滑块与四档倍速，播放/暂停/卸载清理 rAF`, async () => {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.jm6-lab')).toBeTruthy()
      expect(el.querySelector('svg.lab-svg')).toBeTruthy()
      expect(el.querySelectorAll('.tabs button').length).toBeGreaterThanOrEqual(1)
      expect(el.querySelectorAll('.sliders input[type="range"]').length).toBeGreaterThanOrEqual(1)
      expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
        '0.2×',
        '0.5×',
        '1×',
        '2×'
      ])
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      let now = 1000
      for (let i = 0; i < 20; i++) {
        flushFrame(now)
        now += 60
      }
      await nextTick()
      findButton(el, '暂停').click()
      await nextTick()
      expect(frames.size).toBe(0)
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      await unmount()
      expect(frames.size).toBe(0)
    })
  }

  it('四个实验台的全部标签页都能切换并保持 SVG 渲染', async () => {
    for (const [name, component] of labs) {
      const { el, unmount } = await mountApp(component)
      const tabButtons = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
      for (const btn of tabButtons) {
        btn.click()
        await nextTick()
        expect(el.querySelector('svg.lab-svg'), `${name} 标签 ${btn.textContent?.trim()}`).toBeTruthy()
      }
      await unmount()
    }
  })

  it('SimilarLab 改变比例时同步更新相似比与平行线分线段结论', async () => {
    const { el, unmount } = await mountApp(SimilarLab, { initialTab: 'concept', only: ['concept'], title: '图形的相似' })
    expect(el.querySelector('.formula')?.textContent).toContain('相似比 k = 1.5')
    await setRange(el, '相似比 k', 2)
    expect(el.querySelector('.formula')?.textContent).toContain('1 : 2')
    const { el: el2, unmount: unmount2 } = await mountApp(SimilarLab, { initialTab: 'parallel', only: ['parallel'], title: '平行线' })
    expect(el2.querySelector('.formula')?.textContent).toContain('AD : DB = 1 : 2')
    await setRange(el2, 'AD : DB', 4)
    expect(el2.querySelector('.formula')?.textContent).toContain('AD : DB = 1 : 4')
    await unmount2()
    await unmount()
  })

  it('TrigLab 改变锐角与斜边时更新三角函数值和直角三角形元素', async () => {
    const { el, unmount } = await mountApp(TrigLab, { initialTab: 'concept', only: ['concept'], title: '锐角三角函数' })
    expect(el.querySelector('.formula')?.textContent).toContain('∠A = 37°')
    await setRange(el, '锐角 ∠A', 45)
    expect(el.querySelector('.formula')?.textContent).toContain('∠A = 45°')
    expect(el.querySelector('.readout')?.textContent).toContain('sin²A + cos²A = 1')
    const { el: el2, unmount: unmount2 } = await mountApp(TrigLab, { initialTab: 'solve', only: ['solve'], title: '解直角三角形' })
    expect(el2.querySelector('.formula')?.textContent).toContain('∠B = 60°')
    expect(el2.querySelector('.formula')?.textContent).toContain('a = c·sinA = 5')
    await setRange(el2, '斜边 c', 12)
    expect(el2.querySelector('.formula')?.textContent).toContain('a = c·sinA = 6')
    await unmount2()
    await unmount()
  })

  it('ViewModelLab 改变投影与三视图参数时更新影长、尺寸和圆锥体积', async () => {
    const { el, unmount } = await mountApp(ViewModelLab, { initialTab: 'projection', only: ['projection'], title: '投影' })
    expect(el.querySelector('.formula')?.textContent).toContain('影长 = h/tanθ = 3')
    await setRange(el, '太阳高度角', 30)
    expect(el.querySelector('.formula')?.textContent).toContain('5.2')
    const { el: el2, unmount: unmount2 } = await mountApp(ViewModelLab, { initialTab: 'draw', only: ['draw'], title: '三视图' })
    expect(el2.querySelector('.formula')?.textContent).toContain('主视图 5×4，左视图 3×4，俯视图 5×3')
    await setRange(el2, '长', 6)
    expect(el2.querySelector('.formula')?.textContent).toContain('主视图 6×4')
    const { el: el3, unmount: unmount3 } = await mountApp(ViewModelLab, { initialTab: 'restore', only: ['restore'], title: '还原几何体' })
    expect(el3.querySelector('.formula')?.textContent).toContain('V = 16.76')
    await setRange(el3, '底面半径 r', 3)
    expect(el3.querySelector('.formula')?.textContent).toContain('V = 37.7')
    await unmount3()
    await unmount2()
    await unmount()
  })

  it('ProbabilityLab 改变球数、扇形份数、事件与试验次数时更新概率与频率', async () => {
    const { el, unmount } = await mountApp(ProbabilityLab, { initialTab: 'event', only: ['event'], title: '随机事件' })
    expect(el.querySelector('.formula')?.textContent).toContain('红球 3 个、白球 2 个')
    await setRange(el, '红球数', 5)
    expect(el.querySelector('.formula')?.textContent).toContain('红球 5 个、白球 2 个')
    expect(el.querySelector('.formula')?.textContent).toContain('较大')
    const { el: el2, unmount: unmount2 } = await mountApp(ProbabilityLab, { initialTab: 'concept', only: ['concept'], title: '概率' })
    expect(el2.querySelector('.formula')?.textContent).toContain('3/12 = 0.25')
    await setRange(el2, '红色扇形份数', 6)
    expect(el2.querySelector('.formula')?.textContent).toContain('6/12 = 0.5')
    const { el: el3, unmount: unmount3 } = await mountApp(ProbabilityLab, { initialTab: 'list', only: ['list'], title: '列举法' })
    expect(el3.querySelector('.formula')?.textContent).toContain('1/4 = 0.25')
    await setRange(el3, '目标事件编号', 2)
    expect(el3.querySelector('.formula')?.textContent).toContain('2/4 = 0.5')
    const { el: el4, unmount: unmount4 } = await mountApp(ProbabilityLab, { initialTab: 'frequency', only: ['frequency'], title: '频率' })
    expect(el4.querySelector('.formula')?.textContent).toContain('n = 200')
    await setRange(el4, '试验次数 n', 500)
    expect(el4.querySelector('.formula')?.textContent).toContain('n = 500')
    await unmount4()
    await unmount3()
    await unmount2()
    await unmount()
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  it('随步骤与播放进度渲染动态 SVG，并支持滑块调节', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      lessonId: 'j6-similar-concept',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()
    expect(el.querySelector('.cf-readout')?.textContent).toContain('图形的相似')
    const svgBefore = el.querySelector('.coach-figure svg')?.innerHTML ?? ''
    const labelBefore = el.querySelector('.cf-sliders label span')?.textContent ?? ''
    await setRange(el, '相似比 / 比例 k', 3)
    expect(el.querySelector('.cf-sliders label span')?.textContent).not.toBe(labelBefore)
    expect(el.querySelector('.cf-sliders label span')?.textContent).toContain('3')
    expect(el.querySelector('.coach-figure svg')?.innerHTML).not.toBe(svgBefore)
    await unmount()
  })

  it('四类学科图形都能渲染（相似、锐角三角函数、投影与视图、概率）', async () => {
    const cases: Array<[string, number]> = [
      ['j6-similar-concept', 0],
      ['j6-trig-concept', 0],
      ['j6-projection', 0],
      ['j6-prob-event', 0]
    ]
    for (const [lessonId, tabIndex] of cases) {
      const { el, unmount } = await mountApp(CoachFigure, {
        lessonId,
        tabIndex,
        step: 1,
        progress: 0.4,
        playing: true
      })
      expect(el.querySelector('svg'), lessonId).toBeTruthy()
      expect(el.querySelector('.cf-readout')?.textContent, lessonId).toContain('步骤 2 / 4')
      await unmount()
    }
  })

  it('coachVisuals 中每一种 kind + mode 组合都能渲染出动态 SVG', async () => {
    const seen = new Set<string>()
    for (const [lessonId, list] of Object.entries(coachVisuals)) {
      for (let i = 0; i < list.length; i++) {
        const v = list[i]
        const key = `${v.kind}:${v.mode}`
        if (seen.has(key)) continue
        seen.add(key)
        const { el, unmount } = await mountApp(CoachFigure, {
          lessonId,
          tabIndex: i,
          step: 1,
          progress: 0.3,
          playing: false
        })
        expect(el.querySelector('svg'), key).toBeTruthy()
        await unmount()
      }
    }
    expect(seen.size).toBe(17)
  })

  it('初三九下专属 CSS 覆盖实验台与 CoachFigure 的深浅主题变量与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math-6/anim/junior-math6.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm6-lab',
      '.jm6-lab svg.lab-svg',
      '.player.junior-coach .coach-figure',
      '.app-root.theme-light .player.jm6-lab',
      '.app-root.theme-light .player.junior-coach .coach-figure'
    ]) {
      expect(css, selector).toContain(selector)
    }
    expect(css).toContain('--j6-bg: #ffffff')
  })
})
