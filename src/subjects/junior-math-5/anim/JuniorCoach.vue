<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { coachTabs } from './coachData'
import CoachFigure from './CoachFigure.vue'

const props = defineProps<{ lessonId: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId] ?? [])
const activeKey = ref('')
const active = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])
const tabIndex = computed(() => Math.max(0, tabs.value.findIndex((t) => t.key === activeKey.value)))

/* ---------- 答题状态 ---------- */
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

/* ---------- 案例切换 ---------- */
const caseIdx = ref(0)
const activeCase = computed(() => active.value?.cases?.[caseIdx.value])

/* ---------- 分步播放（rAF + 统一倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
const stepProgress = ref(0)
const STEP_MS = 2200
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
  caseIdx.value = 0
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

const diagramHeight = computed(() => {
  const n = active.value?.diagram?.length ?? 0
  return Math.max(120, n * 54 + 24)
})

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="player coach lesson-coach junior-coach">
    <div class="head">
      <span class="title">{{ title || '例题精讲' }} · 广东中考与名校常考题型精讲</span>
      <span class="sub">自测作答 → 分步解析 → 方法提炼</span>
    </div>

    <div v-if="tabs.length" class="tabs">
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
      <div class="qbox">
        <div class="qtitle"><b>{{ active.title }}</b> {{ active.quizTitle }}</div>
        <div class="picks opts">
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
        <div class="picks">
          <button type="button" :disabled="!sel.length" @click="checked = true">提交答案</button>
          <span v-if="checked" class="verdict" :class="ok ? 'ok' : 'bad'">
            {{
              ok
                ? '回答正确：' + active.answer
                : '再想一想：' + (active.wrongTip || '对照题意与公式再分析一次')
            }}
          </span>
        </div>
      </div>

      <div v-if="active.cases?.length" class="picks cc-cases">
        <button
          v-for="(c, i) in active.cases"
          :key="c.label"
          type="button"
          :class="{ on: caseIdx === i }"
          @click="caseIdx = i"
        >
          {{ c.label }}
        </button>
      </div>
      <div v-if="activeCase" class="row cc-case-detail" :class="{ 'case-on': true }">
        <b>情境</b>
        <span>
          {{ activeCase.detail }}
          <template v-if="activeCase.note"> {{ activeCase.note }}</template>
        </span>
      </div>
      <div v-if="activeCase?.formula" class="formula">{{ activeCase.formula }}</div>

      <div v-if="active.formula && !activeCase?.formula" class="formula">{{ active.formula }}</div>

      <div v-if="active.diagram?.length" class="lc-diagram">
        <div class="lc-diagram-body" :class="{ playing }">
          <svg :viewBox="`0 0 640 ${diagramHeight}`" role="img" :aria-label="active.title">
            <rect x="0" y="0" width="640" :height="diagramHeight" class="lc-bg" />
            <g v-for="(line, i) in active.diagram" :key="i">
              <rect
                x="20"
                :y="12 + i * 54"
                width="600"
                height="40"
                rx="10"
                class="lc-panel"
                :class="{ 'lc-panel-on': i === Math.min(step, active.diagram.length - 1) }"
              />
              <circle cx="42" :cy="32 + i * 54" r="10" class="lc-blue" />
              <text x="42" :y="36 + i * 54" text-anchor="middle" class="lc-white" font-size="11">
                {{ i + 1 }}
              </text>
              <text x="64" :y="37 + i * 54" class="lc-text" font-size="13">{{ line }}</text>
            </g>
          </svg>
        </div>
      </div>

      <CoachFigure
        :lesson-id="lessonId"
        :tab-index="tabIndex"
        :step="step"
        :progress="stepProgress"
        :playing="playing"
      />

      <div class="steps">
        <div
          v-for="(s, i) in steps"
          :key="i"
          class="step"
          :class="{ active: i === step, done: i < step }"
          @click="setStep(i)"
        >
          {{ s }}
        </div>
      </div>

      <div class="picks cc-controls">
        <button type="button" :class="{ on: playing }" @click="togglePlay">
          {{ playing ? '⏸ 暂停' : '▶ 播放' }}
        </button>
        <button type="button" @click="resetAll">↺ 重置</button>
        <button type="button" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
        <button type="button" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">
          下一步
        </button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="lc-step-readout">
          {{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}%
        </span>
      </div>
      <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="checked ? (ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>{{ active.answerText }}</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>{{ active.analysis }}</span>
      </div>
      <div class="row method">
        <b>方法提炼</b>
        <span>{{ active.method }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.tabs button:hover {
  border-color: #3b82f6;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.qtitle b {
  color: #93c5fd;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
  line-height: 1.65;
  white-space: pre-line;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button:hover,
.picks button.on {
  border-color: #3b82f6;
  color: #bfdbfe;
  background: #172554;
}
.picks button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.picks.opts button {
  border-radius: 10px;
  text-align: left;
  line-height: 1.6;
  padding: 6px 12px;
}
.picks.opts button b {
  color: #93c5fd;
  margin-right: 4px;
}
.verdict {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.6;
}
.verdict.ok {
  color: #86efac;
}
.verdict.bad {
  color: #fca5a5;
}
.cc-case-detail {
  margin-top: 8px;
}
.lc-diagram {
  margin-top: 10px;
}
.lc-diagram-body {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  overflow: hidden;
}
.lc-diagram-body svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
}
.lc-panel {
  fill: #0f172a;
  stroke: #334155;
  stroke-width: 1.5;
  transition: stroke 0.2s, fill 0.2s;
}
.lc-panel-on {
  stroke: #3b82f6;
  fill: #172554;
}
.lc-bg {
  fill: #0b1220;
}
.lc-text {
  fill: #e2e8f0;
}
.lc-white {
  fill: #ffffff;
}
.lc-blue {
  fill: #3b82f6;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border: 1px solid #334155;
  border-radius: 10px;
  background: #0f172a;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.65;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.step.active {
  border-color: #f59e0b;
  background: #1e293b;
  color: #fde68a;
}
.step.done {
  opacity: 0.75;
}
.cc-controls {
  margin-top: 10px;
}
.lc-step-readout {
  font-size: 12px;
  color: #94a3b8;
  padding: 4px 10px;
  border: 1px solid #334155;
  border-radius: 999px;
  background: #0f172a;
}
.lc-progress {
  height: 6px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid #334155;
  margin-top: 8px;
  overflow: hidden;
}
.lc-progress i {
  display: block;
  height: 100%;
  background: #3b82f6;
  transition: width 0.08s linear;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row.ok {
  border-color: #86efac;
  background: #052e16;
  color: #bbf7d0;
}
.row.bad {
  border-color: #fca5a5;
  background: #450a0a;
  color: #fecaca;
}
.row.method {
  background: #172554;
  border-color: #3b82f6;
  color: #dbeafe;
}
.row.method b {
  color: #bfdbfe;
}
</style>
