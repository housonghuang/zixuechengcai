<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'combo' | 'prob'
type Filter = 'all' | 'girl' | 'boy'

const views: { key: View; label: string }[] = [
  { key: 'combo', label: '受精组合' },
  { key: 'prob', label: '概率统计' }
]
const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: '全部结果' },
  { key: 'girl', label: '只看女孩 XX' },
  { key: 'boy', label: '只看男孩 XY' }
]
const trials = [
  { sperm: 'X', result: 'XX 女孩', girl: true },
  { sperm: 'Y', result: 'XY 男孩', girl: false },
  { sperm: 'X', result: 'XX 女孩', girl: true },
  { sperm: 'Y', result: 'XY 男孩', girl: false }
]

const view = ref<View>('combo')
const filter = ref<Filter>('all')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6400
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
function wrap(text: string, max = 14): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}

const trialIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const trialFrac = computed(() => progress.value * 4 - trialIdx.value)
const current = computed(() => trials[trialIdx.value])
const spermStartX = computed(() => (current.value.sperm === 'X' ? 118 : 214))
const movingSpermX = computed(() => lerp(spermStartX.value, 334, clamp01(trialFrac.value * 1.3)))
const movingSpermY = computed(() => lerp(188, 208, clamp01(trialFrac.value * 1.3)))
const barW = computed(() => 172 * clamp01(progress.value / 0.6))
const bullets = computed(() => [
  '体细胞：22 对常染色体 + 1 对性染色体',
  '女性 XX，男性 XY',
  '卵细胞只含 X；精子含 X 或 Y（1 : 1）'
])
const callout = computed(() =>
  view.value === 'combo'
    ? '含 X 的精子与卵细胞结合发育成女孩（XX），含 Y 的精子与卵细胞结合发育成男孩（XY）。'
    : '两种精子数量相等、与卵细胞结合机会均等，所以生男生女机会各占 1/2，且每次受精相互独立。'
)
const bulletLines = computed(() => bullets.value.map((b) => wrap(b, 15)))
const calloutLines = computed(() => wrap(callout.value, 14))

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function jump(i: number) {
  progress.value = i / 4 + 0.03
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'combo'
  filter.value = 'all'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">人的性别决定：X 与 Y 染色体</span>
      <span class="sub">播放随机受精过程，查看性染色体组合与生男生女概率</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
      <button v-for="f in filters" :key="f.key" type="button" :class="{ on: filter === f.key }" @click="filter = f.key">
        {{ f.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="人体性染色体 XX 与 XY、含 X 或 Y 精子与卵细胞随机结合概率交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-sd-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">性染色体在亲子代间的传递</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">
        {{ view === 'combo' ? `第 ${trialIdx + 1} 次受精` : '机会均等 1 : 1' }}
      </text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 亲代体细胞 -->
      <rect x="44" y="58" width="148" height="56" rx="9" class="cell-box" />
      <text x="56" y="76" class="txt" font-size="9">父方体细胞（22 对 + XY）</text>
      <rect x="78" y="84" width="11" height="24" rx="4" class="x-chrom" />
      <text x="83.5" y="100" text-anchor="middle" class="ink-txt" font-size="8.5">X</text>
      <rect x="112" y="84" width="11" height="15" rx="4" class="y-chrom" />
      <text x="117.5" y="96" text-anchor="middle" class="ink-txt" font-size="8.5">Y</text>
      <text x="138" y="100" class="muted" font-size="9">男性</text>

      <rect x="266" y="58" width="160" height="56" rx="9" class="cell-box" />
      <text x="278" y="76" class="txt" font-size="9">母方体细胞（22 对 + XX）</text>
      <rect x="298" y="84" width="11" height="24" rx="4" class="x-chrom" />
      <text x="303.5" y="100" text-anchor="middle" class="ink-txt" font-size="8.5">X</text>
      <rect x="332" y="84" width="11" height="24" rx="4" class="x-chrom" />
      <text x="337.5" y="100" text-anchor="middle" class="ink-txt" font-size="8.5">X</text>
      <text x="360" y="100" class="muted" font-size="9">女性</text>

      <!-- 生殖细胞 -->
      <rect x="44" y="146" width="82" height="62" rx="9" :class="current.sperm === 'X' ? 'gamete-on' : 'gamete'" />
      <text x="85" y="164" text-anchor="middle" class="muted" font-size="9">精子（50%）</text>
      <rect x="79" y="172" width="11" height="24" rx="4" class="x-chrom" />
      <text x="84.5" y="188" text-anchor="middle" class="ink-txt" font-size="8.5">X</text>

      <rect x="140" y="146" width="82" height="62" rx="9" :class="current.sperm === 'Y' ? 'gamete-on' : 'gamete'" />
      <text x="181" y="164" text-anchor="middle" class="muted" font-size="9">精子（50%）</text>
      <rect x="175" y="172" width="11" height="15" rx="4" class="y-chrom" />
      <text x="180.5" y="184" text-anchor="middle" class="ink-txt" font-size="8.5">Y</text>

      <rect x="308" y="146" width="118" height="62" rx="9" class="gamete" />
      <text x="367" y="164" text-anchor="middle" class="muted" font-size="9">卵细胞（只含 X）</text>
      <rect x="361" y="172" width="11" height="24" rx="4" class="x-chrom" />
      <text x="366.5" y="188" text-anchor="middle" class="ink-txt" font-size="8.5">X</text>

      <!-- 动态受精的精子 -->
      <g v-if="view === 'combo'">
        <circle :cx="movingSpermX" :cy="movingSpermY" r="12" class="moving-sperm" />
        <text :x="movingSpermX" :y="movingSpermY + 4" text-anchor="middle" class="ink-txt" font-size="10">
          {{ current.sperm }}
        </text>
        <path :d="`M248 ${movingSpermY} L302 208`" class="flow-arrow" marker-end="url(#jb4-sd-arrow)" />
        <text x="276" y="230" text-anchor="middle" class="amber-txt" font-size="9">随机受精</text>
      </g>

      <!-- 组合视图：四次独立受精结果 -->
      <g v-if="view === 'combo'">
        <text x="28" y="238" class="accent" font-size="10">四次独立受精示例（机会各 1/4）</text>
        <g v-for="(t, i) in trials" :key="i" @click="jump(i)" class="clickable">
          <rect
            :x="28 + i * 102"
            y="248"
            width="94"
            height="52"
            rx="9"
            class="result-card"
            :class="{
              on: trialIdx === i && (filter === 'all' || (filter === 'girl') === t.girl),
              dim: filter !== 'all' && (filter === 'girl') !== t.girl
            }"
          />
          <text :x="75 + i * 102" y="268" text-anchor="middle" class="txt" font-size="9.5">
            {{ t.sperm }} 精子 + X 卵
          </text>
          <text
            :x="75 + i * 102"
            y="289"
            text-anchor="middle"
            :class="t.girl ? 'rose-txt' : 'blue-txt'"
            font-size="11"
            font-weight="700"
          >
            {{ t.result }}
          </text>
        </g>
      </g>

      <!-- 概率视图 -->
      <g v-else>
        <text x="28" y="240" class="accent" font-size="10">大量统计：女孩与男孩比例接近 1 : 1</text>
        <text x="28" y="270" class="rose-txt" font-size="10">XX 女孩</text>
        <rect x="98" y="256" width="188" height="18" rx="6" class="bar-bg" />
        <rect x="98" y="256" :width="barW" height="18" rx="6" class="bar-girl" />
        <text x="294" y="270" :class="filter === 'boy' ? 'muted' : 'rose-txt'" font-size="10">50%</text>
        <text x="28" y="298" class="blue-txt" font-size="10">XY 男孩</text>
        <rect x="98" y="284" width="188" height="18" rx="6" class="bar-bg" />
        <rect x="98" y="284" :width="barW" height="18" rx="6" class="bar-boy" />
        <text x="294" y="298" :class="filter === 'girl' ? 'muted' : 'blue-txt'" font-size="10">50%</text>
      </g>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">要点与判读</text>
      <g v-for="(lines, i) in bulletLines" :key="i">
        <text v-for="(line, j) in lines" :key="j" x="470" :y="58 + i * 38 + j * 15" class="txt" font-size="9.5">
          {{ j === 0 ? '· ' : '' }}{{ line }}
        </text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ current.result }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">受精事件（点击定位）</text>
      <g v-for="(t, i) in trials" :key="i" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: trialIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="trialIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ t.sperm }} 精子 + X 卵 → {{ t.girl ? '女' : '男' }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-sd-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        第 {{ trialIdx + 1 }} 次：{{ current.sperm }} 精子 + X 卵 → {{ current.result }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ callout }}</span>
    </div>
    <div class="note">
      孩子的性别取决于与卵细胞结合的精子携带 X 还是 Y 染色体；两种精子各占一半，生男生女机会均等，与母亲无关。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.rose-txt { fill: var(--jb4-rose); }
.blue-txt { fill: var(--jb4-blue); }
.amber-txt { fill: var(--jb4-amber); }
.ink-txt { fill: var(--jb4-ink); }
.cell-box { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.gamete { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.gamete-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.x-chrom { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1; }
.y-chrom { fill: var(--jb4-blue); stroke: var(--jb4-accent-strong); stroke-width: 1; }
.moving-sperm { fill: var(--jb4-accent); fill-opacity: 0.85; stroke: var(--jb4-white); stroke-width: 1.2; }
.flow-arrow { stroke: var(--jb4-accent); stroke-width: 1.8; stroke-dasharray: 4 3; }
.result-card { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.result-card.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 2; }
.result-card.dim { opacity: 0.3; }
.bar-bg { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.bar-girl { fill: var(--jb4-rose); }
.bar-boy { fill: var(--jb4-blue); }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
