<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { emCoachTabs } from '../emCoachData'
import CoachFigure from './EmFigure.vue'

const props = defineProps<{ lessonId: string }>()

const tabs = computed(() => emCoachTabs[props.lessonId] ?? [])
const activeKey = ref('')
const active = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])

/* ---------- 自测作答 ---------- */
const sel = ref<string[]>([])
const checked = ref(false)

function pick(key: string) {
  if (active.value?.multiple) {
    const i = sel.value.indexOf(key)
    if (i >= 0) sel.value.splice(i, 1)
    else sel.value.push(key)
  } else {
    sel.value = [key]
  }
  checked.value = false
}

const sortedSel = computed(() => [...sel.value].sort().join(''))
const sortedAnswer = computed(() => [...(active.value?.answer ?? '')].sort().join(''))
const ok = computed(() => sortedSel.value === sortedAnswer.value)

/* ---------- 分步播放（rAF + 统一倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
const stepProgress = ref(0)
const STEP_MS = 2400
let raf = 0
let last = 0

const steps = computed(() => active.value?.steps ?? [])
const stepLabel = computed(() => `步骤 ${step.value + 1} / ${Math.max(1, steps.value.length)}`)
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
  const total = steps.value.length
  if (stepProgress.value >= 1) {
    if (step.value < total - 1) {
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
  const total = steps.value.length
  if (!total) return
  if (playing.value) {
    stopPlayback()
    return
  }
  if (step.value >= total - 1 && stepProgress.value >= 1 - 1e-6) {
    step.value = 0
    stepProgress.value = 0
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function setStep(i: number) {
  stopPlayback()
  step.value = Math.max(0, Math.min(Math.max(0, steps.value.length - 1), i))
  stepProgress.value = 0
}

function resetAll() {
  stopPlayback()
  sel.value = []
  checked.value = false
  step.value = 0
  stepProgress.value = 0
}

function setTab(key: string) {
  activeKey.value = key
}

function initTab() {
  const list = tabs.value
  if (!list.length) {
    activeKey.value = ''
    return
  }
  if (!list.some((t) => t.key === activeKey.value)) activeKey.value = list[0].key
}

watch(
  () => [props.lessonId, tabs.value.length],
  () => {
    initTab()
    resetAll()
  },
  { immediate: true }
)

watch(activeKey, () => {
  resetAll()
})

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div v-if="tabs.length" class="player coach p2e-player p2e-coach">
    <div class="p2e-head">
      <span class="title">例题精讲 · 必修第三册常考题型</span>
      <span class="sub">自测作答 → 动态图示与分步解析 → 方法提炼</span>
    </div>

    <div class="tabs p2e-tabs">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="{ on: t.key === activeKey }"
        @click="setTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <template v-if="active">
      <div class="p2e-qbox">
        <div class="p2e-qtitle"><b>{{ active.title }}</b> {{ active.quizTitle }}</div>
        <div class="picks p2e-picks opts">
          <button
            v-for="o in active.options"
            :key="o.key"
            type="button"
            :class="{ on: sel.includes(o.key) }"
            @click="pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks p2e-picks">
          <button type="button" :disabled="!sel.length" @click="checked = true">提交答案</button>
          <span v-if="checked" class="p2e-row" :class="ok ? 'ok' : 'bad'">
            <b>{{ ok ? '回答正确！答案 ' + active.answer : '再想一想：' + (active.wrongTip || '对照题意与公式再分析一次') }}</b>
          </span>
        </div>
      </div>

      <div v-if="active.formula" class="p2e-formula">{{ active.formula }}</div>

      <CoachFigure :visual="active.visual" :step="step" :playing="playing" />

      <div class="steps p2e-steps">
        <div
          v-for="(s, i) in steps"
          :key="i"
          class="step p2e-step"
          :class="{ active: i === step, done: i < step }"
          @click="setStep(i)"
        >
          {{ s }}
        </div>
      </div>

      <div class="picks p2e-controls p2e-coach-controls">
        <button type="button" class="p2e-btn" :class="{ on: playing }" @click="togglePlay">
          {{ playing ? '⏸ 暂停' : '▶ 播放' }}
        </button>
        <button type="button" class="p2e-btn" @click="resetAll">↺ 重置</button>
        <button type="button" class="p2e-btn" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
        <button type="button" class="p2e-btn" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">
          下一步
        </button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="p2e-readout p2e-step-readout">
          <span>{{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}%</span>
        </span>
      </div>
      <div class="p2e-play-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

      <div class="p2e-analysis-head">答案解析</div>
      <div class="p2e-row" :class="checked ? (ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>{{ active.answerText }}</span>
      </div>
      <div class="p2e-row">
        <b>解析</b>
        <span>{{ active.analysis }}</span>
      </div>
      <div class="p2e-row p2e-method">
        <b>方法提炼</b>
        <span>{{ active.method }}</span>
      </div>
    </template>
  </div>
</template>
