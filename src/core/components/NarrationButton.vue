<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{
  /** 按顺序播放的音频地址（相对 public 或带 base 的路径） */
  srcs: string[]
  /** 空闲状态按钮文字 */
  label?: string
}>()

const emit = defineEmits<{
  start: []
  step: [index: number]
  end: []
  stop: []
  pause: []
  resume: []
}>()

type State = 'idle' | 'playing' | 'paused'
const state = ref<State>('idle')
const stepIndex = ref(-1)
let audio: HTMLAudioElement | null = null

function resolveSrc(src: string) {
  if (/^(https?:|data:|blob:)/.test(src)) return src
  const base = import.meta.env.BASE_URL || './'
  return `${base.replace(/\/?$/, '/')}${src.replace(/^\/+/, '')}`
}

function ensureAudio() {
  if (!audio) {
    audio = new Audio()
    audio.preload = 'auto'
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)
  }
  return audio
}

function playStep(index: number) {
  if (index < 0 || index >= props.srcs.length) {
    finish()
    return
  }
  stepIndex.value = index
  emit('step', index)
  const el = ensureAudio()
  el.src = resolveSrc(props.srcs[index])
  const p = el.play()
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      // 浏览器阻止播放（例如非用户手势触发）时停在暂停态，等待用户再次点击
      if (state.value === 'playing') state.value = 'paused'
    })
  }
}

function start() {
  const el = ensureAudio()
  el.pause()
  state.value = 'playing'
  emit('start')
  playStep(0)
}

function toggle() {
  if (state.value === 'playing') {
    ensureAudio().pause()
    state.value = 'paused'
    emit('pause')
    return
  }
  if (state.value === 'paused') {
    const el = ensureAudio()
    state.value = 'playing'
    emit('resume')
    const p = el.play()
    if (p && typeof p.catch === 'function') p.catch(() => { state.value = 'paused' })
    return
  }
  start()
}

function stop() {
  if (audio) {
    audio.pause()
    audio.currentTime = 0
  }
  const wasActive = state.value !== 'idle'
  state.value = 'idle'
  stepIndex.value = -1
  if (wasActive) emit('stop')
}

function finish() {
  state.value = 'idle'
  stepIndex.value = -1
  emit('end')
}

function onEnded() {
  if (state.value !== 'playing') return
  if (stepIndex.value + 1 < props.srcs.length) {
    playStep(stepIndex.value + 1)
  } else {
    finish()
  }
}

function onError() {
  // 音频缺失或加载失败时直接跳到下一段，避免卡住界面
  if (state.value !== 'playing') return
  if (stepIndex.value + 1 < props.srcs.length) {
    playStep(stepIndex.value + 1)
  } else {
    finish()
  }
}

watch(
  () => props.srcs,
  () => {
    if (state.value !== 'idle') stop()
  }
)

onBeforeUnmount(() => {
  if (audio) {
    audio.pause()
    audio.removeEventListener('ended', onEnded)
    audio.removeEventListener('error', onError)
    audio = null
  }
})

const mainLabel = computed(() => {
  if (state.value === 'playing') return '⏸ 暂停讲解'
  if (state.value === 'paused') return '▶ 继续讲解'
  return `🔊 ${props.label ?? '语音讲解'}`
})
const statusText = computed(() => {
  if (state.value === 'idle') return ''
  const status = state.value === 'playing' ? '播放中' : '已暂停'
  return `${status} · 第 ${stepIndex.value + 1} / ${props.srcs.length} 段`
})
</script>

<template>
  <div class="picks narr-picks">
    <button type="button" :class="{ on: state !== 'idle' }" :aria-pressed="state === 'playing'" @click="toggle">
      {{ mainLabel }}
    </button>
    <button v-if="state !== 'idle'" type="button" @click="stop">⏹ 停止</button>
    <span v-if="statusText" class="narr-status">{{ statusText }}</span>
  </div>
</template>

<style scoped>
.narr-picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 4px;
}
.narr-picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.narr-picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.narr-status {
  font-size: 12px;
  color: #94a3b8;
  font-family: Consolas, 'Courier New', monospace;
}
</style>
