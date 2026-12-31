<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CaseKey = 'ice' | 'paper' | 'rust' | 'limestone'
const cases: { key: CaseKey; label: string; kind: '物理变化' | '化学变化'; formula: string; explain: string }[] = [
  { key: 'ice', label: '冰融化', kind: '物理变化', formula: 'H₂O(s) → H₂O(l)', explain: '只是状态由固态变为液态，水分子本身没有改变，无新物质生成。' },
  { key: 'paper', label: '纸张燃烧', kind: '化学变化', formula: '纸 + O₂ --点燃--> CO₂ + H₂O', explain: '生成二氧化碳和水等新物质，同时发光、放热。' },
  { key: 'rust', label: '铁生锈', kind: '化学变化', formula: '4Fe + 3O₂ + xH₂O → 2Fe₂O₃·xH₂O', explain: '铁与氧气、水缓慢反应生成铁锈（主要成分氧化铁），有新物质生成。' },
  { key: 'limestone', label: '石灰石与盐酸', kind: '化学变化', formula: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', explain: '固体溶解并产生大量气泡，生成氯化钙、水和二氧化碳。' }
]

const active = ref<CaseKey>('ice')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const info = computed(() => cases.find((c) => c.key === active.value)!)
const isChemical = computed(() => info.value.kind === '化学变化')
const iceSize = computed(() => 44 - 30 * p.value)
const waterHeight = computed(() => 26 + 34 * p.value)
const flameHeight = computed(() => 8 + 30 * p.value)
const rustOpacity = computed(() => p.value)
const bubbleY = computed(() => 232 - 78 * p.value)
const bubbleOpacity = computed(() => 0.25 + 0.75 * Math.min(1, p.value * 2))

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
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
function setCase(k: CaseKey) {
  active.value = k
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  active.value = 'ice'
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
      <span class="title">物理变化与化学变化：本质区别与性质判断</span>
      <span class="sub">切换四种变化并播放，用滑块控制反应进程，判断是否生成新物质</span>
    </div>

    <div class="picks">
      <button v-for="c in cases" :key="c.key" type="button" :class="{ on: active === c.key }" @click="setCase(c.key)">
        {{ c.label }}
      </button>
    </div>

    <div class="sliders">
      <label>
        <span>反应进程</span>
        <input v-model.number="progress" type="range" min="0" max="100" step="1" />
        <span class="val">{{ Math.round(progress) }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 380" role="img" aria-label="冰融化、纸张燃烧、铁生锈与石灰石和盐酸反应进程交互动画">
      <rect x="0" y="0" width="660" height="380" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }} · {{ info.kind }}</text>
      <text x="630" y="42" text-anchor="end" :class="isChemical ? 'jc-bad' : 'jc-good'" font-size="11.5">
        {{ isChemical ? '有新物质生成 ✓' : '无新物质生成 ✓' }}
      </text>

      <rect x="14" y="70" width="418" height="236" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">现象演示（进程 {{ Math.round(progress) }}%）</text>

      <g v-if="active === 'ice'">
        <path d="M150 122 L150 278 Q150 294 168 294 L282 294 Q300 294 300 278 L300 122" class="jc-glass" />
        <line x1="138" y1="122" x2="312" y2="122" class="jc-line-accent" />
        <rect x="176" :y="292 - iceSize" :width="iceSize" :height="iceSize" rx="6" class="jc-fill-accent" :opacity="1 - 0.55 * p" />
        <rect x="152" :y="292 - waterHeight" width="146" :height="waterHeight" rx="2" class="jc-water" />
        <text x="225" y="316" text-anchor="middle" class="jc-muted" font-size="10">冰 → 水（同种分子 H₂O）</text>
      </g>

      <g v-else-if="active === 'paper'">
        <rect x="154" y="262" width="142" height="14" rx="3" class="jc-fill-warn" :opacity="1 - 0.7 * p" />
        <path
          :d="`M200 ${260 - flameHeight} Q220 ${238 - flameHeight * 1.4} 226 260 Q244 ${242 - flameHeight} 252 ${260 - flameHeight * 0.8} Q262 260 250 262 L200 262 Z`"
          class="jc-fire"
          :opacity="clamp01(p * 2)"
        />
        <circle v-for="i in 5" :key="i" :cx="180 + i * 22" :cy="234 - 18 * ((p * 3 + i * 0.2) % 1)" r="3" class="jc-dot-warn" :opacity="p" />
        <text x="225" y="316" text-anchor="middle" class="jc-muted" font-size="10">发光放热，生成 CO₂ 与 H₂O</text>
      </g>

      <g v-else-if="active === 'rust'">
        <rect x="146" y="206" width="160" height="76" rx="8" class="jc-water" />
        <rect x="164" y="222" width="124" height="10" rx="4" class="jc-line-muted" />
        <rect x="164" y="222" width="124" height="10" rx="4" class="jc-fill-bad" :opacity="rustOpacity" />
        <path d="M170 216 L154 208 M284 216 L300 208" class="jc-line-muted" />
        <circle v-for="i in 7" :key="i" :cx="176 + i * 16" :cy="227" :r="2 + 2 * p" class="jc-dot-bad" :opacity="rustOpacity" />
        <text x="225" y="316" text-anchor="middle" class="jc-muted" font-size="10">铁 + 氧气 + 水 → 铁锈</text>
      </g>

      <g v-else>
        <path d="M164 136 L164 278 Q164 294 182 294 L268 294 Q286 294 286 278 L286 136" class="jc-glass" />
        <line x1="152" y1="136" x2="298" y2="136" class="jc-line-accent" />
        <rect x="168" :y="286 - waterHeight" width="114" :height="waterHeight" rx="2" class="jc-water" />
        <rect x="184" :y="280 - 24 * (1 - p)" width="26" height="24" rx="4" class="jc-fill-warn" :opacity="1 - 0.8 * p" />
        <circle v-for="i in 6" :key="i" :cx="194 + i * 15" :cy="bubbleY - (i % 3) * 16" :r="3 + (i % 2)" class="jc-fill-accent" :opacity="bubbleOpacity" />
        <text x="225" y="316" text-anchor="middle" class="jc-muted" font-size="10">石灰石 + 稀盐酸 → CO₂↑</text>
      </g>

      <rect x="446" y="70" width="200" height="236" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">本质判读</text>
      <rect x="458" y="108" width="176" height="42" rx="9" :class="isChemical ? 'jc-fill-bad' : 'jc-fill-good'" />
      <text x="546" y="135" text-anchor="middle" :class="isChemical ? 'jc-bad' : 'jc-good'" font-size="14" font-weight="700">
        {{ info.kind }}
      </text>
      <text x="460" y="176" class="jc-title" font-size="10.5">变化表达式 / 方程式</text>
      <text x="460" y="196" class="jc-txt" font-size="10.5">{{ info.formula }}</text>
      <text x="460" y="226" class="jc-title" font-size="10.5">是否有新物质</text>
      <text x="460" y="246" :class="isChemical ? 'jc-bad' : 'jc-good'" font-size="11">
        {{ isChemical ? '是：生成了新的物质' : '否：仅状态或形状改变' }}
      </text>
      <text x="460" y="276" class="jc-muted" font-size="10">判断化学变化唯一依据：</text>
      <text x="460" y="292" class="jc-muted" font-size="10">是否有新物质生成</text>

      <rect x="14" y="318" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="340" class="jc-accent" font-size="10.5">现象与性质</text>
      <text x="28" y="358" class="jc-txt" font-size="11">{{ info.explain }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ info.kind }} · 进程 {{ Math.round(progress) }}% · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="isChemical ? 'bad' : 'ok'"><b>结论：</b><span>{{ info.explain }}</span></div>
    <div class="note">发光、放热、变色、产生气体或沉淀只是辅助现象，不能单独作为判断化学变化的依据；本质是有无新物质生成。物质的颜色、状态、气味、熔点、可燃性等属于性质，性质决定变化。</div>
  </div>
</template>
