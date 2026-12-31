import { onBeforeUnmount, ref } from 'vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

/**
 * 初中物理九上实验台统一 rAF 循环：
 * - 时间增量通过 scalePlaybackDelta() 按倍速缩放；
 * - 暂停 / 重置 / 切换模式 / 卸载时清理 rAF；
 * - progress 位于 [0, 1)。
 */
export function useLabLoop(periodMs: number, onProgress: (p: number) => void) {
  const { speed } = usePlaybackSpeed()
  const playing = ref(false)
  const progress = ref(0)
  let raf = 0
  let last = 0

  function emit(p: number) {
    progress.value = p
    onProgress(p)
  }

  function stop() {
    playing.value = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
    last = 0
  }

  function tick(now: number) {
    if (!playing.value) return
    if (!last) last = now
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const sd = scalePlaybackDelta(dt, speed.value)
    const next = (progress.value + (sd * 1000) / Math.max(1, periodMs)) % 1
    emit(next)
    raf = requestAnimationFrame(tick)
  }

  function toggle() {
    if (playing.value) {
      stop()
      return
    }
    playing.value = true
    last = 0
    raf = requestAnimationFrame(tick)
  }

  function reset() {
    stop()
    emit(0)
  }

  onBeforeUnmount(stop)

  return { playing, speed, progress, toggle, reset, stop }
}

export function pingPong(t: number): number {
  const x = ((t % 1) + 1) % 1
  return x <= 0.5 ? x * 2 : (1 - x) * 2
}

export function round(n: number, d = 1): number {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? 0 : v
}
