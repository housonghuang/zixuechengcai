<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

interface OptionItem {
  key: string
  text: string
}

const props = defineProps<{
  title: string
  quizTitle: string
  options: OptionItem[]
  answer: string
  multiple?: boolean
  wrongTip?: string
  rightTip?: string
  answerText: string
  analysis: string
  steps: string[]
  method: string
  formula?: string
  diagram?: string
  diagramLabel?: string
}>()

const sel = ref<string[]>([])
const checked = ref(false)
const step = ref(0)

/* ---------- 分步播放（rAF + 统一倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const stepProgress = ref(0)
const STEP_MS = 2600
let raf = 0
let last = 0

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
    if (step.value < props.steps.length - 1) {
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
  if (!props.steps.length) return
  if (playing.value) {
    stopPlayback()
    return
  }
  if (step.value >= props.steps.length - 1 && stepProgress.value >= 1 - 1e-6) {
    step.value = 0
    stepProgress.value = 0
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function resetPlayback() {
  stopPlayback()
  step.value = 0
  stepProgress.value = 0
}

function resetAll() {
  sel.value = []
  checked.value = false
  resetPlayback()
}

watch(
  () => props.quizTitle,
  () => {
    resetAll()
  }
)

function pick(key: string) {
  if (props.multiple) {
    const i = sel.value.indexOf(key)
    if (i >= 0) sel.value.splice(i, 1)
    else sel.value.push(key)
  } else {
    sel.value = [key]
  }
  checked.value = false
}

const sortedSel = computed(() => [...sel.value].sort().join(''))
const sortedAnswer = computed(() => [...props.answer].sort().join(''))
const ok = computed(() => sortedSel.value === sortedAnswer.value)

function setStep(i: number) {
  stopPlayback()
  step.value = Math.max(0, Math.min(props.steps.length - 1, i))
  stepProgress.value = 0
}

const stepLabel = computed(() => `步骤 ${step.value + 1} / ${Math.max(1, props.steps.length)}`)
const progressPct = computed(() => Math.max(0, Math.min(100, stepProgress.value * 100)))

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="p3-example">
    <div class="p3-qbox">
      <div class="p3-qtitle">{{ title }}</div>
      <div class="p3-quiz-title">{{ quizTitle }}</div>
      <div class="p3-picks opts">
        <button
          v-for="o in options"
          :key="o.key"
          type="button"
          :class="{ on: sel.includes(o.key) }"
          @click="pick(o.key)"
        >
          <b>{{ o.key }}.</b> {{ o.text }}
        </button>
      </div>
      <div class="p3-picks">
        <button type="button" :disabled="!sel.length" @click="checked = true">提交答案</button>
      </div>
      <div v-if="checked" class="p3-row" :class="ok ? 'ok' : 'bad'">
        <b>{{ ok ? '回答正确！答案 ' + answer : '再想一想，正确答案是 ' + answer }}</b>
        <span>{{ ok ? rightTip || '思路正确，继续看下面的分步解析。' : wrongTip || '对照受力或运动过程再分析一次。' }}</span>
      </div>
    </div>

    <div v-if="formula" class="p3-formula">{{ formula }}</div>

    <div v-if="diagram" class="p3-diagram">
      <div v-if="diagramLabel" class="p3-diagram-label">{{ diagramLabel }}</div>
      <div
        class="p3-diagram-body"
        :class="{ playing, paused: !playing && stepProgress > 0 }"
        :data-step="step"
        :style="{ '--p3-step-progress': stepProgress }"
        v-html="diagram"
      ></div>
      <div class="p3-coach-controls">
        <button type="button" class="p3-btn" :class="{ on: playing }" @click="togglePlay">
          {{ playing ? '暂停' : '播放' }}
        </button>
        <button type="button" class="p3-btn" @click="resetPlayback">重置</button>
        <button type="button" class="p3-btn" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
        <button type="button" class="p3-btn" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">下一步</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="p3-readout p3-step-readout"><span>{{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}%</span></span>
      </div>
      <div class="p3-play-progress" aria-hidden="true">
        <i :style="{ width: progressPct + '%' }"></i>
      </div>
    </div>
    <slot />

    <div class="p3-analysis-head">答案解析</div>
    <div class="p3-row"><b>答案</b><span>{{ answerText }}</span></div>
    <div class="p3-row"><b>解析</b><span>{{ analysis }}</span></div>

    <div class="p3-steps">
      <div
        v-for="(s, i) in steps"
        :key="i"
        class="p3-step"
        :class="{ active: i === step, done: i < step }"
        @click="setStep(i)"
      >
        {{ s }}
      </div>
    </div>

    <div class="p3-row p3-method"><b>方法提炼</b><span>{{ method }}</span></div>
  </div>
</template>
