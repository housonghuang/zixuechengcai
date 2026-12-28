<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'hardy' | 'selection' | 'speciation'
type SelMode = 'recessive' | 'dominant' | 'mutation'

const tabs: { key: Tab; label: string }[] = [
  { key: 'hardy', label: '遗传平衡（p²、2pq、q²）' },
  { key: 'selection', label: '自然选择/突变作用' },
  { key: 'speciation', label: '隔离与物种形成' }
]
const tab = ref<Tab>('hardy')

const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)

/* ---------- 基因频率计算器 ---------- */
const DEFAULT_COUNTS = { AA: 20, Aa: 40, aa: 40 }
const AA = ref(DEFAULT_COUNTS.AA)
const Aa = ref(DEFAULT_COUNTS.Aa)
const aa = ref(DEFAULT_COUNTS.aa)

const total = computed(() => AA.value + Aa.value + aa.value)
const fAA = computed(() => (total.value > 0 ? AA.value / total.value : 0))
const fAa = computed(() => (total.value > 0 ? Aa.value / total.value : 0))
const faa = computed(() => (total.value > 0 ? aa.value / total.value : 0))
const p = computed(() => (total.value > 0 ? (2 * AA.value + Aa.value) / (2 * total.value) : 0))
const q = computed(() => 1 - p.value)
const eqAA = computed(() => p.value * p.value)
const eqAa = computed(() => 2 * p.value * q.value)
const eqaa = computed(() => q.value * q.value)

function pct(v: number) {
  return `${(v * 100).toFixed(1)}%`
}

const presets = [
  { AA: 20, Aa: 40, aa: 40 },
  { AA: 50, Aa: 30, aa: 20 },
  { AA: 10, Aa: 30, aa: 60 }
]
let presetCycle = 0
const hwRounds = ref(0)

function applyCounts(i: number) {
  const pr = presets[i]
  AA.value = pr.AA
  Aa.value = pr.Aa
  aa.value = pr.aa
  selP.value = 0
  selGen.value = 0
  hwRounds.value = 0
  presetCycle = i
}

function applyPreset(i: number) {
  stopPlayback()
  applyCounts(i)
}

function onInputChange() {
  selP.value = 0
  selGen.value = 0
  hwRounds.value = 0
  stopPlayback()
}

function randomMating() {
  if (total.value <= 0) return
  const pv = p.value
  const qv = 1 - pv
  const nAA = Math.round(pv * pv * 100)
  const nAa = Math.min(Math.round(2 * pv * qv * 100), 100 - nAA)
  AA.value = nAA
  Aa.value = nAa
  aa.value = Math.max(0, 100 - nAA - nAa)
  hwRounds.value += 1
}

/* ---------- 自然选择 / 突变模拟 ---------- */
const selP = ref(0)
const selGen = ref(0)
const selMode = ref<SelMode>('recessive')
const SEL_MAX_GEN = 30

const curP = computed(() => (selGen.value === 0 ? p.value : selP.value))
const curQ = computed(() => 1 - curP.value)
const curAA = computed(() => curP.value * curP.value)
const curAa = computed(() => 2 * curP.value * curQ.value)
const curaa = computed(() => curQ.value * curQ.value)
const nAA = computed(() => Math.round(curAA.value * 100))
const nAa = computed(() => Math.min(Math.round(curAa.value * 100), 100 - nAA.value))

const selModeTitle = computed(() => {
  if (selMode.value === 'recessive') return '自然选择：淘汰隐性个体 aa'
  if (selMode.value === 'dominant') return '自然选择：淘汰显性个体（AA、Aa）'
  return '突变：A 突变为 a（突变率 5%）'
})
const selModeTip = computed(() => {
  if (selMode.value === 'recessive') return 'aa 个体适应度 0.2，A 基因频率逐代升高'
  if (selMode.value === 'dominant') return 'AA、Aa 适应度 0.2，A 基因频率逐代降低'
  return '突变低频且不定向，只提供原材料，不能决定方向'
})

function selectionNext(p0: number, mode: SelMode) {
  const q0 = 1 - p0
  if (mode === 'recessive') {
    const mean = 1 - 0.8 * q0 * q0
    if (mean <= 0) return p0
    return Math.min(1, Math.max(0, p0 / mean))
  }
  if (mode === 'dominant') {
    const mean = 0.2 * (1 - q0 * q0) + q0 * q0
    if (mean <= 0) return p0
    return Math.min(1, Math.max(0, (0.2 * p0) / mean))
  }
  return Math.min(1, Math.max(0, p0 * 0.95))
}

function advanceSelection(): boolean {
  if (selGen.value >= SEL_MAX_GEN) return false
  const start = selGen.value === 0 ? p.value : selP.value
  selP.value = selectionNext(start, selMode.value)
  selGen.value += 1
  return selGen.value < SEL_MAX_GEN
}

function setSelMode(m: SelMode) {
  selMode.value = m
  selP.value = 0
  selGen.value = 0
  if (playing.value) stopPlayback()
}

function dotClass(i: number) {
  if (i < nAA.value) return 'dot dot-AA'
  if (i < nAA.value + nAa.value) return 'dot dot-Aa'
  return 'dot dot-aa'
}

/* ---------- 隔离与物种形成 ---------- */
const stageInfos = [
  { short: '同一大陆种群', desc: '两个区域间个体可以自由迁移，基因自由交流' },
  { short: '地理隔离', desc: '地理障碍使两个种群不能进行基因交流' },
  { short: '基因频率不同改变', desc: '不同环境自然选择不同，两个种群基因库差异增大' },
  { short: '生殖隔离', desc: '不能交配或后代不可育，生殖隔离是新物种形成的标志' }
]
const speStage = ref(0)

function setStage(i: number) {
  speStage.value = i
  if (playing.value) stopPlayback()
}
function nextStage() {
  if (speStage.value < stageInfos.length - 1) speStage.value += 1
}
function advanceSpeciation(): boolean {
  if (speStage.value >= stageInfos.length - 1) return false
  speStage.value += 1
  return speStage.value < stageInfos.length - 1
}

/* ---------- 自动播放（rAF + 统一倍速） ---------- */
const STEP_MS = 900
let raf = 0
let last = 0
let acc = 0

function stopPlayback() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
  acc = 0
}

function stepOnce(): boolean {
  if (tab.value === 'hardy') {
    presetCycle = (presetCycle + 1) % presets.length
    applyCounts(presetCycle)
    return true
  }
  if (tab.value === 'selection') return advanceSelection()
  return advanceSpeciation()
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= STEP_MS) {
    acc -= STEP_MS
    if (!stepOnce()) {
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
  if (tab.value === 'selection' && selGen.value >= SEL_MAX_GEN) {
    selP.value = 0
    selGen.value = 0
  }
  if (tab.value === 'speciation' && speStage.value >= stageInfos.length - 1) speStage.value = 0
  playing.value = true
  last = 0
  acc = 0
  raf = requestAnimationFrame(tick)
}

function resetAll() {
  stopPlayback()
  AA.value = DEFAULT_COUNTS.AA
  Aa.value = DEFAULT_COUNTS.Aa
  aa.value = DEFAULT_COUNTS.aa
  selP.value = 0
  selGen.value = 0
  selMode.value = 'recessive'
  hwRounds.value = 0
  speStage.value = 0
  presetCycle = 0
}

onBeforeUnmount(stopPlayback)

const dotIndices = Array.from({ length: 100 }, (_, i) => i)
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">种群基因组成的变化与物种形成</span>
      <span class="sub">输入 AA、Aa、aa 个体数，自动计算 A、a 基因频率，并观察遗传平衡、自然选择与隔离的作用</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <!-- 计算器输入 -->
    <div class="calculator">
      <div class="sliders">
        <label>
          <span>AA 个体数：<b>{{ AA }}</b></span>
          <input v-model.number="AA" type="range" min="0" max="100" step="1" aria-label="AA 个体数" @input="onInputChange" />
        </label>
        <label>
          <span>Aa 个体数：<b>{{ Aa }}</b></span>
          <input v-model.number="Aa" type="range" min="0" max="100" step="1" aria-label="Aa 个体数" @input="onInputChange" />
        </label>
        <label>
          <span>aa 个体数：<b>{{ aa }}</b></span>
          <input v-model.number="aa" type="range" min="0" max="100" step="1" aria-label="aa 个体数" @input="onInputChange" />
        </label>
      </div>
      <div class="calc-result">
        <span>总个体数 <b>{{ total }}</b></span>
        <span>A 基因频率 p = <b>{{ pct(p) }}</b></span>
        <span>a 基因频率 q = <b>{{ pct(q) }}</b></span>
        <span v-if="total === 0" class="warn">个体总数为 0，请增加个体数</span>
      </div>
    </div>

    <!-- 遗传平衡 -->
    <template v-if="tab === 'hardy'">
      <div class="picks">
        <span class="pick-label">预设：</span>
        <button
          v-for="(pr, i) in presets"
          :key="i"
          :class="{ on: AA === pr.AA && Aa === pr.Aa && aa === pr.aa }"
          @click="applyPreset(i)"
        >
          预设：AA {{ pr.AA }} · Aa {{ pr.Aa }} · aa {{ pr.aa }}
        </button>
        <button class="chip" @click="randomMating">随机交配一代</button>
      </div>

      <svg viewBox="0 0 540 260" role="img" aria-label="遗传平衡：等位基因频率与基因型频率对比图">
        <rect class="b2-bg" x="0" y="0" width="540" height="260" rx="12" />
        <text class="b2-text small amber" x="16" y="24">遗传平衡：p + q = 1，AA = p²，Aa = 2pq，aa = q²</text>
        <text class="b2-text tiny" x="524" y="24" text-anchor="end">已随机交配 {{ hwRounds }} 代</text>

        <rect class="b2-panel track" x="24" y="42" width="492" height="24" rx="8" />
        <rect class="bar bar-A" x="24" y="42" :width="p * 492" height="24" rx="8" />
        <rect class="bar bar-a" :x="24 + p * 492" y="42" :width="q * 492" height="24" rx="8" />
        <circle class="legend-dot bar-A" cx="30" cy="84" r="5" />
        <text class="b2-text tiny" x="40" y="88">A（p）= {{ pct(p) }}</text>
        <circle class="legend-dot bar-a" cx="196" cy="84" r="5" />
        <text class="b2-text tiny" x="206" y="88">a（q）= {{ pct(q) }}</text>

        <text class="b2-text tiny" x="24" y="116">当前种群基因型频率</text>
        <text class="b2-text tiny" x="280" y="116">随机交配后理论值（遗传平衡）</text>

        <text class="b2-text tiny" x="24" y="140">AA {{ pct(fAA) }}</text>
        <rect class="b2-panel track" x="104" y="146" width="130" height="12" rx="5" />
        <rect class="bar bar-AA" x="104" y="146" :width="fAA * 130" height="12" rx="5" />
        <text class="b2-text tiny" x="280" y="140">AA p² = {{ pct(eqAA) }}</text>
        <rect class="b2-panel track" x="388" y="146" width="128" height="12" rx="5" />
        <rect class="bar bar-AA" x="388" y="146" :width="eqAA * 128" height="12" rx="5" />

        <text class="b2-text tiny" x="24" y="168">Aa {{ pct(fAa) }}</text>
        <rect class="b2-panel track" x="104" y="174" width="130" height="12" rx="5" />
        <rect class="bar bar-Aa" x="104" y="174" :width="fAa * 130" height="12" rx="5" />
        <text class="b2-text tiny" x="280" y="168">Aa 2pq = {{ pct(eqAa) }}</text>
        <rect class="b2-panel track" x="388" y="174" width="128" height="12" rx="5" />
        <rect class="bar bar-Aa" x="388" y="174" :width="eqAa * 128" height="12" rx="5" />

        <text class="b2-text tiny" x="24" y="196">aa {{ pct(faa) }}</text>
        <rect class="b2-panel track" x="104" y="202" width="130" height="12" rx="5" />
        <rect class="bar bar-aa" x="104" y="202" :width="faa * 130" height="12" rx="5" />
        <text class="b2-text tiny" x="280" y="196">aa q² = {{ pct(eqaa) }}</text>
        <rect class="b2-panel track" x="388" y="202" width="128" height="12" rx="5" />
        <rect class="bar bar-aa" x="388" y="202" :width="eqaa * 128" height="12" rx="5" />

        <text class="b2-text tiny" x="270" y="232" text-anchor="middle">
          遗传平衡条件：种群足够大、随机交配、没有突变、没有迁入迁出、没有自然选择
        </text>
        <text class="b2-text tiny" x="270" y="250" text-anchor="middle">
          满足条件时基因频率和基因型频率世代保持不变；自然选择会使基因频率发生定向改变
        </text>
      </svg>

      <div class="info">
        <p><b>基因频率计算：</b>A 的基因频率 = (2 × AA 个体数 + Aa 个体数) ÷ (2 × 总个体数) = AA 频率 + 1/2 × Aa 频率。</p>
        <p><b>示例：</b>AA 20%、Aa 40%、aa 40% 时，A = 20% + 1/2 × 40% = 40%，a = 60%；随机交配后 aa = q² = 36%。点击“随机交配一代”可把当前种群近似调整为平衡时的基因型频率。</p>
      </div>
    </template>

    <!-- 自然选择 / 突变作用 -->
    <template v-else-if="tab === 'selection'">
      <div class="picks">
        <span class="pick-label">模拟方式：</span>
        <button :class="{ on: selMode === 'recessive' }" @click="setSelMode('recessive')">淘汰隐性 aa</button>
        <button :class="{ on: selMode === 'dominant' }" @click="setSelMode('dominant')">淘汰显性 A_</button>
        <button :class="{ on: selMode === 'mutation' }" @click="setSelMode('mutation')">突变 A→a（5%）</button>
        <button class="chip" @click="advanceSelection">推进一代</button>
      </div>

      <svg viewBox="0 0 540 250" role="img" aria-label="自然选择或突变作用下种群基因频率与基因型频率变化图">
        <rect class="b2-bg" x="0" y="0" width="540" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">{{ selModeTitle }}</text>

        <rect class="b2-panel" x="14" y="32" width="174" height="200" rx="10" />
        <circle v-for="i in dotIndices" :key="i" :class="dotClass(i)" :cx="30 + (i % 10) * 15" :cy="48 + Math.floor(i / 10) * 15" r="5.5" />
        <text class="b2-text tiny" x="101" y="218" text-anchor="middle">100 个个体（示意）</text>

        <rect class="b2-panel" x="200" y="32" width="326" height="200" rx="10" />
        <text class="b2-accent small" x="212" y="54">第 {{ selGen }} 代种群</text>
        <text class="b2-text tiny" x="212" y="80">A 基因频率 p = {{ pct(curP) }}</text>
        <rect class="b2-panel track" x="212" y="86" width="300" height="10" rx="4" />
        <rect class="bar bar-A" x="212" y="86" :width="curP * 300" height="10" rx="4" />
        <text class="b2-text tiny" x="212" y="116">a 基因频率 q = {{ pct(curQ) }}</text>
        <rect class="b2-panel track" x="212" y="122" width="300" height="10" rx="4" />
        <rect class="bar bar-a" x="212" y="122" :width="curQ * 300" height="10" rx="4" />

        <text class="b2-text tiny" x="212" y="152">
          AA {{ pct(curAA) }} · Aa {{ pct(curAa) }} · aa {{ pct(curaa) }}
        </text>
        <rect class="bar bar-AA" x="212" y="160" :width="curAA * 300" height="14" rx="4" />
        <rect class="bar bar-Aa" :x="212 + curAA * 300" y="160" :width="curAa * 300" height="14" />
        <rect class="bar bar-aa" :x="212 + (curAA + curAa) * 300" y="160" :width="curaa * 300" height="14" rx="4" />

        <text class="b2-text tiny" x="212" y="196">蓝色：AA　紫色：Aa　绿色：aa</text>
        <text class="b2-text tiny" x="212" y="216">{{ selModeTip }}</text>
      </svg>

      <div class="info">
        <p><b>自然选择：</b>通过作用于生物体的表现型，使具有有利变异的个体生存和繁殖的机会增多，从而使种群的基因频率发生<em>定向改变</em>，决定生物进化的方向。</p>
        <p><b>突变和基因重组：</b>突变（基因突变和染色体变异）产生新的等位基因，基因重组产生丰富的基因型组合；二者是随机的、不定向的，只能为进化提供原材料，不能决定生物进化的方向。</p>
      </div>
    </template>

    <!-- 隔离与物种形成 -->
    <template v-else>
      <div class="picks">
        <span class="pick-label">进程：</span>
        <button
          v-for="(s, i) in stageInfos"
          :key="i"
          :class="{ on: speStage === i }"
          @click="setStage(i)"
        >
          {{ i + 1 }}. {{ s.short }}
        </button>
        <button class="chip" @click="nextStage">下一阶段</button>
      </div>

      <svg viewBox="0 0 540 270" role="img" aria-label="隔离与物种形成过程示意图：两个种群由地理隔离到生殖隔离">
        <rect class="b2-bg" x="0" y="0" width="540" height="270" rx="12" />
        <text class="b2-text small amber" x="16" y="24">隔离与物种形成：地理隔离 → 基因频率不同改变 → 生殖隔离</text>

        <rect class="b2-panel sea" x="14" y="34" width="512" height="164" rx="10" />
        <ellipse class="island-left" cx="140" cy="142" rx="100" ry="40" />
        <ellipse class="island-right" cx="400" cy="142" rx="100" ry="40" />

        <circle
          v-for="i in 8"
          :key="'l' + i"
          class="pop"
          :class="'pop-l' + ((i - 1) % 2)"
          :cx="92 + ((i - 1) % 4) * 26"
          :cy="128 + Math.floor((i - 1) / 4) * 26"
          r="6"
        />
        <circle
          v-for="i in 8"
          :key="'r' + i"
          class="pop"
          :class="speStage >= 2 ? 'pop-div' : 'pop-same'"
          :cx="352 + ((i - 1) % 4) * 26"
          :cy="128 + Math.floor((i - 1) / 4) * 26"
          r="6"
        />

        <template v-if="speStage === 0">
          <line x1="244" y1="142" x2="296" y2="142" stroke="#34d399" stroke-width="2" />
          <path d="M252 136 L244 142 L252 148 M288 136 L296 142 L288 148" fill="none" stroke="#34d399" stroke-width="2" />
          <text class="b2-text tiny" x="270" y="100" text-anchor="middle">基因自由交流</text>
        </template>
        <template v-else>
          <line x1="270" y1="102" x2="270" y2="182" stroke="#f87171" stroke-width="2" stroke-dasharray="5 4" />
          <circle cx="270" cy="142" r="13" class="barrier" />
          <text class="red-text small" x="270" y="147" text-anchor="middle">×</text>
          <text class="red-text tiny" x="270" y="96" text-anchor="middle">
            {{ speStage >= 3 ? '生殖隔离' : '地理隔离' }}
          </text>
        </template>

        <text class="b2-text small" x="140" y="214" text-anchor="middle">
          {{ speStage >= 3 ? '新物种甲' : '甲种群' }}
        </text>
        <text class="b2-text small" x="400" y="214" text-anchor="middle">
          {{ speStage >= 3 ? '新物种乙' : '乙种群' }}
        </text>
        <text class="b2-accent tiny" x="270" y="236" text-anchor="middle">
          阶段 {{ speStage + 1 }}：{{ stageInfos[speStage].short }}
        </text>
        <text class="b2-text tiny" x="270" y="256" text-anchor="middle">{{ stageInfos[speStage].desc }}</text>
      </svg>

      <div class="info">
        <p><b>物种：</b>能够在自然状态下相互交配并且产生可育后代的一群生物。<b>隔离：</b>不同种群间的个体在自然条件下基因不能自由交流的现象。</p>
        <p><b>关键结论：</b>地理隔离不一定导致新物种形成；生殖隔离是物种形成的标志。物种形成的一般模式：地理隔离 → 不同种群基因频率发生不同改变 → 出现生殖隔离 → 形成新物种；也有不经过地理隔离直接形成新物种的情况（如多倍体形成）。</p>
        <p class="note">判断是否属于同一物种的关键是是否存在生殖隔离（如马和驴的后代骡不育）；基因频率改变不一定形成新物种。</p>
      </div>
    </template>

    <div class="controls">
      <button class="btn" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="resetAll">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs, .picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.tabs button, .picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 11px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
.pick-label { font-size: 12px; color: #94a3b8; }
.calculator { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; margin-bottom: 9px; }
.sliders { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.sliders label { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: #cbd5e1; }
.sliders b { color: #7dd3fc; font-family: Consolas, monospace; }
.sliders input[type='range'] { width: 100%; accent-color: #34d399; }
.calc-result { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; font-size: 12px; color: #94a3b8; }
.calc-result b { color: #fbbf24; font-family: Consolas, monospace; }
.calc-result .warn { color: #fca5a5; }
svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
  background: #0b1220;
  margin-bottom: 9px;
}
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9.5px; }
.small { font-size: 10.5px; }
.amber { fill: #fcd34d; }
.red-text { fill: #f87171; }
.b2-panel.track { fill: #1e293b; stroke: none; }
.bar-A { fill: #60a5fa; }
.bar-a { fill: #34d399; }
.bar-AA { fill: #60a5fa; }
.bar-Aa { fill: #c084fc; }
.bar-aa { fill: #34d399; }
.legend-dot.bar-A, .legend-dot.bar-a { stroke: none; }
.dot-AA { fill: #60a5fa; }
.dot-Aa { fill: #c084fc; }
.dot-aa { fill: #34d399; }
.b2-panel.sea { fill: rgba(14, 116, 144, 0.12); stroke: #0e7490; }
.island-left { fill: rgba(34, 197, 94, 0.22); stroke: #22c55e; stroke-width: 1.5; }
.island-right { fill: rgba(251, 146, 60, 0.18); stroke: #fb923c; stroke-width: 1.5; }
.pop-l0 { fill: #60a5fa; stroke: #1e3a8a; stroke-width: 1; }
.pop-l1 { fill: #93c5fd; stroke: #1e3a8a; stroke-width: 1; }
.pop-same { fill: #93c5fd; stroke: #1e3a8a; stroke-width: 1; }
.pop-div { fill: #fbbf24; stroke: #92400e; stroke-width: 1; }
.barrier { fill: rgba(248, 113, 113, 0.18); stroke: #f87171; stroke-width: 2; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 9px; }
.btn, .chip {
  border: 1px solid #334155;
  border-radius: 9px;
  padding: 7px 13px;
  font-size: 12.5px;
  cursor: pointer;
  background: #0b1220;
  color: #cbd5e1;
}
.btn { background: #3b82f6; border-color: #3b82f6; color: #fff; font-weight: 700; }
.btn.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; margin-top: 9px; }
.info p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info p b { color: #93c5fd; }
.info p em { color: #fde68a; font-style: normal; }
.info .note { color: #fde68a; }
@media (max-width: 640px) {
  .sliders { grid-template-columns: 1fr; }
}
</style>
