<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'physical' | 'chemical'
const temp = ref(20)
const mode = ref<Mode>('physical')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const spacing = computed(() => 28 + temp.value * 0.42)
const speedFactor = computed(() => 0.4 + (temp.value / 100) * 2.2)
const molecules = computed(() =>
  Array.from({ length: 6 }, (_, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const drift = p.value * 360
    const x = 92 + col * (74 + temp.value * 0.35) + Math.sin(drift * speedFactor.value / 90 + i * 1.7) * (6 + temp.value * 0.08)
    const y = 146 + row * (58 + temp.value * 0.25) + Math.cos(drift * speedFactor.value / 120 + i * 1.1) * (5 + temp.value * 0.05)
    return { x, y, id: i }
  })
)
const atoms = computed(() => {
  const spread = 30 + p.value * 70
  return Array.from({ length: 6 }, (_, i) => ({
    x: 180 + (i - 2.5) * spread,
    y: 190 + (i % 2 === 0 ? -18 : 18) * p.value,
    isO: i % 3 === 0,
    id: i
  }))
})
const products = computed(() => [
  { x: 140 + 18 * p.value, y: 180, isO: false },
  { x: 158 + 18 * p.value, y: 180, isO: false },
  { x: 250 - 18 * p.value, y: 180, isO: false },
  { x: 268 - 18 * p.value, y: 180, isO: false },
  { x: 330 - 12 * p.value, y: 190, isO: true },
  { x: 330 + 12 * p.value, y: 190, isO: true }
])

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
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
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
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'physical'
  temp.value = 20
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">分子与原子：运动、间隔与化学变化本质</span>
      <span class="sub">切换物理变化与化学变化，调节温度观察分子间隔与拆分重组</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: mode === 'physical' }" @click="setMode('physical')">物理变化（受热间隔变大）</button>
      <button type="button" :class="{ on: mode === 'chemical' }" @click="setMode('chemical')">化学变化（电解水）</button>
    </div>
    <div class="sliders">
      <label>
        <span>温度 / ℃</span>
        <input v-model.number="temp" type="range" min="0" max="100" step="1" />
        <span class="val">{{ temp }} ℃</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 380" role="img" aria-label="水分子受热间隔变大与电解水分子拆分成原子的粒子动画">
      <rect x="0" y="0" width="660" height="380" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">
        {{ mode === 'physical' ? '水分子运动与间隔（物理变化）' : '水分子分解为氢、氧原子再重新组合（化学变化）' }}
      </text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">
        {{ mode === 'physical' ? `温度 ${temp} ℃ · 间隔约 ${spacing.toFixed(0)} 单位` : '2H₂O --通电--> 2H₂ + O₂' }}
      </text>

      <rect x="14" y="70" width="418" height="236" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">
        {{ mode === 'physical' ? '● 氧原子   ○ 氢原子（每个水分子由 2 个氢原子和 1 个氧原子构成）' : '化学变化中分子可分，原子不可再分，只是重新组合' }}
      </text>

      <g v-if="mode === 'physical'">
        <circle v-for="m in molecules" :key="m.id" :cx="m.x" :cy="m.y" r="10" class="jc-oxygen" />
        <circle v-for="m in molecules" :key="'h1' + m.id" :cx="m.x - 9" :cy="m.y - 8" r="5.5" class="jc-fill-accent" />
        <circle v-for="m in molecules" :key="'h2' + m.id" :cx="m.x + 9" :cy="m.y - 8" r="5.5" class="jc-fill-accent" />
        <line x1="28" :y1="286" x2="418" :y2="286" class="jc-line" />
        <text x="30" y="298" class="jc-muted" font-size="9.5">温度升高 → 分子运动加快、分子间间隔变大（热胀冷缩）</text>
      </g>

      <g v-else>
        <template v-if="p < 0.45">
          <circle v-for="m in molecules.slice(0, 2)" :key="'o' + m.id" :cx="140 + m.id * 180" :cy="190" r="11" class="jc-oxygen" />
          <circle v-for="m in molecules.slice(0, 2)" :key="'a' + m.id" :cx="128 + m.id * 180 - 12 * p" :cy="176" r="6" class="jc-fill-accent" />
          <circle v-for="m in molecules.slice(0, 2)" :key="'b' + m.id" :cx="152 + m.id * 180 + 12 * p" :cy="176" r="6" class="jc-fill-accent" />
          <text x="225" y="256" text-anchor="middle" class="jc-warn" font-size="11">通电：水分子拆分成氢原子和氧原子</text>
        </template>
        <template v-else-if="p < 0.72">
          <circle v-for="a in atoms" :key="a.id" :cx="a.x" :cy="a.y" :r="a.isO ? 10 : 6" :class="a.isO ? 'jc-oxygen' : 'jc-fill-accent'" />
          <text x="225" y="256" text-anchor="middle" class="jc-accent" font-size="11">原子重新组合：2 个 H 结合成 H₂，2 个 O 结合成 O₂</text>
        </template>
        <template v-else>
          <circle v-for="(a, i) in products" :key="i" :cx="a.x" :cy="a.y" :r="a.isO ? 10 : 6" :class="a.isO ? 'jc-oxygen' : 'jc-fill-accent'" />
          <text x="149" y="224" text-anchor="middle" class="jc-accent" font-size="10">H₂</text>
          <text x="259" y="224" text-anchor="middle" class="jc-accent" font-size="10">H₂</text>
          <text x="330" y="224" text-anchor="middle" class="jc-oxygen" font-size="10">O₂</text>
          <text x="225" y="256" text-anchor="middle" class="jc-good" font-size="11">生成 2 个氢分子和 1 个氧分子，原子种类与数目不变</text>
        </template>
        <rect x="28" y="274" width="388" height="22" rx="6" class="jc-panel-alt" />
        <text x="222" y="289" text-anchor="middle" class="jc-title" font-size="10">2H₂O --通电--> 2H₂↑ + O₂↑（体积比 H₂ : O₂ = 2 : 1）</text>
      </g>

      <rect x="446" y="70" width="200" height="236" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">微观解释</text>
      <text x="460" y="126" class="jc-title" font-size="10.5">分子的基本性质</text>
      <text x="460" y="146" class="jc-txt" font-size="9.8">质量和体积都很小</text>
      <text x="460" y="164" class="jc-txt" font-size="9.8">不断运动（温度越高越快）</text>
      <text x="460" y="182" class="jc-txt" font-size="9.8">分子之间有间隔</text>
      <text x="460" y="200" class="jc-txt" font-size="9.8">同种分子性质相同</text>
      <text x="460" y="230" class="jc-title" font-size="10.5">物理 vs 化学变化</text>
      <text x="460" y="250" :class="mode === 'physical' ? 'jc-good' : 'jc-muted'" font-size="9.8">物理：分子本身不变</text>
      <text x="460" y="268" :class="mode === 'chemical' ? 'jc-bad' : 'jc-muted'" font-size="9.8">化学：分子分成原子，</text>
      <text x="460" y="284" :class="mode === 'chemical' ? 'jc-bad' : 'jc-muted'" font-size="9.8">原子重新组合成新分子</text>

      <rect x="14" y="318" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="340" class="jc-accent" font-size="10.5">本质区别</text>
      <text x="28" y="358" class="jc-txt" font-size="11">化学变化中分子可分而原子不可再分，原子是化学变化中的最小粒子；物理变化中分子种类不变，仅间隔或排列改变。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ mode === 'physical' ? '物理变化' : '化学变化' }} · {{ temp }} ℃ · 间隔约 {{ spacing.toFixed(0) }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ mode === 'physical' ? '水受热时水分子间隔增大、运动加快，水分子本身没有改变，属于物理变化。' : '通电时水分子分解成氢原子和氧原子，原子重新组合成氢分子和氧分子，有新物质生成，属于化学变化。' }}</span></div>
    <div class="note">分子是保持物质化学性质的最小粒子（由分子构成的物质）；原子是化学变化中的最小粒子。原子在化学变化中不可再分，但可以通过得失电子形成离子。</div>
  </div>
</template>
