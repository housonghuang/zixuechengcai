<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import { coachTabs } from '../coachData'
import TopicFigure from './TopicFigure.vue'

const props = defineProps<{ lessonId: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId] ?? [])
const activeKey = ref('')
const active = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])
const tabIndex = computed(() => Math.max(0, tabs.value.findIndex((t) => t.key === activeKey.value)))

function initTab() {
  const list = tabs.value
  if (!list.length) {
    activeKey.value = ''
    return
  }
  if (!list.some((t) => t.key === activeKey.value)) activeKey.value = list[0].key
}

/* ---------- 自测 ---------- */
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

/* ---------- 分步播放 ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
const stepProgress = ref(0)
const STEP_MS = 3000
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

watch(
  () => [props.lessonId, tabs.value.length],
  () => {
    initTab()
    resetAll()
  },
  { immediate: true }
)
watch(activeKey, () => resetAll())

const steps = computed(() => active.value?.panel.steps ?? [])
const stepLabel = computed(() => `步骤 ${step.value + 1} / ${Math.max(1, steps.value.length)}`)
const progressPct = computed(() => Math.max(0, Math.min(100, stepProgress.value * 100)))

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="player coach lesson-coach p8b-coach p8b-topic-coach">
    <div class="head">
      <span class="title">{{ title || '专题精讲' }} · 广东中考常考题型精讲</span>
      <span class="sub">交互实验台 · 自测作答 · 分步解析 · 方法提炼</span>
    </div>

    <div v-if="tabs.length" class="tabs">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="{ on: t.key === activeKey }"
        @click="activeKey = t.key"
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
                : '再想一想：' + (active.panel.wrongTip || '对照规律或公式再分析一次')
            }}
          </span>
        </div>
      </div>

      <div v-if="active.panel.formula" class="formula">{{ active.panel.formula }}</div>

      <div class="lc-diagram topic-diagram">
        <div v-if="active.panel.diagramLabel" class="lc-diagram-label">{{ active.panel.diagramLabel }}</div>
        <TopicFigure
          :topic="lessonId"
          :tab="tabIndex"
          :step="step"
          :progress="stepProgress"
          :playing="playing"
        />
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
  flex-wrap: wrap;
  gap: 8px;
  margin: 10px 0 12px;
}
.tabs button {
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  cursor: pointer;
  font-size: 13px;
}
.tabs button.on {
  background: #1d4ed8;
  border-color: #3b82f6;
  color: #fff;
}
.qbox {
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
  background: #0f172a;
}
.qtitle {
  line-height: 1.7;
  color: #e2e8f0;
  margin-bottom: 10px;
}
.opts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
}
.opts button {
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #dbeafe;
  cursor: pointer;
  line-height: 1.6;
}
.opts button.on {
  border-color: #fbbf24;
  background: #422006;
}
.verdict {
  margin-left: 10px;
  font-size: 13px;
}
.verdict.ok {
  color: #34d399;
}
.verdict.bad {
  color: #f87171;
}
.formula {
  margin: 12px 0;
  padding: 10px 12px;
  border-left: 3px solid #60a5fa;
  background: #0f172a;
  border-radius: 8px;
  color: #bfdbfe;
  line-height: 1.7;
}
.lc-diagram {
  margin: 12px 0;
}
.lc-diagram-label {
  margin-bottom: 6px;
  font-size: 13px;
  color: #fbbf24;
}
.lc-controls {
  margin-top: 8px;
  align-items: center;
}
.lc-controls button {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #cbd5e1;
  cursor: pointer;
}
.lc-controls button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.lc-step-readout {
  font-size: 12px;
  color: #94a3b8;
}
.lc-progress {
  height: 6px;
  border-radius: 999px;
  background: #0f172a;
  overflow: hidden;
  margin-top: 8px;
}
.lc-progress i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #22d3ee);
}
.analysis-head {
  margin-top: 14px;
  font-weight: 700;
  color: #93c5fd;
}
.row {
  display: flex;
  gap: 10px;
  margin-top: 8px;
  padding: 10px 12px;
  border: 1px solid #334155;
  border-radius: 10px;
  background: #0f172a;
  line-height: 1.7;
  color: #e2e8f0;
}
.row b {
  flex: 0 0 auto;
  color: #fbbf24;
}
.row.ok {
  border-color: #10b981;
}
.row.bad {
  border-color: #ef4444;
}
.row.method {
  border-color: #3b82f6;
}
.steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #94a3b8;
  cursor: pointer;
  line-height: 1.6;
  font-size: 13px;
}
.step.active {
  border-color: #fbbf24;
  background: #422006;
  color: #fde68a;
}
.step.done {
  color: #cbd5e1;
}
@media (max-width: 640px) {
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
