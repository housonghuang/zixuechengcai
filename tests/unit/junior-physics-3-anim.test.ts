import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import MotionLab from '../../src/subjects/junior-physics-3/anim/MotionLab.vue'
import AcousticsLab from '../../src/subjects/junior-physics-3/anim/AcousticsLab.vue'
import ThermalLab from '../../src/subjects/junior-physics-3/anim/ThermalLab.vue'
import OpticsLab from '../../src/subjects/junior-physics-3/anim/OpticsLab.vue'
import LensLab from '../../src/subjects/junior-physics-3/anim/LensLab.vue'
import DensityLab from '../../src/subjects/junior-physics-3/anim/DensityLab.vue'
import LessonCoach from '../../src/subjects/junior-physics-3/anim/LessonCoach.vue'
import TopicCoach from '../../src/subjects/junior-physics-3/anim/TopicCoach.vue'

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
  ['MotionLab', MotionLab, ['length-time', 'motion-desc', 'speed', 'avg-speed', 'motion-topic']],
  ['AcousticsLab', AcousticsLab, ['sound-produce', 'sound-features', 'sound-use', 'noise', 'sound-topic']],
  ['ThermalLab', ThermalLab, ['temperature', 'melting', 'vaporization', 'sublimation', 'thermal-topic']],
  ['OpticsLab', OpticsLab, ['light-straight', 'reflection', 'plane-mirror', 'refraction', 'dispersion', 'optics-topic']],
  ['LensLab', LensLab, ['lens', 'lens-life', 'convex-rules', 'eyes-glasses', 'microscope', 'lens-topic']],
  ['DensityLab', DensityLab, ['mass', 'density', 'measure-density', 'density-life', 'density-topic']]
]

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('初中物理八上 6 个交互实验台', () => {
  it('32 个模式均可挂载，渲染 SVG、播放/重置和四档倍速，并清理 rAF', async () => {
    for (const [name, component, modes] of labCases) {
      for (const mode of modes) {
        const { el, unmount } = await mountApp(component, { mode, title: `${name}-${mode}` })
        expect(el.querySelector('.p8-lab')).toBeTruthy()
        expect(el.querySelector('.lab-stage svg'), `${name}/${mode}`).toBeTruthy()
        expect(el.querySelectorAll('.lab-stage svg').length, `${name}/${mode}`).toBeGreaterThanOrEqual(1)
        const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
        expect(speedTexts, `${name}/${mode}`).toEqual(['0.2×', '0.5×', '1×', '2×'])
        const playBtn = findButton(el, '播放')
        playBtn.click()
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
    const motion = await mountApp(MotionLab, { mode: 'length-time', title: '刻度尺' })
    expect(motion.el.querySelector('.readout')?.textContent).toContain('3.45')
    await setRange(motion.el, '物体长度', 3.2)
    expect(motion.el.querySelector('.readout')?.textContent).toContain('4.20')
    await motion.unmount()

    const ac = await mountApp(AcousticsLab, { mode: 'sound-features', title: '波形' })
    const before = ac.el.querySelector('.readout')?.textContent ?? ''
    await setRange(ac.el, '频率', 800)
    expect(ac.el.querySelector('.readout')?.textContent).not.toBe(before)
    expect(ac.el.querySelector('.readout')?.textContent).toContain('800 Hz')
    await ac.unmount()

    const th = await mountApp(ThermalLab, { mode: 'melting', title: '熔化' })
    findButton(th.el, '非晶体').click()
    await nextTick()
    expect(th.el.querySelector('.readout')?.textContent).toContain('逐渐变为液体')
    await th.unmount()

    const op = await mountApp(OpticsLab, { mode: 'reflection', title: '反射' })
    await setRange(op.el, '入射角', 30)
    expect(op.el.querySelector('.readout')?.textContent).toContain('30°')
    await op.unmount()

    const lens = await mountApp(LensLab, { mode: 'convex-rules', title: '凸透镜' })
    await setRange(lens.el, '物距', 15)
    expect(lens.el.querySelector('.readout')?.textContent).toContain('倒立、放大的实像')
    await lens.unmount()

    const den = await mountApp(DensityLab, { mode: 'density', title: '密度' })
    await setRange(den.el, '质量', 270)
    await setRange(den.el, '体积', 100)
    expect(den.el.querySelector('.readout')?.textContent).toContain('2.7 g/cm³')
    await den.unmount()
  })

  it('倍速会缩放 rAF 推进速度，暂停/重置/切页/卸载均清理', async () => {
    const { el, unmount } = await mountApp(MotionLab, { mode: 'length-time', title: '刻度尺' })
    const read = () => el.querySelector('.readout')?.textContent ?? ''
    const start = read()
    findButton(el, '播放').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 10; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    const at1x = read()
    expect(at1x).not.toBe(start)
    findButton(el, '暂停').click()
    await nextTick()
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
    for (let i = 0; i < 10; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    const readNum = (s: string) => Number((s.match(/物体右端读数 ([0-9.]+)/) ?? [])[1] ?? 0)
    expect(readNum(read())).toBeGreaterThan(readNum(at1x))
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('初中物理八上例题精讲与专题精讲', () => {
  it('LessonCoach：3 个标签页、自测判分、四档倍速、切换标签重置', async () => {
    const { el, unmount } = await mountApp(LessonCoach, { lessonId: 'p8-speed', title: '例题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
      '0.2×', '0.5×', '1×', '2×'
    ])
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
    expect(el.querySelector('.verdict')?.textContent).toContain('回答正确：B')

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
    const { el, unmount } = await mountApp(TopicCoach, { lessonId: 'p8-motion-topic', title: '专题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(el.querySelector('.p8-topic-figure')).toBeTruthy()
    expect(el.querySelector('.p8-topic-figure .readout')?.textContent).toContain('1.5 m/s')
    await setRange(el, '曝光时间间隔', 0.2)
    expect(el.querySelector('.p8-topic-figure .readout')?.textContent).toContain('0.75 m/s')

    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(el.querySelector('.p8-topic-figure .readout')?.textContent).toContain('回声')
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
      'p8-motion-topic',
      'p8-sound-topic',
      'p8-thermal-topic',
      'p8-optics-topic',
      'p8-lens-topic',
      'p8-density-topic'
    ]
    for (const topic of topics) {
      for (let tab = 0; tab < 4; tab++) {
        const { el, unmount } = await mountApp(TopicCoach, { lessonId: topic, title: '专题精讲' })
        const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
        tabs[tab].click()
        await nextTick()
        const fig = el.querySelector('.p8-topic-figure')!
        expect(fig.querySelector('.lab-stage svg'), `${topic}/${tab}`).toBeTruthy()
        expect(fig.querySelectorAll('input[type="range"], .picks button').length, `${topic}/${tab}`).toBeGreaterThan(0)
        expect(fig.querySelector('.readout')?.textContent?.length, `${topic}/${tab}`).toBeGreaterThan(5)
        await unmount()
      }
    }
  })
})
