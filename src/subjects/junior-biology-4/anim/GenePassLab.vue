<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'chrom' | 'gene'

const views: { key: View; label: string }[] = [
  { key: 'chrom', label: '染色体数目变化' },
  { key: 'gene', label: '基因随染色体传递' }
]
const stages = ['亲代体细胞 23 对', '生殖细胞减半', '精子与卵细胞结合', '受精卵恢复 23 对']

const view = ref<View>('chrom')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 7000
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

const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const t1 = computed(() => clamp01((progress.value - 0.18) / 0.3))
const t2 = computed(() => clamp01((progress.value - 0.5) / 0.3))
const lens = [28, 22, 17]
const fatherX = 110
const motherX = 110
const spermX = 256
const eggX = 256
const zygoteX = 392
const fatherY = 112
const motherY = 224
const zygoteY = 168

type Rod = { x: number; y: number; len: number; gene?: string }
/** 亲代留在体细胞中的一条同源染色体（逐渐淡出） */
const parentKeep = computed(() =>
  [0, 1, 2].map((k) => ({
    x: fatherX - 22 + k * 22 - 6,
    y: fatherY - lens[k] / 2,
    len: lens[k],
    gene: view.value === 'gene' && k === 0 ? 'D' : undefined
  }))
)
const motherKeep = computed(() =>
  [0, 1, 2].map((k) => ({
    x: motherX - 22 + k * 22 - 6,
    y: motherY - lens[k] / 2,
    len: lens[k],
    gene: view.value === 'gene' && k === 0 ? 'D' : undefined
  }))
)
/** 从亲代体细胞移向生殖细胞的染色体 */
const toGamete = computed(() =>
  [0, 1, 2].map((k) => ({
    f: {
      x: lerp(fatherX - 22 + k * 22 + 5, spermX - 20 + k * 20, t1.value),
      y: fatherY - lens[k] / 2,
      len: lens[k],
      gene: view.value === 'gene' && k === 0 ? 'd' : undefined
    },
    m: {
      x: lerp(motherX - 22 + k * 22 + 5, eggX - 20 + k * 20, t1.value),
      y: motherY - lens[k] / 2,
      len: lens[k],
      gene: view.value === 'gene' && k === 0 ? 'd' : undefined
    }
  }))
)
/** 从精子、卵细胞移向受精卵的染色体 */
const toZygote = computed(() =>
  [0, 1, 2].map((k) => ({
    f: {
      x: lerp(spermX - 20 + k * 20, zygoteX - 22 + k * 22 - 6, t2.value),
      y: lerp(fatherY, zygoteY - lens[k] / 2, t2.value),
      len: lens[k],
      gene: view.value === 'gene' && k === 0 ? 'd' : undefined
    },
    m: {
      x: lerp(eggX - 20 + k * 20, zygoteX - 22 + k * 22 + 5, t2.value),
      y: lerp(motherY, zygoteY - lens[k] / 2, t2.value),
      len: lens[k],
      gene: view.value === 'gene' && k === 0 ? 'd' : undefined
    }
  }))
)
const bullets = computed(() =>
  view.value === 'chrom'
    ? ['人的体细胞：23 对（46 条）', '生殖细胞：23 条，数目减半', '受精后恢复 23 对（46 条）']
    : ['基因位于染色体上', '每对染色体各有一条进入配子', '基因随染色体在亲子代间传递']
)
const callout = computed(() =>
  view.value === 'chrom'
    ? '形成精子或卵细胞时，每对染色体中各有一条进入生殖细胞，染色体数目减半；精卵结合后恢复体细胞数目。'
    : '亲代的基因随染色体经生殖细胞传给子代；图中精子携带 d、卵细胞携带 d，受精卵该对基因为 dd。'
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
function setView(v: View) {
  view.value = v
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'chrom'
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
      <span class="title">基因在亲子代间的传递：染色体与生殖细胞</span>
      <span class="sub">播放观察染色体减半与受精后恢复，可切换显示基因标记</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="setView(v.key)">
        {{ v.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="亲代体细胞形成生殖细胞染色体减半与受精卵恢复数目交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-gp-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">染色体在亲子代间的传递（示意画出 3 对）</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">{{ stages[stageIdx] }}</text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 细胞轮廓 -->
      <circle cx="110" cy="112" r="42" :class="t1 < 0.9 ? 'cell-father' : 'cell-fade'" />
      <circle cx="110" cy="224" r="42" :class="t1 < 0.9 ? 'cell-mother' : 'cell-fade'" />
      <circle cx="256" cy="112" r="26" :opacity="t1 * (1 - t2 * 0.85)" class="cell-sperm" />
      <circle cx="256" cy="224" r="26" :opacity="t1 * (1 - t2 * 0.85)" class="cell-egg" />
      <circle cx="392" cy="168" r="44" :opacity="t2" class="cell-zygote" />

      <!-- 细胞名称 -->
      <text x="110" y="62" text-anchor="middle" class="txt" font-size="9.5">父方体细胞 23 对</text>
      <text x="110" y="280" text-anchor="middle" class="txt" font-size="9.5">母方体细胞 23 对</text>
      <text x="256" y="62" text-anchor="middle" :class="t1 > 0.5 ? 'accent' : 'muted'" font-size="9.5">精子 23 条</text>
      <text x="256" y="280" text-anchor="middle" :class="t1 > 0.5 ? 'accent' : 'muted'" font-size="9.5">卵细胞 23 条</text>
      <text x="392" y="232" text-anchor="middle" :class="t2 > 0.5 ? 'green-txt' : 'muted'" font-size="9.5">
        受精卵 23 对（恢复）
      </text>
      <text x="392" y="248" text-anchor="middle" class="muted" font-size="9">→ 子代体细胞</text>

      <!-- 传递箭头 -->
      <path d="M156 112 L224 112" class="flow-arrow" :opacity="0.4 + 0.6 * t1" marker-end="url(#jb4-gp-arrow)" />
      <path d="M156 224 L224 224" class="flow-arrow" :opacity="0.4 + 0.6 * t1" marker-end="url(#jb4-gp-arrow)" />
      <path d="M284 126 L348 154" class="flow-arrow" :opacity="0.3 + 0.7 * t2" marker-end="url(#jb4-gp-arrow)" />
      <path d="M284 210 L348 182" class="flow-arrow" :opacity="0.3 + 0.7 * t2" marker-end="url(#jb4-gp-arrow)" />
      <text x="190" y="102" text-anchor="middle" class="amber-txt" font-size="9">减半</text>
      <text x="190" y="214" text-anchor="middle" class="amber-txt" font-size="9">减半</text>
      <text x="326" y="146" text-anchor="middle" class="green-txt" font-size="9">受精</text>

      <!-- 亲代保留的同源染色体（淡出） -->
      <g :opacity="1 - t1">
        <g v-for="(r, k) in parentKeep" :key="'fk' + k">
          <rect :x="r.x" :y="r.y" width="5" :height="r.len" rx="2.5" class="rod-father" />
          <circle v-if="view === 'gene' && r.gene" :cx="r.x + 2.5" :cy="r.y + r.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.gene" :x="r.x + 2.5" :y="r.y + r.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.gene }}
          </text>
        </g>
        <g v-for="(r, k) in motherKeep" :key="'mk' + k">
          <rect :x="r.x" :y="r.y" width="5" :height="r.len" rx="2.5" class="rod-mother" />
          <circle v-if="view === 'gene' && r.gene" :cx="r.x + 2.5" :cy="r.y + r.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.gene" :x="r.x + 2.5" :y="r.y + r.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.gene }}
          </text>
        </g>
      </g>

      <!-- 阶段一：亲代 → 生殖细胞 -->
      <g v-if="t1 < 1 && t2 <= 0">
        <g v-for="(r, k) in toGamete" :key="'tf' + k">
          <rect :x="r.f.x" :y="r.f.y" width="5" :height="r.f.len" rx="2.5" class="rod-father" />
          <circle v-if="view === 'gene' && r.f.gene" :cx="r.f.x + 2.5" :cy="r.f.y + r.f.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.f.gene" :x="r.f.x + 2.5" :y="r.f.y + r.f.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.f.gene }}
          </text>
        </g>
        <g v-for="(r, k) in toGamete" :key="'tm' + k">
          <rect :x="r.m.x" :y="r.m.y" width="5" :height="r.m.len" rx="2.5" class="rod-mother" />
          <circle v-if="view === 'gene' && r.m.gene" :cx="r.m.x + 2.5" :cy="r.m.y + r.m.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.m.gene" :x="r.m.x + 2.5" :y="r.m.y + r.m.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.m.gene }}
          </text>
        </g>
      </g>

      <!-- 阶段二：生殖细胞 → 受精卵 -->
      <g v-if="t2 > 0">
        <g v-for="(r, k) in toZygote" :key="'zf' + k">
          <rect :x="r.f.x" :y="r.f.y" width="5" :height="r.f.len" rx="2.5" class="rod-father" />
          <circle v-if="view === 'gene' && r.f.gene" :cx="r.f.x + 2.5" :cy="r.f.y + r.f.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.f.gene" :x="r.f.x + 2.5" :y="r.f.y + r.f.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.f.gene }}
          </text>
        </g>
        <g v-for="(r, k) in toZygote" :key="'zm' + k">
          <rect :x="r.m.x" :y="r.m.y" width="5" :height="r.m.len" rx="2.5" class="rod-mother" />
          <circle v-if="view === 'gene' && r.m.gene" :cx="r.m.x + 2.5" :cy="r.m.y + r.m.len * 0.62" r="6" class="gene-dot" />
          <text v-if="view === 'gene' && r.m.gene" :x="r.m.x + 2.5" :y="r.m.y + r.m.len * 0.62 + 3" text-anchor="middle" class="ink-txt" font-size="7.5">
            {{ r.m.gene }}
          </text>
        </g>
      </g>

      <!-- 数目变化条 -->
      <rect x="28" y="288" width="402" height="20" rx="6" class="count-bar" />
      <text x="36" y="302" class="txt" font-size="9">数目变化：46 条（体细胞）→ 23 条（生殖细胞）→ 46 条（受精卵）</text>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">数目与传递</text>
      <g v-for="(lines, i) in bulletLines" :key="i">
        <text v-for="(line, j) in lines" :key="j" x="470" :y="58 + i * 38 + j * 15" class="txt" font-size="9.5">
          {{ j === 0 ? '· ' : '' }}{{ line }}
        </text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ stages[stageIdx] }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段导航 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">传递阶段（点击定位）</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="9.5">
          {{ i + 1 }}. {{ s }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-gp-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ views.find((v) => v.key === view)!.label }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ callout }}</span>
    </div>
    <div class="note">
      图中每对只示意画出两条（共 3 对），人体体细胞实际为 23 对 46 条；精子或卵细胞各含 23 条，受精卵恢复为 23 对。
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
.amber-txt { fill: var(--jb4-amber); }
.ink-txt { fill: var(--jb4-ink); }
.cell-father { fill: var(--jb4-blue); fill-opacity: 0.12; stroke: var(--jb4-blue); stroke-width: 2; }
.cell-mother { fill: var(--jb4-rose); fill-opacity: 0.12; stroke: var(--jb4-rose); stroke-width: 2; }
.cell-fade { fill: var(--jb4-panel); fill-opacity: 0.2; stroke: var(--jb4-border); stroke-width: 1.2; }
.cell-sperm { fill: var(--jb4-blue); fill-opacity: 0.16; stroke: var(--jb4-blue); stroke-width: 1.8; }
.cell-egg { fill: var(--jb4-rose); fill-opacity: 0.16; stroke: var(--jb4-rose); stroke-width: 1.8; }
.cell-zygote { fill: var(--jb4-green); fill-opacity: 0.14; stroke: var(--jb4-green); stroke-width: 2.2; }
.rod-father { fill: var(--jb4-blue); stroke: var(--jb4-accent); stroke-width: 0.8; }
.rod-mother { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 0.8; }
.gene-dot { fill: var(--jb4-amber); stroke: var(--jb4-soil); stroke-width: 0.8; }
.flow-arrow { stroke: var(--jb4-accent); stroke-width: 1.8; stroke-dasharray: 5 3; }
.count-bar { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
