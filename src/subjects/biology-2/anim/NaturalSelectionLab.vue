<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type NoteTab = 'compare' | 'relative'

const { speed: playbackSpeed } = usePlaybackSpeed()

const INITIAL_P = 0.05
const MAX_GEN = 20
const GEN_MS = 700
const BUG_COUNT = 18

function resistantRatio(p: number) {
  return 1 - (1 - p) * (1 - p)
}

const pAllele = ref(INITIAL_P)
const generation = ref(0)
const pesticide = ref(true)
const playing = ref(false)
const noteTab = ref<NoteTab>('compare')
const history = ref<number[]>([resistantRatio(INITIAL_P)])

const qAllele = computed(() => 1 - pAllele.value)
const fRR = computed(() => pAllele.value * pAllele.value)
const fRr = computed(() => 2 * pAllele.value * qAllele.value)
const frr = computed(() => qAllele.value * qAllele.value)
const resistant = computed(() => 1 - frr.value)
const resistantCount = computed(() => Math.round(resistant.value * BUG_COUNT))
const reachedEnd = computed(() => generation.value >= MAX_GEN)

function isResistantBug(i: number) {
  return ((i * 5) % BUG_COUNT) < resistantCount.value
}

function pct(v: number) {
  return `${(v * 100).toFixed(1)}%`
}

function computeNext(p: number, usePest: boolean) {
  const q = 1 - p
  const gRR = p * p
  const gRr = 2 * p * q
  const grr = q * q
  // 抗药性由等位基因 R/r 控制：RR、Rr 抗药，rr 不抗药
  // 喷洒农药时 rr 存活率仅 30%；停用农药时抗药个体存在生存代价
  const wRR = usePest ? 1 : 0.9
  const wRr = usePest ? 0.9 : 0.95
  const wrr = usePest ? 0.3 : 1
  const total = gRR * wRR + gRr * wRr + grr * wrr
  if (total <= 0) return p
  const next = (gRR * wRR + 0.5 * gRr * wRr) / total
  return Math.min(1, Math.max(0, next))
}

function advance(): boolean {
  if (generation.value >= MAX_GEN) return false
  pAllele.value = computeNext(pAllele.value, pesticide.value)
  generation.value += 1
  history.value = [...history.value, resistant.value]
  return generation.value < MAX_GEN
}

let raf = 0
let last = 0
let acc = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
  acc = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= GEN_MS) {
    acc -= GEN_MS
    if (!advance()) {
      playing.value = false
      stopRaf()
      return
    }
  }
  raf = requestAnimationFrame(tick)
}

function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  if (reachedEnd.value) reset()
  playing.value = true
  last = 0
  acc = 0
  raf = requestAnimationFrame(tick)
}

function advanceByClick() {
  advance()
}

function reset() {
  playing.value = false
  stopRaf()
  pAllele.value = INITIAL_P
  generation.value = 0
  pesticide.value = true
  history.value = [resistantRatio(INITIAL_P)]
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})

const bugPositions = Array.from({ length: BUG_COUNT }, (_, i) => ({
  x: 50 + (i % 6) * 52,
  y: 70 + Math.floor(i / 6) * 46
}))

// 折线图坐标
const CHART = { x0: 48, x1: 514, y0: 244, y1: 304 }
function chartX(index: number) {
  return CHART.x0 + (index / MAX_GEN) * (CHART.x1 - CHART.x0)
}
function chartY(ratio: number) {
  return CHART.y1 - ratio * (CHART.y1 - CHART.y0)
}
const historyPoints = computed(() =>
  history.value.map((v, i) => `${chartX(i).toFixed(1)},${chartY(v).toFixed(1)}`).join(' ')
)
const lastPoint = computed(() => {
  const i = history.value.length - 1
  return { x: chartX(i), y: chartY(history.value[i]) }
})
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">自然选择与适应的形成</span>
      <span class="sub">模拟农药选择下害虫抗药性比例随世代的变化，理解变异不定向、自然选择定向</span>
    </div>

    <div class="picks">
      <span class="pick-label">环境：</span>
      <button :class="{ on: pesticide }" @click="pesticide = true">喷洒农药</button>
      <button :class="{ on: !pesticide }" @click="pesticide = false">停用农药</button>
      <span class="hint">当前：{{ pesticide ? '喷洒农药（rr 存活率 30%）' : '停用农药（抗药个体有生存代价）' }}</span>
    </div>

    <svg viewBox="0 0 540 340" role="img" aria-label="农药选择下害虫抗药性比例随世代变化模拟图">
      <rect class="b2-bg" x="0" y="0" width="540" height="340" rx="12" />

      <!-- 草丛与害虫简图 -->
      <rect class="b2-panel grass" x="14" y="30" width="330" height="166" rx="10" />
      <g class="grass-lines">
        <path d="M28 190 L32 172 M44 190 L40 174 M66 190 L70 170 M120 190 L116 174 M200 190 L204 172 M286 190 L282 174 M326 190 L330 172" />
      </g>
      <text class="b2-text tiny" x="26" y="46">草丛中的害虫种群（第 {{ generation }} 代）</text>
      <g v-for="(b, i) in bugPositions" :key="i" :transform="`translate(${b.x} ${b.y})`">
        <ellipse
          class="bug-body"
          :class="isResistantBug(i) ? 'bug-res' : 'bug-sus'"
          cx="0"
          cy="2"
          rx="10"
          ry="7"
        />
        <circle class="bug-head" :class="isResistantBug(i) ? 'bug-res' : 'bug-sus'" cx="0" cy="-7" r="4" />
        <path class="bug-leg" d="M-8 -2 L-14 -6 M-8 3 L-14 6 M8 -2 L14 -6 M8 3 L14 6 M0 -4 L0 -10" />
      </g>

      <!-- 右侧数据面板 -->
      <rect class="b2-panel stat" x="356" y="30" width="174" height="166" rx="10" />
      <text class="b2-accent small" x="366" y="50">第 {{ generation }} 代种群</text>
      <text class="b2-text tiny" x="366" y="68">R 基因频率：{{ pct(pAllele) }}</text>
      <text class="b2-text tiny" x="366" y="84">抗药个体比例：{{ pct(resistant) }}</text>

      <text class="b2-text tiny" x="366" y="106">RR（抗药）p² = {{ pct(fRR) }}</text>
      <rect class="b2-panel track" x="366" y="110" width="150" height="9" rx="4" />
      <rect class="bar bar-rr" x="366" y="110" :width="fRR * 150" height="9" rx="4" />

      <text class="b2-text tiny" x="366" y="134">Rr（抗药）2pq = {{ pct(fRr) }}</text>
      <rect class="b2-panel track" x="366" y="138" width="150" height="9" rx="4" />
      <rect class="bar bar-rr2" x="366" y="138" :width="fRr * 150" height="9" rx="4" />

      <text class="b2-text tiny" x="366" y="162">rr（不抗药）q² = {{ pct(frr) }}</text>
      <rect class="b2-panel track" x="366" y="166" width="150" height="9" rx="4" />
      <rect class="bar bar-sus" x="366" y="166" :width="frr * 150" height="9" rx="4" />

      <!-- 图例与折线图 -->
      <circle cx="26" cy="218" r="5" class="bug-res" />
      <text class="b2-text tiny" x="36" y="222">抗药个体</text>
      <circle cx="112" cy="218" r="5" class="bug-sus" />
      <text class="b2-text tiny" x="122" y="222">不抗药个体</text>
      <text class="b2-text tiny" x="300" y="222">抗药个体比例随世代变化（%）</text>

      <line x1="48" y1="304" x2="514" y2="304" stroke="#475569" stroke-width="1" />
      <line x1="48" y1="274" x2="514" y2="274" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" />
      <line x1="48" y1="244" x2="514" y2="244" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" />
      <line x1="48" y1="244" x2="48" y2="304" stroke="#475569" stroke-width="1" />
      <text class="b2-text tiny" x="40" y="308" text-anchor="end">0</text>
      <text class="b2-text tiny" x="40" y="248" text-anchor="end">100</text>
      <text class="b2-text tiny" x="530" y="308">%</text>
      <text class="b2-text tiny" x="281" y="332" text-anchor="middle">世代</text>

      <polyline :points="historyPoints" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linejoin="round" />
      <circle :cx="lastPoint.x" :cy="lastPoint.y" r="4" fill="#fb923c" stroke="#fff7ed" stroke-width="1.5" />
    </svg>

    <div class="controls">
      <button class="btn primary" @click="advanceByClick">推进一代</button>
      <button class="btn" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="tips">
      <p>
        初始 R 基因频率 {{ pct(INITIAL_P) }}（rr 占多数）。喷洒农药后，不抗药个体大量死亡，抗药的 RR、Rr
        个体更多存活并繁殖，R 基因频率逐代升高。{{ reachedEnd ? '已到第 20 代，可点击“重置”重新开始。' : '' }}
      </p>
      <p><b>易错：</b>抗药性变异在农药使用之前就已存在；农药不是“诱导”害虫产生抗药性，而是对已有变异进行定向选择。</p>
    </div>

    <div class="notes-box">
      <div class="picks">
        <span class="pick-label">对比说明：</span>
        <button :class="{ on: noteTab === 'compare' }" @click="noteTab = 'compare'">拉马克 vs 达尔文</button>
        <button :class="{ on: noteTab === 'relative' }" @click="noteTab = 'relative'">适应的相对性</button>
      </div>

      <div v-if="noteTab === 'compare'" class="compare">
        <div class="info">
          <b>拉马克的观点</b>
          <p>用进废退、获得性遗传：器官使用频繁则发达，不用则退化；认为生物由低等到高等、因自身意愿与需求而进化。</p>
          <p class="warn">局限性：缺乏证据支持，获得性遗传不被现代遗传学支持。</p>
        </div>
        <div class="info">
          <b>达尔文的观点</b>
          <p>过度繁殖（基础）、生存斗争（动力）、遗传和变异（原材料）、适者生存（结果）。</p>
          <p>变异是不定向的，自然选择是定向的；自然选择保留有利变异、淘汰不利变异，适应的形成是自然选择的结果。</p>
        </div>
      </div>

      <div v-else class="info">
        <p><b>适应具有相对性：</b>适应是生物对环境的适应，是相对的、有条件的。枯叶蝶静止时像枯叶可躲避天敌，飞行时却容易被发现；环境剧烈变化时，原有适应性状可能不再适应。</p>
        <p><b>模拟体验：</b>点击“停用农药”后再推进几代，不抗药个体存活率升高，R 基因频率会下降，说明农药环境一旦改变，原来的抗药适应优势不再。这也说明自然选择决定进化方向，而适应是自然选择的结果。</p>
      </div>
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
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
.pick-label, .hint { font-size: 12px; color: #94a3b8; }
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
.small { font-size: 11px; }
.b2-panel.grass { fill: rgba(34, 197, 94, 0.08); stroke: #166534; }
.grass-lines path { fill: none; stroke: #15803d; stroke-width: 2; stroke-linecap: round; }
.b2-panel.stat { fill: #0f172a; stroke: #334155; }
.b2-panel.track { fill: #1e293b; stroke: none; }
.bug-body, .bug-head { stroke-width: 1.2; }
.bug-res { fill: #fb923c; stroke: #9a3412; }
.bug-sus { fill: #4ade80; stroke: #166534; }
.bug-leg { fill: none; stroke: #94a3b8; stroke-width: 1.2; stroke-linecap: round; }
.bar-rr { fill: #f87171; }
.bar-rr2 { fill: #fb923c; }
.bar-sus { fill: #4ade80; }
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
.btn.primary { background: #3b82f6; border-color: #3b82f6; color: #fff; font-weight: 700; }
.btn.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.tips { margin-top: 9px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 9px 12px; }
.tips p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.tips b { color: #fbbf24; }
.notes-box { margin-top: 9px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.compare { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; }
.info { background: #0f172a; border: 1px solid #334155; border-radius: 10px; padding: 9px 11px; }
.info > b { color: #fbbf24; font-size: 13px; }
.info p { margin: 5px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.info p b { color: #93c5fd; }
.info .warn { color: #fde68a; }
@media (max-width: 640px) {
  .compare { grid-template-columns: 1fr; }
}
</style>
