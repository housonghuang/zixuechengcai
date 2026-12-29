import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath } from '../../src/subjects/junior-math'
import { chapters } from '../../src/subjects/junior-math/content'
import NumberLineLab from '../../src/subjects/junior-math/anim/NumberLineLab.vue'
import RationalOpsLab from '../../src/subjects/junior-math/anim/RationalOpsLab.vue'
import AlgebraLab from '../../src/subjects/junior-math/anim/AlgebraLab.vue'
import PolyLab from '../../src/subjects/junior-math/anim/PolyLab.vue'
import EquationLab from '../../src/subjects/junior-math/anim/EquationLab.vue'
import GeometryLab from '../../src/subjects/junior-math/anim/GeometryLab.vue'
import RationalBasicsLab from '../../src/subjects/junior-math/anim/RationalBasicsLab.vue'
import SolidMotionLab from '../../src/subjects/junior-math/anim/SolidMotionLab.vue'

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
  const labels = [...el.querySelectorAll('.sliders label')] as HTMLElement[]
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
const mergedLessons = juniorMath.chapters.flatMap((c) => c.lessons)

describe('七年级上册动画审计与新增', () => {
  it('每个小节都有专属交互动画，新增动画已注册且标题不重复', () => {
    const allKeys = Object.keys(juniorMath.anims ?? {})
    const labKeys = allKeys.filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(29)
    expect(allKeys).toHaveLength(63)
    for (const l of mergedLessons) {
      const anims = l.anims ?? []
      expect(anims.some((a) => !a.endsWith('-coach')), `${l.id} 缺专属交互动画`).toBe(true)
      for (const a of anims) expect(juniorMath.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
    const titles = labKeys
      .map((k) => juniorMath.anims?.[k]?.props?.title)
      .filter((t): t is string => typeof t === 'string')
    expect(new Set(titles).size).toBe(titles.length)
    expect(titles).toEqual(
      expect.arrayContaining(['正负数与相反意义的量', '有理数的分类', '点动成线、线动成面、面动成体', '立体图形展开图与三视图'])
    )
  })

  it('正负数与有理数分类实验室：标签切换、滑块/按钮交互、播放/倍速与 rAF 清理', async () => {
    const { el, unmount } = await mountApp(RationalBasicsLab)
    expect(el.querySelector('svg.lab-svg')).toBeTruthy()
    expect(el.querySelectorAll('.tabs button')).toHaveLength(2)
    expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
      '0.2×',
      '0.5×',
      '1×',
      '2×'
    ])
    expect(el.textContent).toContain('温度')
    await setRange(el, '变化量', -6)
    expect(el.textContent).toContain('−6 ℃')
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 15; i++) {
      flushFrame(now)
      now += 60
    }
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '海拔').click()
    await nextTick()
    expect(el.textContent).toContain('海平面')
    findButton(el, '收支').click()
    await nextTick()
    expect(el.textContent).toContain('基准 0 元')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.textContent).toContain('当前分类')
    findButton(el, '负分数').click()
    await nextTick()
    expect(el.textContent).toContain('−2/3')
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('立体图形实验室：点线面体、展开图、三视图均可切换，展开进度滑块生效', async () => {
    const { el, unmount } = await mountApp(SolidMotionLab)
    expect(el.querySelector('svg.lab-svg')).toBeTruthy()
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    expect(el.textContent).toContain('点动成线')
    findButton(el, '线动成面').click()
    await nextTick()
    expect(el.textContent).toContain('线动成面：一条线段平移')
    findButton(el, '面动成体').click()
    await nextTick()
    expect(el.textContent).toContain('旋转角')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.textContent).toContain('圆柱：侧面展开图是长方形')
    await setRange(el, '展开进度', 1)
    expect(el.textContent).toContain('1.00')
    findButton(el, '圆锥').click()
    await nextTick()
    expect(el.textContent).toContain('侧面展开图是扇形')
    findButton(el, '正方体').click()
    await nextTick()
    expect(el.textContent).toContain('隔一相对')
    tabs[2].click()
    await nextTick()
    expect(el.textContent).toContain('当前视图')
    findButton(el, '左视图').click()
    await nextTick()
    expect(el.textContent).toContain('左视图（从左面看）')
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('原有 6 个实验台的全部标签页都渲染 SVG 实验图（其中 4 个已补齐动态示意图）', async () => {
    const labs: Array<[string, Component]> = [
      ['NumberLineLab', NumberLineLab],
      ['RationalOpsLab', RationalOpsLab],
      ['AlgebraLab', AlgebraLab],
      ['PolyLab', PolyLab],
      ['EquationLab', EquationLab],
      ['GeometryLab', GeometryLab]
    ]
    for (const [name, component] of labs) {
      const { el, unmount } = await mountApp(component)
      const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
      expect(tabs.length, name).toBeGreaterThanOrEqual(2)
      for (const btn of tabs) {
        btn.click()
        await nextTick()
        expect(el.querySelector('svg'), `${name} 标签 ${btn.textContent?.trim()}`).toBeTruthy()
      }
      await unmount()
    }
  })

  it('有理数运算、代数式、整式、方程实验室支持交互更新且 SVG 随参数变化', async () => {
    const ops = await mountApp(RationalOpsLab)
    expect(ops.el.querySelector('svg.lab-svg')).toBeTruthy()
    await setRange(ops.el, 'a =', 4)
    await setRange(ops.el, 'b =', -3)
    expect(ops.el.textContent).toContain('(4) + (-3) = 1')
    const opsTabs = [...ops.el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    opsTabs[1].click()
    await nextTick()
    expect(ops.el.textContent).toContain('异号得负')
    opsTabs[2].click()
    await nextTick()
    expect(ops.el.querySelector('svg.lab-svg')).toBeTruthy()
    await ops.unmount()

    const alg = await mountApp(AlgebraLab)
    expect(alg.el.querySelector('svg.lab-svg')).toBeTruthy()
    await setRange(alg.el, 'x =', 7)
    expect(alg.el.textContent).toContain('当 x = 7 时')
    await alg.unmount()

    const poly = await mountApp(PolyLab)
    expect(poly.el.querySelector('svg.lab-svg')).toBeTruthy()
    const polyTabs = [...poly.el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    polyTabs[2].click()
    await nextTick()
    expect(poly.el.querySelector('svg.lab-svg')).toBeTruthy()
    await poly.unmount()

    const eq = await mountApp(EquationLab)
    expect(eq.el.querySelector('svg.lab-svg')).toBeTruthy()
    findButton(eq.el, '等式性质').click()
    await nextTick()
    findButton(eq.el, '下一步').click()
    await nextTick()
    expect(eq.el.querySelector('.step.active')?.textContent).toContain('3x = 12')
    await eq.unmount()
  })

  it('七上专属 CSS 覆盖新实验台深浅主题变量、SVG 与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math/anim/junior-math.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm1-lab',
      '.jm1-lab svg.lab-svg',
      '.app-root.theme-light .player.jm1-lab',
      '.app-root.theme-light .player.jm1-lab svg.lab-svg'
    ]) {
      expect(css, selector).toContain(selector)
    }
  })
})
