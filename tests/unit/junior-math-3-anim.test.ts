import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath3 } from '../../src/subjects/junior-math-3'
import { chapters } from '../../src/subjects/junior-math-3/content'
import { coachVisuals } from '../../src/subjects/junior-math-3/anim/coachVisuals'
import CoachFigure from '../../src/subjects/junior-math-3/anim/CoachFigure.vue'
import TriangleLab from '../../src/subjects/junior-math-3/anim/TriangleLab.vue'
import CongruentLab from '../../src/subjects/junior-math-3/anim/CongruentLab.vue'
import AxisLab from '../../src/subjects/junior-math-3/anim/AxisLab.vue'
import PolyLab from '../../src/subjects/junior-math-3/anim/PolyLab.vue'
import FactorLab from '../../src/subjects/junior-math-3/anim/FactorLab.vue'
import FractionLab from '../../src/subjects/junior-math-3/anim/FractionLab.vue'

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
const mergedLessons = juniorMath3.chapters.flatMap((c) => c.lessons)

describe('八年级上册专题交互动画注册', () => {
  it('每个小节至少挂 1 个专属实验台动画，且已全部注册', () => {
    const labKeys = Object.keys(juniorMath3.anims ?? {}).filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(33)
    expect(Object.keys(juniorMath3.anims ?? {})).toHaveLength(66)
    const titles = new Set<string>()
    for (const key of labKeys) {
      const def = juniorMath3.anims?.[key]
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
      for (const a of anims) expect(juniorMath3.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
  })

  it('重点章节交给专门的交互实验台（三角形、全等、轴对称、整式乘法、因式分解、分式）', () => {
    const byLesson = Object.fromEntries(
      juniorMath3.chapters.flatMap((c) => c.lessons).map((l) => [l.id, l.anims ?? []])
    )
    expect(byLesson['j3-triangle-concept']).toEqual(expect.arrayContaining(['triangle-concept', 'j3-triangle-concept-coach']))
    expect(byLesson['j3-topic-triangle']).toEqual(expect.arrayContaining(['triangle-topic', 'triangle-side']))
    expect(byLesson['j3-congruent-sas']).toEqual(expect.arrayContaining(['congruent-sas']))
    expect(byLesson['j3-topic-congruent']).toEqual(expect.arrayContaining(['congruent-model', 'congruent-sas']))
    expect(byLesson['j3-angle-bisector']).toEqual(expect.arrayContaining(['angle-bisector']))
    expect(byLesson['j3-shortest-path']).toEqual(expect.arrayContaining(['axis-shortest']))
    expect(byLesson['j3-perfect-square']).toEqual(expect.arrayContaining(['poly-perfect']))
    expect(byLesson['j3-topic-factor']).toEqual(expect.arrayContaining(['factor-topic', 'factor-formula']))
    expect(byLesson['j3-fraction-equation']).toEqual(expect.arrayContaining(['fraction-equation']))
  })

  it('例题精讲 132 页均配置了动态示意图，模式合法', () => {
    const lessonIds = allLessons.map((l) => l.id)
    expect(Object.keys(coachVisuals).sort()).toEqual([...lessonIds].sort())
    let total = 0
    for (const id of lessonIds) {
      const list = coachVisuals[id]
      expect(list, id).toHaveLength(4)
      for (const v of list) {
        total += 1
        expect(v.caption.length, id).toBeGreaterThan(2)
        expect(['triangle', 'congruent', 'axis', 'algebra', 'factor', 'fraction']).toContain(v.kind)
      }
    }
    expect(total).toBe(132)
  })
})

describe('六个互动实验台均可运行并清理 rAF', () => {
  const labs: Array<[string, Component]> = [
    ['TriangleLab', TriangleLab],
    ['CongruentLab', CongruentLab],
    ['AxisLab', AxisLab],
    ['PolyLab', PolyLab],
    ['FactorLab', FactorLab],
    ['FractionLab', FractionLab]
  ]
  for (const [name, component] of labs) {
    it(`${name} 渲染 SVG、滑块与四档倍速，播放/暂停/卸载清理 rAF`, async () => {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.jm3-lab')).toBeTruthy()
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

  it('六个实验台的全部标签页都能切换并保持 SVG 渲染', async () => {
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

  it('TriangleLab 可调第三边判断能否组成三角形', async () => {
    const { el, unmount } = await mountApp(TriangleLab, { initialTab: 'side', only: ['side'], title: '三边关系' })
    expect(el.querySelector('.formula')?.textContent).toContain('能组成三角形')
    await setRange(el, '第三边 c', 12)
    expect(el.querySelector('.formula')?.textContent).toContain('不能组成三角形')
    await unmount()
  })

  it('CongruentLab 可调夹角、切换 SSA 反例与全等模型', async () => {
    const { el, unmount } = await mountApp(CongruentLab, { initialTab: 'sas', only: ['sas'], title: 'SAS' })
    await setRange(el, '夹角', 90)
    expect(el.querySelector('.formula')?.textContent).toContain('90°')
    await unmount()

    const sss = await mountApp(CongruentLab, { initialTab: 'sss', only: ['sss'], title: 'SSS' })
    findButton(sss.el, 'SSA 反例').click()
    await nextTick()
    expect(sss.el.textContent).toContain('SSA 不能判定全等')
    await sss.unmount()

    const model = await mountApp(CongruentLab, { initialTab: 'model', only: ['model'], title: '模型' })
    findButton(model.el, '手拉手模型').click()
    await nextTick()
    expect(model.el.textContent).toContain('△ABD ≌ △ACE')
    findButton(model.el, '一线三等角').click()
    await nextTick()
    expect(model.el.querySelector('svg.lab-svg')).toBeTruthy()
    await model.unmount()
  })

  it('AxisLab 支持折叠、垂直平分线、坐标对称与将军饮马切换', async () => {
    const { el, unmount } = await mountApp(AxisLab, { initialTab: 'coord', only: ['coord'], title: '坐标对称' })
    await setRange(el, '横坐标', 4)
    expect(el.querySelector('.formula')?.textContent).toContain('(4,')
    await unmount()

    const perp = await mountApp(AxisLab, { initialTab: 'perp', only: ['perp'], title: '垂直平分线' })
    expect(perp.el.textContent).toContain('PA = PB')
    await setRange(perp.el, '偏移', 40)
    expect(perp.el.textContent).toContain('PA ≠ PB')
    await perp.unmount()

    const short = await mountApp(AxisLab, { initialTab: 'shortest', only: ['shortest'], title: '最短路径' })
    findButton(short.el, '异侧：直接连').click()
    await nextTick()
    expect(short.el.querySelector('.formula')?.textContent).toContain('直接连接 AB')
    await short.unmount()
  })

  it('PolyLab 改变指数时实时更新同底数幂相乘结果，并支持公式变形切换', async () => {
    const { el, unmount } = await mountApp(PolyLab, { initialTab: 'power', only: ['power'], title: '同底数幂' })
    expect(el.querySelector('.formula')?.textContent).toContain('a³')
    await setRange(el, '指数 m', 4)
    expect(el.querySelector('.formula')?.textContent).toContain('a⁴')
    await unmount()

    const pp = await mountApp(PolyLab, { initialTab: 'powerpower', only: ['powerpower'], title: '幂的乘方' })
    findButton(pp.el, '积的乘方').click()
    await nextTick()
    expect(pp.el.querySelector('.formula')?.textContent).toContain('(ab)')
    findButton(pp.el, '负号的幂').click()
    await nextTick()
    expect(pp.el.textContent).toContain('偶次幂是正数')
    await pp.unmount()

    const perf = await mountApp(PolyLab, { initialTab: 'perfect', only: ['perfect'], title: '完全平方' })
    findButton(perf.el, '公式变形').click()
    await nextTick()
    expect(perf.el.querySelector('.formula')?.textContent).toContain('4ab')
    await perf.unmount()
  })

  it('FactorLab 改变公因式与公式参数，并切换综合模型', async () => {
    const { el, unmount } = await mountApp(FactorLab, { initialTab: 'common', only: ['common'], title: '提公因式' })
    await setRange(el, 'a =', 4)
    expect(el.querySelector('.formula')?.textContent).toContain('12 + 9')
    await unmount()

    const fm = await mountApp(FactorLab, { initialTab: 'formula', only: ['formula'], title: '公式法' })
    findButton(fm.el, '完全平方').click()
    await nextTick()
    expect(fm.el.querySelector('.formula')?.textContent).toContain('(a + b)²')
    findButton(fm.el, '十字相乘（拓展）').click()
    await nextTick()
    expect(fm.el.querySelector('.formula')?.textContent).toContain('(x + p)(x + q)')
    await fm.unmount()

    const topic = await mountApp(FactorLab, { initialTab: 'topic', only: ['topic'], title: '综合' })
    findButton(topic.el, '整体代换').click()
    await nextTick()
    expect(topic.el.textContent).toContain('x² + y²')
    findButton(topic.el, '三角形三边关系').click()
    await nextTick()
    expect(topic.el.textContent).toContain('三边关系')
    await topic.unmount()
  })

  it('FractionLab 分母为零时提示无意义，并支持分式方程验根', async () => {
    const { el, unmount } = await mountApp(FractionLab, { initialTab: 'concept', only: ['concept'], title: '分式概念' })
    await setRange(el, 'x =', 2)
    expect(el.querySelector('.formula')?.textContent).toContain('无意义')
    await unmount()

    const eq = await mountApp(FractionLab, { initialTab: 'equation', only: ['equation'], title: '分式方程' })
    expect(eq.el.querySelector('.formula')?.textContent).toContain('是原方程的解')
    await setRange(eq.el, 'a =', 2)
    expect(eq.el.querySelector('.formula')?.textContent).toContain('无解')
    await eq.unmount()

    const add = await mountApp(FractionLab, { initialTab: 'add', only: ['add'], title: '加减' })
    expect(add.el.textContent).toContain('最简公分母')
    const addBefore = add.el.querySelector('.formula')?.textContent ?? ''
    await setRange(add.el, '系数 k', 3)
    expect(add.el.querySelector('.formula')?.textContent).not.toBe(addBefore)
    await add.unmount()
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  it('随步骤与播放进度渲染动态 SVG，并支持滑块调节', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      lessonId: 'j3-triangle-concept',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()
    expect(el.querySelector('.cf-head')?.textContent).toContain('数三角形')
    const svgBefore = el.querySelector('.coach-figure svg')?.innerHTML ?? ''
    const labelBefore = el.querySelector('.cf-sliders label span')?.textContent ?? ''
    await setRange(el, '底边分点数', 5)
    expect(el.querySelector('.cf-sliders label span')?.textContent).not.toBe(labelBefore)
    expect(el.querySelector('.cf-sliders label span')?.textContent).toContain('5')
    expect(el.querySelector('.coach-figure svg')?.innerHTML).not.toBe(svgBefore)
    await unmount()
  })

  it('六类学科图形都能渲染（三角形、全等、轴对称、整式、因式分解、分式）', async () => {
    const cases: Array<[string, number]> = [
      ['j3-triangle-concept', 0],
      ['j3-congruent-concept', 0],
      ['j3-axis-concept', 0],
      ['j3-power-multiply', 0],
      ['j3-factor-common', 0],
      ['j3-fraction-concept', 0]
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
    expect(seen.size).toBeGreaterThanOrEqual(20)
  })

  it('初二八上专属 CSS 覆盖实验台与 CoachFigure 的深浅主题变量与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math-3/anim/junior-math3.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm3-lab',
      '.jm3-lab svg.lab-svg',
      '.player.junior-coach .coach-figure',
      '.app-root.theme-light .player.jm3-lab',
      '.app-root.theme-light .player.junior-coach .coach-figure'
    ]) {
      expect(css, selector).toContain(selector)
    }
    expect(css).toContain('--j3-bg: #ffffff')
  })
})
