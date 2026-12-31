<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CaseKey = 'moth' | 'resistance'
type EnvKey = 'low' | 'high'

const cases: { key: CaseKey; label: string }[] = [
  { key: 'moth', label: '桦尺蛾工业黑化' },
  { key: 'resistance', label: '害虫抗药性' }
]
const steps = ['过度繁殖', '生存斗争', '遗传变异', '适者生存']
const order = [3, 11, 7, 18, 1, 14, 9, 2, 16, 5, 12, 19, 6, 10, 15, 0, 13, 4, 17, 8]
const mothPos = Array.from({ length: 20 }, (_, i) => ({
  x: 145 + (i % 4) * 40,
  y: 78 + Math.floor(i / 4) * 42
}))
const pestPos = Array.from({ length: 20 }, (_, i) => ({
  x: 95 + (i % 5) * 63,
  y: 102 + Math.floor(i / 5) * 44
}))

const activeCase = ref<CaseKey>('moth')
const env = ref<EnvKey>('low')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const envOptions = computed(() =>
  activeCase.value === 'moth'
    ? [{ key: 'low' as EnvKey, label: '洁净树干' }, { key: 'high' as EnvKey, label: '煤烟污染' }]
    : [{ key: 'low' as EnvKey, label: '未施农药' }, { key: 'high' as EnvKey, label: '连续施药' }]
)
const selectedRatio = computed(() =>
  env.value === 'high'
    ? 0.08 + 0.84 * progress.value
    : 0.12 + 0.05 * Math.sin(progress.value * Math.PI * 2)
)
const darkPct = computed(() => Math.round(selectedRatio.value * 100))
const lightPct = computed(() => 100 - darkPct.value)
const stepIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const isSelected = (i: number) => order.indexOf(i) < Math.round(selectedRatio.value * 20)
const explanation = computed(() => {
  if (activeCase.value === 'moth') {
    return env.value === 'high'
      ? '煤烟使树干变黑，深色桦尺蛾不易被鸟类发现，存活并繁殖的机会大，深色型比例逐代升高。'
      : '洁净树干上浅色地衣多，浅色桦尺蛾不易被发现；深色型更易被鸟类捕食，浅色型占多数。'
  }
  return env.value === 'high'
    ? '抗药性来自种群原有的可遗传变异；农药定向保留抗药个体，使其比例逐代升高，并非用药后主动产生。'
    : '未施药时缺少农药的定向选择压力，原来少量存在的抗药变异个体比例基本保持稳定。'
})
const barNames = computed(() =>
  activeCase.value === 'moth' ? ['浅色型', '深色型'] : ['敏感个体', '抗药个体']
)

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
function switchCase(k: CaseKey) {
  activeCase.value = k
  progress.value = 0
}
function jumpStep(i: number) {
  progress.value = (i + 0.02) / 4
}
function reset() {
  playing.value = false
  stopRaf()
  activeCase.value = 'moth'
  env.value = 'low'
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
      <span class="title">生物进化的原因：自然选择学说</span>
      <span class="sub">播放选择过程，比较环境改变前后两种性状比例的变化</span>
    </div>

    <div class="picks">
      <button v-for="c in cases" :key="c.key" type="button" :class="{ on: activeCase === c.key }" @click="switchCase(c.key)">
        {{ c.label }}
      </button>
    </div>
    <div class="picks">
      <button
        v-for="o in envOptions"
        :key="o.key"
        type="button"
        :class="{ on: env === o.key }"
        @click="env = o.key"
      >
        {{ o.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="桦尺蛾工业黑化与害虫抗药性的自然选择交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="ns-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-amber)" />
        </marker>
      </defs>

      <!-- 选择场景 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">
        {{ activeCase === 'moth' ? '树干上的桦尺蛾与鸟类捕食' : '农田害虫与农药的选择作用' }}
      </text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">{{ envOptions.find((o) => o.key === env)!.label }}</text>

      <g v-if="activeCase === 'moth'">
        <rect x="118" y="52" width="176" height="234" rx="20" :class="env === 'high' ? 'trunk-dark' : 'trunk-clean'" />
        <path d="M148 58 L148 280 M204 58 L204 280 M262 58 L262 280" class="bark" />
        <g v-if="env === 'low'" class="lichen">
          <circle cx="132" cy="94" r="6" /><circle cx="278" cy="126" r="7" />
          <circle cx="140" cy="216" r="5" /><circle cx="274" cy="244" r="6" />
        </g>
        <g v-for="(p, i) in mothPos" :key="i" :transform="`translate(${p.x} ${p.y})`">
          <ellipse cx="-5" cy="-2" rx="6" ry="4" transform="rotate(-25 -5 -2)" :class="isSelected(i) ? 'moth-dark' : 'moth-light'" />
          <ellipse cx="5" cy="-2" rx="6" ry="4" transform="rotate(25 5 -2)" :class="isSelected(i) ? 'moth-dark' : 'moth-light'" />
          <line x1="0" y1="-6" x2="0" y2="5" class="moth-body" />
        </g>
        <path d="M338 76 Q352 58 368 72 Q384 56 396 76 Q374 88 352 88 Z" class="bird" />
        <circle cx="388" cy="72" r="2" class="bird-eye" />
        <text x="366" y="106" text-anchor="middle" class="amber" font-size="9.5">鸟类捕食</text>
        <path d="M348 114 Q316 140 290 158" class="pred-arrow" marker-end="url(#ns-arrow)" />
        <text x="366" y="176" text-anchor="middle" class="txt" font-size="9">显眼个体</text>
        <text x="366" y="190" text-anchor="middle" class="txt" font-size="9">易被发现</text>
        <text x="229" y="304" text-anchor="middle" :class="env === 'high' ? 'amber' : 'green'" font-size="9.5">
          {{ env === 'high' ? '煤烟污染：树干变黑' : '环境洁净：树干浅色、地衣多' }}
        </text>
      </g>

      <g v-else>
        <rect x="56" y="66" width="336" height="194" rx="12" class="field" />
        <path d="M56 114 L392 114 M56 162 L392 162 M56 210 L392 210" class="crop" />
        <g v-if="env === 'high'">
          <rect x="340" y="48" width="44" height="14" rx="4" class="sprayer" />
          <circle v-for="k in 5" :key="k" :cx="344 + k * 8" :cy="70 + (k % 2) * 10" r="2.5" class="spray-drop" />
          <text x="362" y="42" text-anchor="middle" class="rose" font-size="9">施用农药</text>
        </g>
        <g v-for="(p, i) in pestPos" :key="i" :transform="`translate(${p.x} ${p.y})`">
          <ellipse cx="0" cy="0" rx="8" ry="5" :class="isSelected(i) ? 'pest-resist' : 'pest-normal'" />
          <circle cx="-7" cy="-3" r="2" :class="isSelected(i) ? 'pest-resist' : 'pest-normal'" />
          <line x1="-5" y1="0" x2="5" y2="0" class="pest-line" />
        </g>
        <text x="224" y="288" text-anchor="middle" class="txt" font-size="9.5">
          种群原有变异：少数个体具有可遗传的抗药性
        </text>
      </g>

      <!-- 比例图与结论 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">性状比例（逐代）</text>
      <text x="470" y="64" class="txt" font-size="9.5">{{ barNames[0] }}</text>
      <text x="632" y="64" text-anchor="end" class="title-txt" font-size="10">{{ lightPct }}%</text>
      <rect x="470" y="72" width="162" height="16" rx="6" class="bar-bg" />
      <rect x="470" y="72" :width="162 * lightPct / 100" height="16" rx="6" class="bar-light" />
      <text x="470" y="116" class="txt" font-size="9.5">{{ barNames[1] }}</text>
      <text x="632" y="116" text-anchor="end" class="title-txt" font-size="10">{{ darkPct }}%</text>
      <rect x="470" y="124" width="162" height="16" rx="6" class="bar-bg" />
      <rect x="470" y="124" :width="162 * darkPct / 100" height="16" rx="6" class="bar-dark" />
      <text x="470" y="162" class="muted" font-size="9.5">选择进程：{{ Math.round(progress * 100) }}%</text>
      <rect x="468" y="178" width="166" height="124" rx="9" class="callout" />
      <text x="478" y="198" class="title-txt" font-size="10">达尔文自然选择学说</text>
      <text x="478" y="218" class="txt" font-size="9">· 变异一般是不定向的</text>
      <text x="478" y="236" class="txt" font-size="9">· 自然选择是定向的</text>
      <text x="478" y="254" class="txt" font-size="9">· 环境保留有利变异</text>
      <text x="478" y="272" class="txt" font-size="9">· 适者生存、不适者淘汰</text>
      <text x="478" y="292" class="muted" font-size="8.5">有利 / 不利取决于具体环境</text>

      <!-- 四步学说 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">自然选择学说四个环节（点击定位）</text>
      <g v-for="(s, i) in steps" :key="s" class="clickable" @click="jumpStep(i)">
        <rect :x="28 + i * 152" y="358" width="138" height="36" rx="8" :class="stepIdx === i ? 'chip-on' : 'chip'" />
        <text :x="97 + i * 152" y="381" text-anchor="middle" :class="stepIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ s }}
        </text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ barNames[1] }} {{ darkPct }}% · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ explanation }}</span></div>
    <div class="note">生物为适应环境不会主动产生有利变异；环境只定向选择种群中原有的可遗传变异，经过逐代积累形成适应。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.amber { fill: var(--jb4-amber); }
.green { fill: var(--jb4-green); }
.rose { fill: var(--jb4-rose); }
.trunk-clean { fill: var(--jb4-soil); stroke: var(--jb4-border); stroke-width: 2; }
.trunk-dark { fill: var(--jb4-ink); stroke: var(--jb4-border); stroke-width: 2; }
.bark { stroke: var(--jb4-border); stroke-width: 1.4; stroke-dasharray: 8 12; }
.lichen { fill: var(--jb4-white); fill-opacity: 0.7; }
.moth-light { fill: var(--jb4-white); stroke: var(--jb4-muted); stroke-width: 1; }
.moth-dark { fill: var(--jb4-ink); stroke: var(--jb4-cyan); stroke-width: 1; }
.moth-body { stroke: var(--jb4-amber); stroke-width: 1.4; }
.bird { fill: var(--jb4-purple); stroke: var(--jb4-border); stroke-width: 1.2; }
.bird-eye { fill: var(--jb4-white); }
.pred-arrow { fill: none; stroke: var(--jb4-amber); stroke-width: 1.8; stroke-dasharray: 4 3; }
.field { fill: var(--jb4-bg); stroke: var(--jb4-green-deep); stroke-width: 1.5; }
.crop { stroke: var(--jb4-green-deep); stroke-width: 1.2; stroke-dasharray: 10 8; }
.sprayer { fill: var(--jb4-purple); }
.spray-drop { fill: var(--jb4-cyan); }
.pest-normal { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1; }
.pest-resist { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1; }
.pest-line { stroke: var(--jb4-bg); stroke-width: 1.2; }
.bar-bg { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.bar-light { fill: var(--jb4-white); stroke: var(--jb4-muted); stroke-width: 1; }
.bar-dark { fill: var(--jb4-ink); stroke: var(--jb4-amber); stroke-width: 1; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.chip { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.2; }
.chip-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
