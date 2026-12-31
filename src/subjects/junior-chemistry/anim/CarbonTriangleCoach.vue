<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import CoachFigure from './CoachFigure.vue'
import { coachTabs } from './coachData'

const props = defineProps<{ lessonId?: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId || 'jc9-carbon-oxide'] ?? [])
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

/* ---------- 案例切换（数据案例 + 专属实验／除杂／滑块计算） ---------- */
const caseIdx = ref(0)
const activeCase = computed(() => active.value?.cases?.[caseIdx.value])
const labMode = ref<'phenomenon' | 'removal' | 'calc'>('phenomenon')
const removalPick = ref<'co2-co' | 'co-co2'>('co2-co')
const sampleMass = ref(100)
const purity = ref(80)

const phenomena = [
  { label: 'CO₂ 通入澄清石灰水', obs: '石灰水变浑浊，生成白色沉淀 CaCO₃', eq: 'CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O' },
  { label: 'CO 通过灼热 CuO', obs: '黑色氧化铜逐渐变为红色，生成气体使石灰水变浑浊', eq: 'CO + CuO =Δ= Cu + CO₂' },
  { label: '过量 CO₂ 通入石灰水', obs: '先变浑浊，继续通入后沉淀溶解又变澄清', eq: 'CaCO₃ + CO₂ + H₂O = Ca(HCO₃)₂' },
  { label: 'CO₂ 通入紫色石蕊试液', obs: '溶液变红，加热后又变回紫色', eq: 'CO₂ + H₂O = H₂CO₃；H₂CO₃ = H₂O + CO₂↑' }
]
const removalCases = [
  {
    key: 'co2-co' as const,
    label: 'CO₂ 中除少量 CO',
    method: '通过灼热的氧化铜，不能用点燃法（大量 CO₂ 不支持燃烧）',
    eq: 'CO + CuO =Δ= Cu + CO₂',
    note: '杂质 CO 转化为主气体 CO₂，不引入新气体'
  },
  {
    key: 'co-co2' as const,
    label: 'CO 中除少量 CO₂',
    method: '先通过足量 NaOH 溶液吸收 CO₂，再通过浓硫酸干燥',
    eq: 'CO₂ + 2NaOH = Na₂CO₃ + H₂O',
    note: '不能用灼热 CuO（会消耗主气体 CO）'
  }
]
const currentRemoval = computed(() => removalCases.find((c) => c.key === removalPick.value)!)
const pureCaCO3 = computed(() => (sampleMass.value * purity.value) / 100)
const co2Mass = computed(() => (pureCaCO3.value * 44) / 100)
const activePhenomenon = computed(() => phenomena[Math.min(step.value, phenomena.length - 1)])

/* ---------- 碳三角六条转化路线 ---------- */
interface Route {
  key: string
  name: string
  d: string
  lx: number
  ly: number
  mx: number
  my: number
  eq: string
}
const routes: Route[] = [
  { key: 'r1', name: 'C → CO₂', d: 'M 140 150 L 498 150', lx: 320, ly: 140, mx: 320, my: 150, eq: 'C + O₂ =点燃= CO₂（O₂ 充足）' },
  { key: 'r2', name: 'C → CO', d: 'M 128 124 L 284 76', lx: 196, ly: 84, mx: 206, my: 100, eq: '2C + O₂ =点燃= 2CO（O₂ 不足）' },
  { key: 'r3', name: 'CO → CO₂', d: 'M 356 76 L 512 124', lx: 448, ly: 84, mx: 434, my: 100, eq: '2CO + O₂ =点燃= 2CO₂ 或 CO + CuO =Δ= Cu + CO₂' },
  { key: 'r4', name: 'CO₂ → CO', d: 'M 512 148 Q 440 32 352 62', lx: 438, ly: 44, mx: 432, my: 72, eq: 'CO₂ + C =高温= 2CO' },
  { key: 'r5', name: 'CO₂ → CaCO₃', d: 'M 508 176 L 352 234', lx: 456, ly: 222, mx: 430, my: 205, eq: 'CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O' },
  { key: 'r6', name: 'CaCO₃ → CO₂', d: 'M 356 254 Q 488 288 510 178', lx: 458, ly: 279, mx: 458, my: 248, eq: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑ 或 CaCO₃ =高温= CaO + CO₂↑' }
]
const routeIdx = computed(() => Math.min(routes.length - 1, Math.max(0, step.value % routes.length)))
const activeRoute = computed(() => routes[routeIdx.value])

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
  <div class="player coach lesson-coach jc9-coach carbon-triangle-coach">
    <div class="head">
      <span class="title">{{ title || '碳的氧化物' }} · 中考常考题型精讲</span>
      <span class="sub">碳三角转化 → 实验现象 → 除杂与计算</span>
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

      <!-- 专属动态 SVG：碳三角六条转化路线 -->
      <div class="lc-diagram-body triangle-body" :class="{ playing }">
        <svg viewBox="0 0 640 310" role="img" aria-label="碳三角六条转化路线动态图">
          <defs>
            <marker id="ct-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--jc9-blue, #3b82f6)" />
            </marker>
            <marker id="ct-arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--jc9-amber, #f59e0b)" />
            </marker>
          </defs>
          <rect x="0" y="0" width="640" height="310" class="lc-bg cf9-bg" />

          <g v-for="(r, i) in routes" :key="r.key" class="ct-route" @click="setStep(i)">
            <path
              :id="r.key"
              :d="r.d"
              fill="none"
              class="ct-link"
              :class="{ 'ct-link-on': i === routeIdx, 'ct-link-done': i < routeIdx }"
              :marker-end="i === routeIdx ? 'url(#ct-arrow-on)' : 'url(#ct-arrow)'"
            />
            <text
              :x="r.lx"
              :y="r.ly"
              text-anchor="middle"
              class="ct-link-text"
              :class="{ 'ct-link-text-on': i === routeIdx }"
              font-size="10.5"
            >
              {{ r.name }}
            </text>
            <circle
              v-if="i === routeIdx"
              :cx="r.mx"
              :cy="r.my"
              r="4.5"
              class="ct-particle"
              :class="{ 'ct-particle-play': playing }"
            >
              <animateMotion v-if="playing" dur="1.8s" repeatCount="indefinite">
                <mpath :href="'#' + r.key" />
              </animateMotion>
            </circle>
          </g>

          <g
            v-for="node in [
              { x: 100, y: 150, label: 'C', sub: '碳单质' },
              { x: 320, y: 60, label: 'CO', sub: '一氧化碳' },
              { x: 540, y: 150, label: 'CO₂', sub: '二氧化碳' },
              { x: 320, y: 250, label: 'CaCO₃', sub: '碳酸钙' }
            ]"
            :key="node.label"
            class="ct-node"
            :class="{ 'ct-node-on': activeRoute.name.includes(node.label) }"
          >
            <rect :x="node.x - 40" :y="node.y - 22" width="80" height="44" rx="12" class="ct-node-box" />
            <text :x="node.x" :y="node.y - 2" text-anchor="middle" class="ct-node-label" font-size="15" font-weight="700">
              {{ node.label }}
            </text>
            <text :x="node.x" :y="node.y + 14" text-anchor="middle" class="ct-node-sub" font-size="9.5">
              {{ node.sub }}
            </text>
          </g>

          <rect x="16" y="278" width="608" height="26" rx="8" class="ct-eq-box" />
          <text x="320" y="295" text-anchor="middle" class="ct-eq-text" font-size="11">
            {{ activeRoute.eq }}
          </text>
        </svg>
      </div>

      <div v-if="active.cases?.length" class="picks ct-cases">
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
      <div v-if="activeCase" class="row ct-case-detail">
        <b>案例</b>
        <span>{{ activeCase.detail }} <template v-if="activeCase.note">{{ activeCase.note }}</template></span>
      </div>

      <!-- 专属案例切换：实验现象 / 除杂方案 / 表格滑块计算 -->
      <div class="picks ct-lab-picks">
        <button type="button" :class="{ on: labMode === 'phenomenon' }" @click="labMode = 'phenomenon'">
          CO₂／CO 实验现象
        </button>
        <button type="button" :class="{ on: labMode === 'removal' }" @click="labMode = 'removal'">
          除杂方案
        </button>
        <button type="button" :class="{ on: labMode === 'calc' }" @click="labMode = 'calc'">
          表格数据滑块计算
        </button>
      </div>

      <div v-if="labMode === 'phenomenon'" class="row ct-lab-detail">
        <b>{{ activePhenomenon.label }}</b>
        <span>现象：{{ activePhenomenon.obs }}；方程式：{{ activePhenomenon.eq }}</span>
      </div>

      <div v-else-if="labMode === 'removal'" class="ct-removal">
        <div class="picks">
          <button
            v-for="c in removalCases"
            :key="c.key"
            type="button"
            :class="{ on: removalPick === c.key }"
            @click="removalPick = c.key"
          >
            {{ c.label }}
          </button>
        </div>
        <div class="row">
          <b>方案</b>
          <span>{{ currentRemoval.method }}；{{ currentRemoval.note }}</span>
        </div>
        <div class="formula">{{ currentRemoval.eq }}</div>
      </div>

      <div v-else class="ct-calc">
        <div class="sliders ct-sliders">
          <label>
            <span>样品质量 = {{ sampleMass }} g</span>
            <input v-model.number="sampleMass" type="range" min="10" max="100" step="5" />
          </label>
          <label>
            <span>CaCO₃ 纯度 = {{ purity }}%</span>
            <input v-model.number="purity" type="range" min="50" max="100" step="5" />
          </label>
        </div>
        <div class="row readout">
          <b>联动读数</b>
          <span>
            纯 CaCO₃ = {{ sampleMass }}×{{ purity }}% = {{ pureCaCO3.toFixed(1) }} g；
            生成 CO₂ = {{ pureCaCO3.toFixed(1) }}×44/100 = {{ co2Mass.toFixed(2) }} g
          </span>
        </div>
        <div class="formula">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑（100 : 44）</div>
      </div>

      <div v-if="active.formula" class="formula">{{ active.formula }}</div>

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

      <div class="picks ct-controls">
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
          {{ activeRoute.name }}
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
.triangle-body svg {
  width: 100%;
  height: auto;
  display: block;
}
.cf9-bg {
  fill: var(--jc9-bg, #0b1220);
}
.ct-route {
  cursor: pointer;
}
.ct-link {
  stroke: var(--jc9-border, #334155);
  stroke-width: 2;
  stroke-dasharray: 5 4;
  transition: stroke 0.2s;
}
.ct-link-on {
  stroke: var(--jc9-amber, #f59e0b);
  stroke-width: 3;
  animation: ct-flow 1.2s linear infinite;
}
.ct-link-done {
  stroke: var(--jc9-green, #22c55e);
}
.ct-link-text {
  fill: var(--jc9-muted, #94a3b8);
}
.ct-link-text-on {
  fill: var(--jc9-amber, #fbbf24);
  font-weight: 700;
}
.ct-particle {
  fill: var(--jc9-amber, #f59e0b);
}
.ct-particle-play {
  filter: drop-shadow(0 0 4px var(--jc9-amber, #f59e0b));
}
.ct-node-box {
  fill: var(--jc9-panel, #0f172a);
  stroke: var(--jc9-blue, #3b82f6);
  stroke-width: 1.8;
  transition: stroke 0.2s, fill 0.2s;
}
.ct-node-on .ct-node-box {
  stroke: var(--jc9-amber, #f59e0b);
  stroke-width: 2.6;
}
.ct-node-label {
  fill: var(--jc9-text, #e2e8f0);
}
.ct-node-sub {
  fill: var(--jc9-muted, #94a3b8);
}
.ct-eq-box {
  fill: var(--jc9-panel, #0f172a);
  stroke: var(--jc9-border, #334155);
}
.ct-eq-text {
  fill: var(--jc9-amber, #fbbf24);
}
@keyframes ct-flow {
  to {
    stroke-dashoffset: -18;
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
.ct-sliders {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.ct-sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--jc9-text, #cbd5e1);
  min-width: 190px;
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
.cc-controls,
.ct-controls {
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
