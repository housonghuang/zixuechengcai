<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import CoachFigure from './CoachFigure.vue'
import { coachTabs } from './coachData'

const props = defineProps<{ lessonId?: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId || 'jc9-formula'] ?? [])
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

/* ---------- 案例切换 ---------- */
const caseIdx = ref(0)
const activeCase = computed(() => active.value?.cases?.[caseIdx.value])

/* ---------- 化学式切换与质量贡献动态柱状图 ---------- */
interface Elem {
  sym: string
  ar: number
  count: number
  valence: string
}
interface FormulaItem {
  formula: string
  name: string
  elems: Elem[]
}
const formulas: FormulaItem[] = [
  { formula: 'H₂O', name: '水', elems: [{ sym: 'H', ar: 1, count: 2, valence: '+1' }, { sym: 'O', ar: 16, count: 1, valence: '−2' }] },
  { formula: 'CO₂', name: '二氧化碳', elems: [{ sym: 'C', ar: 12, count: 1, valence: '+4' }, { sym: 'O', ar: 16, count: 2, valence: '−2' }] },
  { formula: 'CaCO₃', name: '碳酸钙', elems: [{ sym: 'Ca', ar: 40, count: 1, valence: '+2' }, { sym: 'C', ar: 12, count: 1, valence: '+4' }, { sym: 'O', ar: 16, count: 3, valence: '−2' }] },
  { formula: 'Fe₂O₃', name: '氧化铁', elems: [{ sym: 'Fe', ar: 56, count: 2, valence: '+3' }, { sym: 'O', ar: 16, count: 3, valence: '−2' }] },
  { formula: 'NH₄NO₃', name: '硝酸铵', elems: [{ sym: 'N', ar: 14, count: 2, valence: '−3 / +5' }, { sym: 'H', ar: 1, count: 4, valence: '+1' }, { sym: 'O', ar: 16, count: 3, valence: '−2' }] },
  { formula: 'H₂SO₄', name: '硫酸', elems: [{ sym: 'H', ar: 1, count: 2, valence: '+1' }, { sym: 'S', ar: 32, count: 1, valence: '+6' }, { sym: 'O', ar: 16, count: 4, valence: '−2' }] },
  { formula: 'KMnO₄', name: '高锰酸钾', elems: [{ sym: 'K', ar: 39, count: 1, valence: '+1' }, { sym: 'Mn', ar: 55, count: 1, valence: '+7' }, { sym: 'O', ar: 16, count: 4, valence: '−2' }] }
]
const formulaIdx = ref(0)
const sampleMass = ref(100)
const cur = computed(() => formulas[formulaIdx.value] ?? formulas[0])

interface Contrib {
  sym: string
  part: number
  pct: number
  mass: number
  valence: string
  count: number
  ar: number
}
const mr = computed(() => cur.value.elems.reduce((s, e) => s + e.ar * e.count, 0))
const contributions = computed<Contrib[]>(() =>
  cur.value.elems.map((e) => {
    const part = e.ar * e.count
    const pct = (part / mr.value) * 100
    return { sym: e.sym, part, pct, mass: (sampleMass.value * pct) / 100, valence: e.valence, count: e.count, ar: e.ar }
  })
)
const activeBar = computed(() => step.value % Math.max(1, contributions.value.length))
const calcPhase = computed(() => step.value % 4)

const valenceCols = ['−3', '−2', '−1', '+1', '+2', '+3', '+4', '+5', '+6', '+7']
const valenceRows = [
  { sym: 'H', vals: ['', '', '', '+1', '', '', '', '', '', ''] },
  { sym: 'O', vals: ['', '−2', '', '', '', '', '', '', '', ''] },
  { sym: 'C', vals: ['', '', '', '', '', '', '+4', '', '', ''] },
  { sym: 'N', vals: ['−3', '', '', '', '', '', '+4', '+5', '', ''] },
  { sym: 'S', vals: ['', '−2', '', '', '', '', '+4', '', '+6', ''] },
  { sym: 'Cl', vals: ['', '', '−1', '', '', '+3', '+4', '', '', '+7'] },
  { sym: 'Ca', vals: ['', '', '', '', '+2', '', '', '', '', ''] },
  { sym: 'Fe', vals: ['', '', '', '', '+2', '+3', '', '', '', ''] },
  { sym: 'Mn', vals: ['', '', '', '', '+2', '+3', '+4', '', '', '+7'] }
]
const activeElems = computed(() => new Set(cur.value.elems.map((e) => e.sym)))
const calcSteps = [
  '① 标价：依据化合物中正负化合价代数和为 0',
  '② 求 Mr：Σ(相对原子质量×原子个数)',
  '③ 求质量比：各元素 (Ar×个数) 之比',
  '④ 求质量分数：w = (Ar×个数)/Mr × 100%'
]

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
  formulaIdx.value = 0
  sampleMass.value = 100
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
  () => [tabs.value.length],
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
  <div class="player coach lesson-coach jc9-coach formula-valence-coach">
    <div class="head">
      <span class="title">{{ title || '化学式与化合价' }} · 中考常考题型精讲</span>
      <span class="sub">化合价网格 → 质量贡献柱状图 → 计算步骤联动</span>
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
                : '再想一想：' + (active.wrongTip || '对照教材知识再分析一次')
            }}
          </span>
        </div>
      </div>

      <div v-if="active.cases?.length" class="picks fv-cases">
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
      <div v-if="activeCase" class="row fv-case-detail">
        <b>案例</b>
        <span>{{ activeCase.detail }} <template v-if="activeCase.note">{{ activeCase.note }}</template></span>
      </div>
      <div v-if="activeCase?.formula" class="formula">{{ activeCase.formula }}</div>

      <!-- 化学式选择 + 专属动态 SVG：化合价网格与元素质量贡献柱状图 -->
      <div class="picks fv-formulas">
        <button
          v-for="(f, i) in formulas"
          :key="f.formula"
          type="button"
          :class="{ on: formulaIdx === i }"
          @click="formulaIdx = i"
        >
          {{ f.formula }}（{{ f.name }}）
        </button>
      </div>

      <div class="lc-diagram-body fv-body" :class="{ playing }">
        <svg viewBox="0 0 640 300" role="img" aria-label="化合价网格与元素质量贡献动态柱状图">
          <rect x="0" y="0" width="640" height="300" class="lc-bg cf9-bg" />

          <!-- 左侧：化合价网格 -->
          <rect x="12" y="10" width="292" height="206" rx="10" class="fv-panel" />
          <text x="26" y="30" class="fv-title" font-size="12" font-weight="700">
            常见元素化合价网格（高亮：{{ cur.formula }}）
          </text>
          <g v-for="(c, ci) in valenceCols" :key="'c' + c">
            <rect :x="48 + ci * 25" y="38" width="23" height="18" rx="4" class="fv-grid-head" />
            <text :x="59.5 + ci * 25" y="51" text-anchor="middle" class="fv-head-text" font-size="9">{{ c }}</text>
          </g>
          <text x="26" y="51" class="fv-head-text" font-size="9.5">元素</text>
          <g v-for="(row, ri) in valenceRows" :key="row.sym">
            <rect
              x="16"
              :y="60 + ri * 17"
              width="284"
              height="15"
              rx="3"
              class="fv-grid-row"
              :class="{ 'fv-grid-row-on': activeElems.has(row.sym) }"
            />
            <text x="26" :y="71 + ri * 17" class="fv-grid-text" font-size="9.5" font-weight="700">
              {{ row.sym }}
            </text>
            <g v-for="(v, ci) in row.vals" :key="row.sym + ci">
              <text
                v-if="v"
                :x="59.5 + ci * 25"
                :y="71 + ri * 17"
                text-anchor="middle"
                class="fv-val-text"
                :class="{ 'fv-val-on': activeElems.has(row.sym) }"
                font-size="9"
              >
                {{ v }}
              </text>
            </g>
          </g>

          <!-- 右侧：元素质量贡献柱状图 -->
          <rect x="314" y="10" width="314" height="206" rx="10" class="fv-panel" />
          <text x="328" y="30" class="fv-title" font-size="12" font-weight="700">
            元素质量贡献 · Mr = {{ mr }}
          </text>
          <line x1="328" y1="44" x2="328" y2="194" class="fv-axis" />
          <g v-for="(c, i) in contributions" :key="c.sym + i">
            <rect
              :x="338 + i * 92"
              :y="190 - (c.pct / 100) * 140"
              width="58"
              :height="Math.max(3, (c.pct / 100) * 140)"
              rx="6"
              class="fv-bar"
              :class="{ 'fv-bar-on': i === activeBar }"
            />
            <text :x="367 + i * 92" y="206" text-anchor="middle" class="fv-bar-label" font-size="10.5" font-weight="700">
              {{ c.sym }}
            </text>
            <text :x="367 + i * 92" :y="184 - (c.pct / 100) * 140" text-anchor="middle" class="fv-bar-num" font-size="9.5">
              {{ c.pct.toFixed(1) }}%
            </text>
            <text :x="367 + i * 92" y="220" text-anchor="middle" class="fv-grid-text" font-size="9">
              {{ c.ar }}×{{ c.count }}={{ c.part }}
            </text>
          </g>

          <!-- 底部：计算步骤高亮条与连接线 -->
          <line x1="30" y1="252" x2="610" y2="252" class="fv-track" />
          <g v-for="(s, i) in calcSteps" :key="i">
            <line v-if="i > 0" :x1="20 + (i - 1) * 154 + 138" y1="252" :x2="20 + i * 154" y2="252" class="fv-track" />
            <rect
              :x="20 + i * 154"
              y="236"
              width="138"
              height="34"
              rx="8"
              class="fv-step-box"
              :class="{ 'fv-step-on': i === calcPhase }"
            />
            <text :x="89 + i * 154" y="256" text-anchor="middle" class="fv-step-text" font-size="9.2">
              {{ s }}
            </text>
            <circle
              v-if="i === calcPhase"
              :cx="89 + i * 154"
              cy="236"
              r="4"
              class="fv-particle"
              :class="{ 'fv-particle-play': playing }"
            />
          </g>
        </svg>
      </div>

      <!-- 滑块联动读数 -->
      <div class="sliders fv-sliders">
        <label>
          <span>样品质量 = {{ sampleMass }} g</span>
          <input v-model.number="sampleMass" type="range" min="10" max="100" step="5" />
        </label>
      </div>
      <div class="row readout">
        <b>联动读数</b>
        <span>
          {{ cur.formula }} 的 Mr = {{ mr }}；
          各元素质量分数：
          <template v-for="(c, i) in contributions" :key="c.sym + i">
            {{ c.sym }} {{ c.pct.toFixed(1) }}%（{{ sampleMass }} g 中含 {{ c.mass.toFixed(2) }} g）<template v-if="i < contributions.length - 1">、</template>
          </template>
        </span>
      </div>

      <div v-if="active.formula && !activeCase?.formula" class="formula">{{ active.formula }}</div>

      <div v-if="active.diagram?.length" class="lc-diagram">
        <div class="lc-diagram-body" :class="{ playing }">
          <CoachFigure :lines="active.diagram" :step="step" :playing="playing" />
        </div>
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

      <div class="picks fv-controls">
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
          {{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}% ·
          {{ cur.formula }}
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
      <div class="row method readout">
        <b>方法提炼</b>
        <span>{{ active.method }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.jc9-coach {
  --jc9-panel-on: var(--jc9-panel-alt, #172554);
  --jc9-blue: var(--jc9-accent, #38bdf8);
  --jc9-amber: var(--jc9-warn, #fbbf24);
  --jc9-amber-text: var(--jc9-warn, #fde68a);
  --jc9-green: var(--jc9-good, #34d399);
  --jc9-green-text: var(--jc9-good, #bbf7d0);
  --jc9-red: var(--jc9-bad, #f87171);
  --jc9-red-text: var(--jc9-bad, #fecaca);
  --jc9-on-accent: var(--jc9-on-text, #ffffff);
}
.player {
  background: var(--jc9-panel, #1e293b);
  border: 1px solid var(--jc9-border, #334155);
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
  color: var(--jc9-accent, #93c5fd);
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: var(--jc9-muted, #94a3b8);
}
.tabs,
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin: 8px 0;
}
.tabs button,
.picks button {
  background: var(--jc9-bg, #0b1220);
  border: 1px solid var(--jc9-border, #334155);
  color: var(--jc9-muted, #94a3b8);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on,
.picks button.on,
.picks button:hover {
  background: var(--jc9-panel-on, #172554);
  border-color: var(--jc9-blue, #3b82f6);
  color: var(--jc9-accent, #bfdbfe);
  font-weight: 700;
}
.picks button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: var(--jc9-bg, #0f172a);
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: var(--jc9-text, #e2e8f0);
  margin-bottom: 8px;
}
.qtitle b {
  color: var(--jc9-accent, #93c5fd);
}
.picks.opts button {
  border-radius: 10px;
  text-align: left;
  line-height: 1.6;
  padding: 6px 12px;
}
.picks.opts button b {
  color: var(--jc9-accent, #93c5fd);
  margin-right: 4px;
}
.verdict {
  font-size: 12px;
  line-height: 1.6;
  color: var(--jc9-muted, #94a3b8);
}
.verdict.ok {
  color: var(--jc9-green, #86efac);
}
.verdict.bad {
  color: var(--jc9-red, #fca5a5);
}
.lc-diagram {
  margin-top: 10px;
}
.lc-diagram-body {
  background: var(--jc9-bg, #0b1220);
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 12px;
  overflow: hidden;
}
.fv-body svg {
  width: 100%;
  height: auto;
  display: block;
}
.cf9-bg {
  fill: var(--jc9-bg, #0b1220);
}
.fv-panel {
  fill: var(--jc9-panel, #0f172a);
  stroke: var(--jc9-border, #334155);
}
.fv-title {
  fill: var(--jc9-accent, #93c5fd);
}
.fv-grid-head {
  fill: var(--jc9-panel-on, #172554);
  stroke: var(--jc9-border, #334155);
}
.fv-head-text,
.fv-grid-text {
  fill: var(--jc9-muted, #94a3b8);
}
.fv-grid-row {
  fill: transparent;
}
.fv-grid-row-on {
  fill: var(--jc9-panel-on, #172554);
}
.fv-val-text {
  fill: var(--jc9-muted, #94a3b8);
}
.fv-val-on {
  fill: var(--jc9-amber, #fbbf24);
  font-weight: 700;
}
.fv-axis {
  stroke: var(--jc9-border, #334155);
  stroke-width: 1.5;
}
.fv-bar {
  fill: var(--jc9-blue, #3b82f6);
  opacity: 0.65;
  transition: height 0.25s, y 0.25s, opacity 0.2s;
}
.fv-bar-on {
  fill: var(--jc9-amber, #f59e0b);
  opacity: 1;
}
.fv-bar-label,
.fv-bar-num {
  fill: var(--jc9-text, #e2e8f0);
}
.fv-track {
  stroke: var(--jc9-border, #334155);
  stroke-width: 2;
}
.fv-step-box {
  fill: var(--jc9-panel, #0f172a);
  stroke: var(--jc9-border, #334155);
}
.fv-step-on {
  stroke: var(--jc9-amber, #f59e0b);
  stroke-width: 2;
}
.fv-step-text {
  fill: var(--jc9-text, #cbd5e1);
}
.fv-particle {
  fill: var(--jc9-amber, #f59e0b);
}
.fv-particle-play {
  animation: fv-pulse 1s ease-in-out infinite;
}
@keyframes fv-pulse {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}
.formula {
  margin-top: 10px;
  padding: 8px 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13.5px;
  color: var(--jc9-amber, #fbbf24);
  line-height: 1.7;
  white-space: pre-line;
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 10px;
  background: var(--jc9-bg, #0f172a);
}
.fv-sliders {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.fv-sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--jc9-text, #cbd5e1);
  min-width: 200px;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 10px;
  background: var(--jc9-bg, #0f172a);
  font-size: 12.5px;
  color: var(--jc9-text, #cbd5e1);
  line-height: 1.65;
  cursor: pointer;
}
.step.active {
  border-color: var(--jc9-amber, #f59e0b);
  background: var(--jc9-panel, #1e293b);
  color: var(--jc9-amber-text, #fde68a);
}
.step.done {
  opacity: 0.78;
}
.fv-controls {
  margin-top: 10px;
}
.lc-step-readout {
  font-size: 12px;
  color: var(--jc9-muted, #94a3b8);
  padding: 4px 10px;
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 999px;
  background: var(--jc9-bg, #0f172a);
}
.lc-progress {
  height: 6px;
  border-radius: 999px;
  background: var(--jc9-bg, #0f172a);
  border: 1px solid var(--jc9-border, #334155);
  margin-top: 8px;
  overflow: hidden;
}
.lc-progress i {
  display: block;
  height: 100%;
  background: var(--jc9-blue, #3b82f6);
  transition: width 0.08s linear;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid var(--jc9-amber, #f59e0b);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--jc9-amber, #fbbf24);
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: var(--jc9-bg, #0f172a);
  border: 1px solid var(--jc9-border, #334155);
  border-radius: 10px;
  font-size: 12.5px;
  color: var(--jc9-text, #cbd5e1);
  line-height: 1.7;
}
.row b {
  color: var(--jc9-accent, #93c5fd);
  flex-shrink: 0;
}
.row.ok {
  border-color: var(--jc9-green, #86efac);
  color: var(--jc9-green-text, #bbf7d0);
}
.row.bad {
  border-color: var(--jc9-red, #fca5a5);
  color: var(--jc9-red-text, #fecaca);
}
.row.method {
  color: var(--jc9-accent, #dbeafe);
}
</style>
