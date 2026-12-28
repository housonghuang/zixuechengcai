<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { coachTabs } from './coachData'

const props = defineProps<{ lessonId: string; title?: string; initialTab?: string }>()

const tabs = computed(() => coachTabs[props.lessonId] ?? [])
const activeKey = ref('')

function initTab() {
  const list = tabs.value
  if (!list.length) {
    activeKey.value = ''
    return
  }
  if (props.initialTab && list.some((t) => t.key === props.initialTab)) {
    activeKey.value = props.initialTab
  } else if (!list.some((t) => t.key === activeKey.value)) {
    activeKey.value = list[0].key
  }
}

const active = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])

/* ---------- 答题状态 ---------- */
const sel = ref<string[]>([])
const checked = ref(false)

function pick(key: string) {
  if (active.value?.panel.multiple) {
    const i = sel.value.indexOf(key)
    if (i >= 0) sel.value.splice(i, 1)
    else sel.value.push(key)
  } else {
    sel.value = [key]
  }
  checked.value = false
}

const sortedSel = computed(() => [...sel.value].sort().join(''))
const sortedAnswer = computed(() => [...(active.value?.panel.answer ?? '')].sort().join(''))
const ok = computed(() => sortedSel.value === sortedAnswer.value)

/* ---------- 分步播放（rAF + 统一倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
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
  const total = active.value?.panel.steps.length ?? 0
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
  const total = active.value?.panel.steps.length ?? 0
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

function resetPlayback() {
  stopPlayback()
  step.value = 0
  stepProgress.value = 0
}

function setStep(i: number) {
  const total = active.value?.panel.steps.length ?? 1
  stopPlayback()
  step.value = Math.max(0, Math.min(total - 1, i))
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

watch(
  () => [props.lessonId, props.initialTab, tabs.value.length],
  () => {
    initTab()
    resetAll()
  },
  { immediate: true }
)

watch(activeKey, () => {
  resetAll()
})

const steps = computed(() => active.value?.panel.steps ?? [])
const stepLabel = computed(() => `步骤 ${step.value + 1} / ${Math.max(1, steps.value.length)}`)
const progressPct = computed(() => Math.max(0, Math.min(100, stepProgress.value * 100)))

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="player coach lesson-coach">
    <div class="head">
      <span class="title">{{ title || '例题精讲' }} · 常考题型精讲</span>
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
        <div class="qtitle"><b>{{ active.panel.title }}</b> {{ active.panel.quizTitle }}</div>
        <div class="picks opts">
          <button
            v-for="o in active.panel.options"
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
                ? '回答正确：' + active.panel.answer
                : '再想一想：' + (active.panel.wrongTip || '对照受力或过程再分析一次')
            }}
          </span>
        </div>
      </div>

      <div v-if="active.panel.formula" class="formula">{{ active.panel.formula }}</div>

      <div class="lc-diagram">
        <div v-if="active.panel.diagramLabel" class="lc-diagram-label">{{ active.panel.diagramLabel }}</div>
        <div
          class="lc-diagram-body"
          :class="{ playing, paused: !playing && stepProgress > 0 }"
          :data-step="step"
          v-html="active.panel.diagram"
        ></div>
        <div class="picks lc-controls">
          <button type="button" :class="{ on: playing }" @click="togglePlay">
            {{ playing ? '⏸ 暂停' : '▶ 播放' }}
          </button>
          <button type="button" @click="resetPlayback">↺ 重置</button>
          <button type="button" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
          <button type="button" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">下一步</button>
          <PlaybackSpeedControl v-model="playbackSpeed" />
          <span class="lc-step-readout">{{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}%</span>
        </div>
        <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="checked ? (ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>{{ active.panel.answerText }}</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>{{ active.panel.analysis }}</span>
      </div>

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

      <div class="row method">
        <b>方法提炼</b>
        <span>{{ active.panel.method }}</span>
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
  font-size: 14.5px;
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
.picks.opts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 7px 10px;
  line-height: 1.6;
}
.picks.opts button b {
  color: #93c5fd;
}
.verdict {
  font-size: 12.5px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #334155;
  line-height: 1.5;
}
.verdict.ok {
  color: #86efac;
  border-color: #22c55e;
  background: #052e16;
}
.verdict.bad {
  color: #fca5a5;
  border-color: #ef4444;
  background: #450a0a;
}
.lc-diagram {
  margin-top: 10px;
}
.lc-diagram-label {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 4px;
}
.lc-diagram-body :deep(svg) {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
}
.lc-diagram-body :deep(svg .lc-bg) {
  fill: #0b1220;
}
.lc-diagram-body :deep(svg .lc-panel) {
  fill: #1e293b;
  stroke: #334155;
}
.lc-diagram-body :deep(svg .lc-grid) {
  stroke: #334155;
}
.lc-diagram-body :deep(svg .lc-axis) {
  stroke: #94a3b8;
}
.lc-diagram-body :deep(svg .lc-text) {
  fill: #cbd5e1;
}
.lc-diagram-body :deep(svg .lc-muted) {
  fill: #94a3b8;
}
.lc-diagram-body :deep(svg .lc-blue) {
  fill: #60a5fa;
}
.lc-diagram-body :deep(svg .lc-blue-s) {
  stroke: #60a5fa;
}
.lc-diagram-body :deep(svg .lc-amber) {
  fill: #fbbf24;
}
.lc-diagram-body :deep(svg .lc-amber-s) {
  stroke: #fbbf24;
}
.lc-diagram-body :deep(svg .lc-green) {
  fill: #34d399;
}
.lc-diagram-body :deep(svg .lc-green-s) {
  stroke: #34d399;
}
.lc-diagram-body :deep(svg .lc-red) {
  fill: #f87171;
}
.lc-diagram-body :deep(svg .lc-red-s) {
  stroke: #f87171;
}
.lc-diagram-body :deep(svg .lc-orange) {
  fill: #fb923c;
}
.lc-diagram-body :deep(svg .lc-orange-s) {
  stroke: #fb923c;
}
.lc-diagram-body :deep(svg .lc-purple) {
  fill: #c084fc;
}
.lc-diagram-body :deep(svg .lc-purple-s) {
  stroke: #c084fc;
}
.lc-diagram-body :deep(svg .lc-dot) {
  fill: #fbbf24;
}
.lc-diagram-body :deep(svg .lc-ball) {
  fill: #60a5fa;
  stroke: #dbeafe;
  stroke-width: 1.5;
}
.lc-diagram-body :deep(svg .lc-arrow) {
  fill: none;
  stroke-width: 2.5;
}
.lc-diagram-body :deep(svg .lc-dash) {
  stroke-dasharray: 5 5;
}
.lc-diagram-body.playing :deep(svg .lc-dot) {
  animation: lc-pulse 1.1s ease-in-out infinite;
}
.lc-diagram-body.playing :deep(svg .lc-arrow) {
  animation: lc-pulse 1.4s ease-in-out infinite;
}
.lc-diagram-body.playing :deep(svg .lc-move) {
  animation: lc-float 2.2s ease-in-out infinite alternate;
}
.lc-diagram-body[data-step='0'] :deep(svg .lc-amber-s),
.lc-diagram-body[data-step='1'] :deep(svg .lc-green-s),
.lc-diagram-body[data-step='2'] :deep(svg .lc-red-s),
.lc-diagram-body[data-step='3'] :deep(svg .lc-blue-s) {
  filter: drop-shadow(0 0 3px rgba(251, 191, 36, 0.55));
}
.lc-progress {
  height: 4px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid #334155;
  margin-top: 8px;
  overflow: hidden;
}
.lc-progress i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #2563eb, #f59e0b);
  transition: width 0.08s linear;
}
.lc-step-readout {
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
  margin-left: auto;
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
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.row.method {
  border-color: #3b82f6;
  background: #0f172a;
}
.row.method b {
  color: #fbbf24;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
  cursor: pointer;
}
.step.done {
  color: #cbd5e1;
  border-color: #475569;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
}
@keyframes lc-float {
  from {
    transform: translateX(-14px);
  }
  to {
    transform: translateX(14px);
  }
}
@keyframes lc-pulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .lc-diagram-body.playing :deep(svg .lc-dot),
  .lc-diagram-body.playing :deep(svg .lc-arrow),
  .lc-diagram-body.playing :deep(svg .lc-move) {
    animation: none;
  }
}
@media (max-width: 560px) {
  .picks.opts {
    grid-template-columns: 1fr;
  }
  .lc-step-readout {
    margin-left: 0;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
