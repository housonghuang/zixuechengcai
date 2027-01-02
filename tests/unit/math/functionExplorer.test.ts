import { describe, expect, it } from 'vitest'
import { createApp, nextTick } from 'vue'
import { math } from '../../../src/subjects/math'
import FunctionExplorer from '../../../src/subjects/math/anim/FunctionExplorer.vue'

const lessons = math.chapters.flatMap((c) => c.lessons)

describe('函数浏览器按小节默认选中对应函数', () => {
  it('各小节引用的动画均已注册', () => {
    for (const lesson of lessons) {
      for (const anim of lesson.anims ?? []) {
        expect(math.anims?.[anim], `${lesson.id} 的动画 ${anim}`).toBeTruthy()
      }
    }
  })

  it('不同小节使用带 initialMode 的函数浏览器动画', () => {
    const expected: Record<string, string | undefined> = {
      'basic-inequality': 'hook',
      'inequality-application': 'hook',
      'power-function': 'power',
      exponential: 'exponential',
      logarithm: 'log',
      'trig-graph': 'sine',
      'trig-transform': 'asin',
      inequality: undefined
    }
    for (const lesson of lessons) {
      if (!(lesson.id in expected)) continue
      const animKey = (lesson.anims ?? []).find((a) => a.startsWith('function-explorer'))
      expect(animKey, lesson.id).toBeTruthy()
      expect(math.anims?.[animKey!]?.props, lesson.id).toEqual(
        expected[lesson.id] ? { initialMode: expected[lesson.id] } : undefined
      )
    }
    expect(math.anims?.['function-explorer']?.props).toBeUndefined()
    expect(math.anims?.['function-explorer-exp']?.props).toEqual({
      initialMode: 'exponential'
    })
    expect(math.anims?.['function-explorer-sine']?.props).toEqual({ initialMode: 'sine' })
    expect(math.anims?.['function-explorer-asin']?.props).toEqual({ initialMode: 'asin' })
    expect(math.anims?.['trig-transform']).toBeUndefined()
  })

  it('正切型对称中心为 kπ/2 型，正弦/余弦对称轴与对称中心正确', async () => {
    const el = document.createElement('div')
    document.body.appendChild(el)
    const app = createApp(FunctionExplorer, { initialMode: 'tangent' })
    app.mount(el)
    await nextTick()
    const click = (text: string) => {
      const btn = [...el.querySelectorAll('button')].find(
        (b) => b.textContent?.trim() === text
      )
      expect(btn, text).toBeTruthy()
      btn!.click()
    }
    click('对称中心')
    await nextTick()
    const titles = [...el.querySelectorAll('svg circle title')].map((t) => t.textContent ?? '')
    expect(titles).toContain('点：对称中心(0,0)')
    expect(titles).toContain('点：对称中心(π/2,0)')
    expect(titles).toContain('点：对称中心(−π/2,0)')
    expect(titles).toContain('点：对称中心(π,0)')
    expect(el.querySelector('.props')?.textContent).toContain('(kπ/2, 0)（k∈Z）')

    click('零点')
    await nextTick()
    const titlesWithZeros = [...el.querySelectorAll('svg circle title')].map(
      (t) => t.textContent ?? ''
    )
    expect(titlesWithZeros).toContain('点：零点/对称中心(0,0)')
    expect(titlesWithZeros).toContain('点：对称中心(π/2,0)')
    app.unmount()
    el.remove()

    const el2 = document.createElement('div')
    document.body.appendChild(el2)
    const app2 = createApp(FunctionExplorer, { initialMode: 'sine' })
    app2.mount(el2)
    await nextTick()
    const click2 = (text: string) => {
      const btn = [...el2.querySelectorAll('button')].find(
        (b) => b.textContent?.trim() === text
      )
      expect(btn, text).toBeTruthy()
      btn!.click()
    }
    click2('对称轴')
    click2('对称中心')
    await nextTick()
    const props = el2.querySelector('.props')?.textContent ?? ''
    expect(props).toContain('π/2 + kπ')
    expect(props).toContain('(kπ, 0)（k∈Z）')
    app2.unmount()
    el2.remove()
  })
})
