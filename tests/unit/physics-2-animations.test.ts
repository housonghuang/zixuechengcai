import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import ProjectileLab from '../../src/subjects/physics-2/anim/ProjectileLab.vue'
import CircularLab from '../../src/subjects/physics-2/anim/CircularLab.vue'
import GravitationLab from '../../src/subjects/physics-2/anim/GravitationLab.vue'
import EnergyLab from '../../src/subjects/physics-2/anim/EnergyLab.vue'
import ProjectileCoach from '../../src/subjects/physics-2/anim/ProjectileCoach.vue'
import CircularCoach from '../../src/subjects/physics-2/anim/CircularCoach.vue'
import GravitationCoach from '../../src/subjects/physics-2/anim/GravitationCoach.vue'
import EnergyCoach from '../../src/subjects/physics-2/anim/EnergyCoach.vue'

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
  const btn = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)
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

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高一下物理动态演示：统一播放、重置与倍速', () => {
  const labs: Array<[string, Component, number]> = [
    ['ProjectileLab', ProjectileLab, 5],
    ['CircularLab', CircularLab, 5],
    ['GravitationLab', GravitationLab, 6],
    ['EnergyLab', EnergyLab, 6]
  ]

  it.each(labs)('%s 所有模式都有播放/暂停/重置与四档倍速', async (_name, component, modeCount) => {
    const { el, unmount } = await mountApp(component)
    const tabs = [...el.querySelectorAll('.p2-tabs button')] as HTMLButtonElement[]
    expect(tabs).toHaveLength(modeCount)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])

    for (const tab of tabs) {
      tab.click()
      await nextTick()
      const svg = el.querySelector('.p2-player svg[role="img"]')
      expect(svg, `模式 ${tab.textContent} 缺少 SVG`).toBeTruthy()
      const playBtn = findButton(el, '播放')
      expect(playBtn).toBeTruthy()
      expect(findButton(el, '重置')).toBeTruthy()

      const initialHtml = el.querySelector('.p2-player')!.innerHTML
      playBtn.click()
      await nextTick()
      expect(findButton(el, '暂停').classList.contains('on')).toBe(true)
      expect(frames.size).toBeGreaterThan(0)

      flushFrame(1000)
      flushFrame(1050)
      flushFrame(1100)
      await nextTick()
      expect(el.querySelector('.p2-player')!.innerHTML).not.toBe(initialHtml)

      const speed2 = findButton(el, '2×')
      speed2.click()
      await nextTick()
      expect(speed2.classList.contains('on')).toBe(true)
      flushFrame(1150)
      await nextTick()

      findButton(el, '暂停').click()
      await nextTick()
      expect(findButton(el, '播放')).toBeTruthy()
      expect(frames.size).toBe(0)

      findButton(el, '重置').click()
      await nextTick()
      findButton(el, '1×').click()
      await nextTick()
      expect(el.querySelector('.p2-player')!.innerHTML).toBe(initialHtml)
    }

    // 播放中卸载组件应清理 rAF
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('切换模式会停止播放并重置动画', async () => {
    const { el, unmount } = await mountApp(CircularLab)
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.p2-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(findButton(el, '播放')).toBeTruthy()
    expect(frames.size).toBe(0)
    await unmount()
  })
})

describe('高一下物理例题精讲：CoachPanel 自动分步播放与倍速', () => {
  it('播放自动推进步骤、倍速生效、暂停/重置/切换标签与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(ProjectileCoach)
    const player = el.querySelector('.p2-player')!
    expect(player.querySelector('.p2-coach-controls')).toBeTruthy()
    const speedTexts = [...el.querySelectorAll('.p2-coach-controls .speed-buttons button')].map((b) =>
      b.textContent?.trim()
    )
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const coach = el.querySelector('.p2-example')!
    expect(coach.querySelectorAll('.p2-step').length).toBeGreaterThanOrEqual(3)
    expect(coach.querySelector('.p2-step.active')?.textContent).toContain('①')

    findButton(el, '播放').click()
    await nextTick()
    expect(el.querySelector('.p2-diagram-body')?.classList.contains('playing')).toBe(true)
    expect(frames.size).toBeGreaterThan(0)

    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    const steps = [...coach.querySelectorAll('.p2-step')]
    const active = coach.querySelector('.p2-step.active')!
    expect(active).toBe(steps[1])

    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.p2-diagram-body')?.classList.contains('playing')).toBe(false)

    findButton(el, '重置').click()
    await nextTick()
    expect(coach.querySelector('.p2-step.active')).toBe(steps[0])

    // 切换标签页重置步骤并停止播放
    findButton(el, '播放').click()
    await nextTick()
    const tabs = [...el.querySelectorAll('.p2-tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.p2-step.active')?.textContent).toContain('①')

    findButton(el, '播放').click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('4 个精讲组件都复用带播放倍速的 CoachPanel', async () => {
    for (const component of [ProjectileCoach, CircularCoach, GravitationCoach, EnergyCoach]) {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.p2-coach-controls')).toBeTruthy()
      expect(el.querySelectorAll('.p2-tabs button').length).toBeGreaterThan(10)
      expect(el.querySelectorAll('.speed-buttons button')).toHaveLength(4)
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      await unmount()
      expect(frames.size).toBe(0)
    }
  })
})

describe('高一下物理例题精讲回归：审计修正内容与图示', () => {
  it('圆周运动：转盘连接体临界答案与拱形桥题干一致', async () => {
    const connect = await mountApp(CircularCoach, { initialTab: 'connect' })
    const optionTexts = [...connect.el.querySelectorAll('.p2-picks.opts button')].map((b) => b.textContent ?? '')
    expect(optionTexts.some((t) => t.includes('5 rad/s，√50 rad/s'))).toBe(true)
    expect(connect.el.querySelector('.p2-example')?.textContent ?? '').toContain('ω₂ = √50')
    expect(connect.el.querySelector('.p2-diagram-body')?.textContent).toContain('√50 rad/s')
    await connect.unmount()

    const car = await mountApp(CircularCoach, { initialTab: 'car' })
    expect(car.el.querySelector('.p2-quiz-title')?.textContent).not.toContain('以 20 m/s')
    expect(car.el.querySelector('.p2-quiz-title')?.textContent).toContain('某一速度')
    await car.unmount()
  })

  it('抛体运动：斜面、绳联速度分解、垂直撞斜面和斜抛图示文字正确', async () => {
    const incline = await mountApp(ProjectileCoach, { initialTab: 'incline' })
    expect(incline.el.querySelector('.p2-diagram-body')?.textContent).toContain('位移偏角')
    await incline.unmount()

    const rope = await mountApp(ProjectileCoach, { initialTab: 'rope' })
    expect(rope.el.querySelector('.p2-diagram-body')?.textContent).toContain('v cosθ = 0.5v')
    await rope.unmount()

    const perp = await mountApp(ProjectileCoach, { initialTab: 'perp' })
    expect(perp.el.querySelector('.p2-diagram-body')?.textContent).toContain('v ⊥ 斜面')
    await perp.unmount()

    const basic = await mountApp(ProjectileCoach, { initialTab: 'basic-3' })
    expect(basic.el.querySelector('.p2-example')?.textContent).not.toContain('竖直竖直上抛')
    await basic.unmount()
  })

  it('万有引力：天体密度步骤、变轨/双星图示与同步卫星图示已修正', async () => {
    const mass = await mountApp(GravitationCoach, { initialTab: 'mass' })
    const stepsText = [...mass.el.querySelectorAll('.p2-step')].map((s) => s.textContent ?? '').join('\n')
    expect(stepsText).not.toContain('不需要知道 R 和 G')
    expect(stepsText).toContain('不需要知道天体半径 R')
    await mass.unmount()

    const transfer = await mountApp(GravitationCoach, { initialTab: 'transfer' })
    expect(transfer.el.querySelector('.p2-diagram-body')?.textContent).toContain('切点')
    await transfer.unmount()

    const binary = await mountApp(GravitationCoach, { initialTab: 'binary-calc' })
    const binaryText = binary.el.querySelector('.p2-diagram-body')?.textContent ?? ''
    expect(binaryText).toContain('r₁ = L/4')
    expect(binaryText).toContain('r₂ = 3L/4')
    expect(binaryText).toContain('离 O 近')
    await binary.unmount()

    const compare = await mountApp(GravitationCoach, { initialTab: 'compare' })
    const compareText = compare.el.querySelector('.p2-diagram-body')?.textContent ?? ''
    expect(compareText).toContain('同步卫星')
    expect(compareText).toContain('赤道物体')
    await compare.unmount()
  })

  it('机械能：弹簧多过程条件、平抛 v_y 方向与实验数据方向已修正', async () => {
    const relation3 = await mountApp(EnergyCoach, { initialTab: 'relation-3' })
    const title = relation3.el.querySelector('.p2-quiz-title')?.textContent ?? ''
    expect(title).toContain('弹簧所在区域光滑')
    expect(relation3.el.querySelector('.p2-diagram-body')?.textContent).toContain('弹簧区光滑')
    const analysis = relation3.el.querySelectorAll('.p2-row')[1]?.textContent ?? ''
    expect(analysis).toContain('压缩过程无摩擦')
    await relation3.unmount()

    const curveWork = await mountApp(EnergyCoach, { initialTab: 'curve-work' })
    expect(curveWork.el.querySelector('.p2-diagram-body')?.textContent).toContain('v_y = gt（向下）')
    const vyArrow = [...curveWork.el.querySelectorAll('.p2-diagram-body line')].find(
      (line) => line.getAttribute('marker-end') === 'url(#p2a-amber)' && line.getAttribute('x1') === '380'
    )
    expect(vyArrow?.getAttribute('y2')).toBe('186')
    await curveWork.unmount()

    const exp = await mountApp(EnergyCoach, { initialTab: 'experiment-2' })
    const options = [...exp.el.querySelectorAll('.p2-picks.opts button')].map((b) => b.textContent ?? '')
    expect(options.some((t) => t.includes('1.98 m/s') && t.includes('1.96 m²/s²'))).toBe(true)
    const diagram = exp.el.querySelector('.p2-diagram-body')?.textContent ?? ''
    expect(diagram).toContain('3.80 cm')
    expect(diagram).toContain('4.10 cm')
    expect(diagram).toContain('略小于 gh')
    await exp.unmount()
  })
})
