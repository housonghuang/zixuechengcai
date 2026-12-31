import { onBeforeUnmount, ref } from 'vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

/**
 * 交互动画实验台的统一 rAF 循环：
 * - 所有时间增量都通过 scalePlaybackDelta() 按倍速缩放；
 * - 暂停 / 重置 / 切换标签 / 卸载时清理 rAF；
 * - progress 始终位于 [0, 1)，供各实验台映射为角度、位移或扫描位置。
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

/** 0→1→0 的往返映射，用于平移、扫描等循环演示 */
export function pingPong(t: number): number {
  const x = ((t % 1) + 1) % 1
  return x <= 0.5 ? x * 2 : (1 - x) * 2
}
