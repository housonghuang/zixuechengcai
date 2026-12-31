<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { emCoachTabs } from '../emCoachData'
import CoachFigure from './EmFigure.vue'

const props = defineProps<{ lessonId: string }>()

const views = computed(() =>
  (emCoachTabs[props.lessonId] ?? []).map((t, i) => ({
    key: t.key,
    label: `视角 ${i + 1}`,
    note: t.method,
    visual: t.visual
  }))
)

const activeKey = ref('')
const active = computed(() => views.value.find((v) => v.key === activeKey.value) ?? views.value[0])

const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
const stepProgress = ref(0)
const STEP_MS = 2400
const TOTAL_STEPS = 4
let raf = 0
let last = 0

const progressPct = computed(() => Math.max(0, Math.min(100, stepProgress.value * 100)))

function stopPlayback() {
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
  const sd = scalePlaybackDelta(dt, playbackSpeed.value)
  stepProgress.value += (sd * 1000) / STEP_MS
  if (stepProgress.value >= 1) {
    if (step.value < TOTAL_STEPS - 1) {
      step.value += 1
      stepProgress.value = 0
    } else {
      stepProgress.value = 1
      stopPlayback()
      return
    }
  }
  raf = requestAnimationFrame(tick)
}

function togglePlay() {
  if (playing.value) {
    stopPlayback()
    return
  }
  if (step.value >= TOTAL_STEPS - 1 && stepProgress.value >= 1 - 1e-6) {
    step.value = 0
    stepProgress.value = 0
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function resetAll() {
  stopPlayback()
  step.value = 0
  stepProgress.value = 0
}

function setView(key: string) {
  activeKey.value = key
  resetAll()
}

function initView() {
  const list = views.value
  if (!list.length) {
    activeKey.value = ''
    return
  }
  if (!list.some((v) => v.key === activeKey.value)) activeKey.value = list[0].key
}

watch(
  () => [props.lessonId, views.value.length],
  () => {
    initView()
    resetAll()
  },
  { immediate: true }
)

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div v-if="views.length" class="player p2e-player p2e-lab">
    <div class="p2e-head">
      <span class="title">互动演示台</span>
      <span class="sub">切换视角、拖动参数滑块，观察物理量随条件的变化</span>
    </div>

    <div class="tabs p2e-tabs">
      <button
        v-for="v in views"
        :key="v.key"
        type="button"
        :class="{ on: v.key === activeKey }"
        @click="setView(v.key)"
      >
        {{ v.label }}
      </button>
    </div>

    <template v-if="active">
      <CoachFigure :visual="active.visual" :step="step" :playing="playing" />

      <div class="picks p2e-controls p2e-lab-controls">
        <button type="button" class="p2e-btn" :class="{ on: playing }" @click="togglePlay">
          {{ playing ? '⏸ 暂停' : '▶ 播放' }}
        </button>
        <button type="button" class="p2e-btn" @click="resetAll">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="p2e-readout"><span>阶段 {{ step + 1 }} / {{ TOTAL_STEPS }}</span></span>
      </div>
      <div class="p2e-play-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

      <div class="p2e-row p2e-method">
        <b>观察要点</b>
        <span>{{ active.note }}</span>
      </div>
    </template>
  </div>
</template>
