import { describe, expect, it } from 'vitest'
import { math } from '../../../src/subjects/math'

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
})
