import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import ForceLab from '../../src/subjects/junior-physics-4/anim/ForceLab.vue'
import MotionForceLab from '../../src/subjects/junior-physics-4/anim/MotionForceLab.vue'
import PressureLab from '../../src/subjects/junior-physics-4/anim/PressureLab.vue'
import BuoyancyLab from '../../src/subjects/junior-physics-4/anim/BuoyancyLab.vue'
import WorkEnergyLab from '../../src/subjects/junior-physics-4/anim/WorkEnergyLab.vue'
import SimpleMachineLab from '../../src/subjects/junior-physics-4/anim/SimpleMachineLab.vue'
import LessonCoach from '../../src/subjects/junior-physics-4/anim/LessonCoach.vue'
import TopicCoach from '../../src/subjects/junior-physics-4/anim/TopicCoach.vue'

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

async function setRange(el: Element, labelText: string, value: number) {
  const labels = [...el.querySelectorAll('label')] as HTMLLabelElement[]
  const label = labels.find((l) => l.textContent?.includes(labelText))
  if (!label) throw new Error(`未找到滑块：${labelText}`)
  const input = label.querySelector('input[type="range"]') as HTMLInputElement
  if (!input) throw new Error(`滑块无 input：${labelText}`)
  input.value = String(value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
}

const labCases: Array<[string, Component, string[]]> = [
  ['ForceLab', ForceLab, ['force', 'elastic', 'gravity', 'force-topic']],
  ['MotionForceLab', MotionForceLab, ['newton-first', 'balance', 'friction', 'motion-force-topic']],
  ['PressureLab', PressureLab, ['pressure', 'liquid-pressure', 'atmosphere', 'fluid-pressure', 'pressure-topic']],
  ['BuoyancyLab', BuoyancyLab, ['buoyancy', 'archimedes', 'float-sink', 'buoyancy-topic']],
  ['WorkEnergyLab', WorkEnergyLab, ['work', 'power', 'energy', 'energy-conversion', 'work-energy-topic']],
  ['SimpleMachineLab', SimpleMachineLab, ['lever', 'pulley', 'mechanical-efficiency', 'simple-machine-topic']]
]

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('初中物理八下 6 个交互实验台', () => {
  it('26 个模式均可挂载，渲染 SVG、播放/重置和四档倍速，并清理 rAF', async () => {
    for (const [name, component, modes] of labCases) {
      for (const mode of modes) {
        const { el, unmount } = await mountApp(component, { mode, title: `${name}-${mode}` })
        expect(el.querySelector('.p8b-lab')).toBeTruthy()
        expect(el.querySelectorAll('.lab-stage svg').length, `${name}/${mode}`).toBeGreaterThanOrEqual(1)
        const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
        expect(speedTexts, `${name}/${mode}`).toEqual(['0.2×', '0.5×', '1×', '2×'])
        findButton(el, '播放').click()
        await nextTick()
        expect(frames.size, `${name}/${mode}`).toBeGreaterThan(0)
        findButton(el, '暂停').click()
        await nextTick()
        expect(frames.size, `${name}/${mode}`).toBe(0)
        findButton(el, '重置').click()
        await nextTick()
        await unmount()
        expect(frames.size, `${name}/${mode} 卸载后`).toBe(0)
      }
    }
  })

  it('滑块与按钮交互会更新读数和图形', async () => {
    const force = await mountApp(ForceLab, { mode: 'elastic', title: '弹力' })
    expect(force.el.querySelector('.readout')?.textContent).toContain('伸长量 ΔL = 2 cm')
    await setRange(force.el, '拉力', 6)
    expect(force.el.querySelector('.readout')?.textContent).toContain('伸长量 ΔL = 3 cm')
    await force.unmount()

    const mf = await mountApp(MotionForceLab, { mode: 'balance', title: '二力平衡' })
    await setRange(mf.el, 'F左', 4)
    expect(mf.el.querySelector('.readout')?.textContent).toContain('不平衡')
    await setRange(mf.el, 'F右', 4)
    expect(mf.el.querySelector('.readout')?.textContent).toContain('平衡')
    findButton(mf.el, '不共线').click()
    await nextTick()
    expect(mf.el.querySelector('.readout')?.textContent).toContain('不平衡')
    await mf.unmount()

    const pr = await mountApp(PressureLab, { mode: 'liquid-pressure', title: '液体压强' })
    await setRange(pr.el, '深度', 1)
    expect(pr.el.querySelector('.readout')?.textContent).toContain('10000 Pa')
    await pr.unmount()

    const bu = await mountApp(BuoyancyLab, { mode: 'float-sink', title: '浮沉' })
    expect(bu.el.querySelector('.readout')?.textContent).toContain('漂浮')
    findButton(bu.el, '铁 7.9').click()
    await nextTick()
    expect(bu.el.querySelector('.readout')?.textContent).toContain('下沉')
    await bu.unmount()

    const we = await mountApp(WorkEnergyLab, { mode: 'work', title: '功' })
    expect(we.el.querySelector('.readout')?.textContent).toContain('80 J')
    findButton(we.el, '有力无距离').click()
    await nextTick()
    expect(we.el.querySelector('.readout')?.textContent).toContain('W = 0 J')
    await we.unmount()

    const sm = await mountApp(SimpleMachineLab, { mode: 'lever', title: '杠杆' })
    expect(sm.el.querySelector('.readout')?.textContent).toContain('杠杆平衡')
    await setRange(sm.el, '动力臂', 1)
    expect(sm.el.querySelector('.readout')?.textContent).toContain('左端下沉')
    await sm.unmount()
  })

  it('倍速会缩放 rAF 推进速度，暂停/重置/卸载均清理', async () => {
    const { el, unmount } = await mountApp(ForceLab, { mode: 'elastic', title: '弹力' })
    const read = () => el.querySelector('.readout')?.textContent ?? ''
    const readNum = (s: string) => Number((s.match(/伸长量 ΔL = ([0-9.]+)/) ?? [])[1] ?? 0)
    const start = read()
    findButton(el, '播放').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 12; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    const at1x = read()
    expect(at1x).not.toBe(start)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    expect(read()).toBe(start)
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '播放').click()
    await nextTick()
    now = 1000
    for (let i = 0; i < 12; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(readNum(read())).toBeGreaterThan(readNum(at1x))
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('初中物理八下例题精讲与专题精讲', () => {
  it('LessonCoach：3 个标签页、自测判分、四档倍速、切换标签重置', async () => {
    const { el, unmount } = await mountApp(LessonCoach, { lessonId: 'p8-gravity', title: '例题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
      '0.2×', '0.5×', '1×', '2×'
    ])
    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    findButtonStartingWith(el, 'C.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('回答正确：C')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    expect(el.querySelector('.step.active')?.textContent).toContain('①')
    await unmount()
  })

  it('TopicCoach：4 个专题标签页、交互滑块改变读数、自测与步进播放', async () => {
    const { el, unmount } = await mountApp(TopicCoach, { lessonId: 'p8-force-topic', title: '专题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(el.querySelector('.p8b-topic-figure')).toBeTruthy()
    expect(el.querySelector('.p8b-topic-figure .readout')?.textContent).toContain('F = 8 N')
    await setRange(el, '力 F', 12)
    expect(el.querySelector('.p8b-topic-figure .readout')?.textContent).toContain('F = 12 N')

    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    findButtonStartingWith(el, 'B.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '下一步').click()
    await nextTick()
    expect(el.querySelector('.step.active')?.textContent).toContain('②')
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('6 个专题的 TopicFigure 在 4 个标签页下均可渲染交互控件', async () => {
    const topics = [
      'p8-force-topic',
      'p8-motion-force-topic',
      'p8-pressure-topic',
      'p8-buoyancy-topic',
      'p8-work-energy-topic',
      'p8-simple-machine-topic'
    ]
    for (const topic of topics) {
      for (let tab = 0; tab < 4; tab++) {
        const { el, unmount } = await mountApp(TopicCoach, { lessonId: topic, title: '专题精讲' })
        const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
        tabs[tab].click()
        await nextTick()
        const fig = el.querySelector('.p8b-topic-figure')!
        expect(fig.querySelector('.lab-stage svg'), `${topic}/${tab}`).toBeTruthy()
        expect(fig.querySelectorAll('input[type="range"], .picks button').length, `${topic}/${tab}`).toBeGreaterThan(0)
        expect(fig.querySelector('.readout')?.textContent?.length, `${topic}/${tab}`).toBeGreaterThan(5)
        await unmount()
      }
    }
  })
})
