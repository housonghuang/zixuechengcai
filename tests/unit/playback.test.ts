import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PLAYBACK_SPEED,
  PLAYBACK_SPEEDS,
  formatPlaybackSpeed,
  normalizePlaybackSpeed,
  scalePlaybackDelta,
  usePlaybackSpeed
} from '../../src/core/playback'

describe('playback', () => {
  it('提供统一的播放倍速档位', () => {
    expect(PLAYBACK_SPEEDS).toEqual([0.2, 0.5, 1, 2])
    expect(DEFAULT_PLAYBACK_SPEED).toBe(1)
  })

  it('normalizePlaybackSpeed 过滤非法值并限制在合理范围', () => {
    expect(normalizePlaybackSpeed(0.2)).toBe(0.2)
    expect(normalizePlaybackSpeed(2)).toBe(2)
    expect(normalizePlaybackSpeed(Number.NaN)).toBe(1)
    expect(normalizePlaybackSpeed(Number.POSITIVE_INFINITY)).toBe(1)
    expect(normalizePlaybackSpeed(0)).toBe(1)
    expect(normalizePlaybackSpeed(-1)).toBe(1)
    expect(normalizePlaybackSpeed(0.01)).toBe(0.1)
    expect(normalizePlaybackSpeed(99)).toBe(4)
  })

  it('scalePlaybackDelta 按倍速缩放时间增量，非法增量返回 0', () => {
    expect(scalePlaybackDelta(100, 1)).toBe(100)
    expect(scalePlaybackDelta(100, 0.5)).toBe(50)
    expect(scalePlaybackDelta(100, 0.2)).toBeCloseTo(20)
    expect(scalePlaybackDelta(100, 2)).toBe(200)
    expect(scalePlaybackDelta(100, 99)).toBe(400)
    expect(scalePlaybackDelta(0, 2)).toBe(0)
    expect(scalePlaybackDelta(-10, 2)).toBe(0)
    expect(scalePlaybackDelta(Number.NaN, 2)).toBe(0)
    expect(scalePlaybackDelta(Number.POSITIVE_INFINITY, 2)).toBe(0)
  })

  it('formatPlaybackSpeed 格式化整数与小数倍速', () => {
    expect(formatPlaybackSpeed(1)).toBe('1×')
    expect(formatPlaybackSpeed(2)).toBe('2×')
    expect(formatPlaybackSpeed(0.2)).toBe('0.2×')
    expect(formatPlaybackSpeed(0.5)).toBe('0.5×')
    expect(formatPlaybackSpeed(99)).toBe('4×')
  })

  it('usePlaybackSpeed 支持默认值、初始值与受控更新', () => {
    const defaultState = usePlaybackSpeed()
    expect(defaultState.speed.value).toBe(1)
    expect(defaultState.speeds).toEqual(PLAYBACK_SPEEDS)
    defaultState.setSpeed(0.2)
    expect(defaultState.speed.value).toBe(0.2)
    defaultState.setSpeed(-1)
    expect(defaultState.speed.value).toBe(1)

    const customState = usePlaybackSpeed(2)
    expect(customState.speed.value).toBe(2)
    customState.setSpeed(0.5)
    expect(customState.speed.value).toBe(0.5)
  })
})
