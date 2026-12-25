import { ref } from 'vue'

export const PLAYBACK_SPEEDS = [0.2, 0.5, 1, 2] as const
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number]
export const DEFAULT_PLAYBACK_SPEED: PlaybackSpeed = 1

const MIN_PLAYBACK_SPEED = 0.1
const MAX_PLAYBACK_SPEED = 4

export function normalizePlaybackSpeed(speed: number): number {
  if (!Number.isFinite(speed) || speed <= 0) return DEFAULT_PLAYBACK_SPEED
  return Math.min(MAX_PLAYBACK_SPEED, Math.max(MIN_PLAYBACK_SPEED, speed))
}

/** 按播放倍速缩放 rAF 时间增量；delta 的单位（秒或毫秒）与调用方保持一致 */
export function scalePlaybackDelta(delta: number, speed: number): number {
  if (!Number.isFinite(delta) || delta <= 0) return 0
  return delta * normalizePlaybackSpeed(speed)
}

export function formatPlaybackSpeed(speed: number): string {
  const n = normalizePlaybackSpeed(speed)
  return `${Number.isInteger(n) ? n.toFixed(0) : String(n)}×`
}

export function usePlaybackSpeed(initial: number = DEFAULT_PLAYBACK_SPEED) {
  const speed = ref(normalizePlaybackSpeed(initial))
  function setSpeed(next: number) {
    speed.value = normalizePlaybackSpeed(next)
  }
  return { speed, speeds: PLAYBACK_SPEEDS, setSpeed }
}
