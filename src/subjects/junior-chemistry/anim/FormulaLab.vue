<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'valence' | 'write' | 'mr' | 'ratio' | 'fraction'
const views: { key: View; label: string }[] = [
  { key: 'valence', label: '化合价口诀与离子' },
  { key: 'write', label: '化学式书写_cross价' },
  { key: 'mr', label: '相对分子质量' },
  { key: 'ratio', label: '元素质量比' },
  { key: 'fraction', label: '质量分数' }
]
type Part = { el: string; count: number; ar: number }
const formulas: { key: string; label: string; name: string; parts: Part[] }[] = [
  { key: 'H2O', label: 'H₂O', name: '水', parts: [{ el: 'H', count: 2, ar: 1 }, { el: 'O', count: 1, ar: 16 }] },
  { key: 'CO2', label: 'CO₂', name: '二氧化碳', parts: [{ el: 'C', count: 1, ar: 12 }, { el: 'O', count: 2, ar: 16 }] },
  { key: 'CaCO3', label: 'CaCO₃', name: '碳酸钙', parts: [{ el: 'Ca', count: 1, ar: 40 }, { el: 'C', count: 1, ar: 12 }, { el: 'O', count: 3, ar: 16 }] },
  { key: 'H2SO4', label: 'H₂SO₄', name: '硫酸', parts: [{ el: 'H', count: 2, ar: 1 }, { el: 'S', count: 1, ar: 32 }, { el: 'O', count: 4, ar: 16 }] },
  { key: 'Fe2O3', label: 'Fe₂O₃', name: '氧化铁', parts: [{ el: 'Fe', count: 2, ar: 56 }, { el: 'O', count: 3, ar: 16 }] },
  { key: 'NH4NO3', label: 'NH₄NO₃', name: '硝酸铵', parts: [{ el: 'N', count: 2, ar: 14 }, { el: 'H', count: 4, ar: 1 }, { el: 'O', count: 3, ar: 16 }] }
]

const view = ref<View>('mr')
const formulaKey = ref('H2O')
const sample = ref(100)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const cur = computed(() => formulas.find((f) => f.key === formulaKey.value)!)
const massParts = computed(() => cur.value.parts.map((part) => ({ ...part, mass: part.count * part.ar })))
const mr = computed(() => massParts.value.reduce((sum, part) => sum + part.mass, 0))
const ratioText = computed(() => massParts.value.map((part) => part.mass).join(' : '))
const fractionText = computed(() =>
  massParts.value.map((part) => `${part.el} ${((part.mass / mr.value) * 100).toFixed(1)}%`).join(' · ')
)
const barItems = computed(() =>
  massParts.value.map((part, i) => ({
    ...part,
    pct: (part.mass / mr.value) * 100,
    sampleMass: (part.mass / mr.value) * sample.value,
    x: 456 + i * 62,
    height: (part.mass / mr.value) * 120 * (0.45 + 0.55 * p.value)
  }))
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
function setFormula(k: string) {
  formulaKey.value = k
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'mr'
  formulaKey.value = 'H2O'
  sample.value = 100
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
      <span class="title">化学式与化合价：书写、意义与计算</span>
      <span class="sub">切换化合价、交叉书写与三项计算，滑块调节样品质量联动元素质量柱状图</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">{{ v.label }}</button>
    </div>
    <div class="picks">
      <button v-for="f in formulas" :key="f.key" type="button" :class="{ on: formulaKey === f.key }" @click="setFormula(f.key)">{{ f.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>样品质量 / g（联动元素质量）</span>
        <input v-model.number="sample" type="range" min="10" max="200" step="10" />
        <span class="val">{{ sample }} g</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="化合价口诀、交叉价书写化学式与元素质量贡献柱状图交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">化学式 {{ cur.label }}（{{ cur.name }}）· {{ views.find((v) => v.key === view)!.label }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">Mr = {{ mr }}</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />

      <g v-if="view === 'valence'">
        <text x="28" y="98" class="jc-accent" font-size="12">化合价口诀</text>
        <text x="28" y="122" class="jc-txt" font-size="11">一价氢氯钾钠银，二价氧钙钡镁锌；</text>
        <text x="28" y="144" class="jc-txt" font-size="11">三铝四硅五价磷，二三铁、二四碳；</text>
        <text x="28" y="166" class="jc-txt" font-size="11">二四六硫都齐全，铜汞二价最常见。</text>
        <rect x="28" y="184" width="388" height="42" rx="8" class="jc-callout" />
        <text x="40" y="202" class="jc-warn" font-size="10">规定：单质中元素化合价为 0；化合物中正负化合价代数和为 0</text>
        <text x="40" y="218" class="jc-muted" font-size="9.5">氧通常显 −2 价，氢通常显 +1 价</text>
        <text x="28" y="248" class="jc-accent" font-size="11">常见离子</text>
        <text x="28" y="270" class="jc-txt" font-size="10.5">Na⁺  Mg²⁺  Al³⁺  NH₄⁺  Cl⁻  O²⁻  OH⁻</text>
        <text x="28" y="292" class="jc-txt" font-size="10.5">CO₃²⁻  SO₄²⁻  NO₃⁻  Fe²⁺  Fe³⁺  Cu²⁺</text>
      </g>

      <g v-else-if="view === 'write'">
        <text x="28" y="98" class="jc-accent" font-size="12">交叉价法：正价元素在前、负价在后，约简交叉</text>
        <rect x="28" y="114" width="388" height="60" rx="9" class="jc-panel" />
        <text x="44" y="140" class="jc-warn" font-size="12">Al³⁺   ×   O²⁻   →   Al₂O₃</text>
        <text x="44" y="162" class="jc-muted" font-size="10">3 与 2 交叉作下标：Al₂O₃，化合价代数和 2×(+3) + 3×(−2) = 0</text>
        <rect x="28" y="186" width="388" height="60" rx="9" class="jc-panel-alt" />
        <text x="44" y="212" class="jc-accent" font-size="12">Na⁺   ×   CO₃²⁻   →   Na₂CO₃</text>
        <text x="44" y="234" class="jc-muted" font-size="10">原子团作整体，个数大于 1 时加括号：Ca(OH)₂、Fe₂(SO₄)₃</text>
        <text x="28" y="272" class="jc-title" font-size="11">当前 {{ cur.label }} 中各元素化合价代数和为 0</text>
        <text x="28" y="296" class="jc-muted" font-size="10">{{ cur.name }}：{{ massParts.map((x) => x.el).join('、') }} 元素，原子个数比 {{ massParts.map((x) => x.count).join(' : ') }}</text>
      </g>

      <g v-else>
        <text x="28" y="98" class="jc-accent" font-size="12">
          {{ view === 'mr' ? '相对分子质量 = 各原子的相对原子质量 × 原子个数之和' : view === 'ratio' ? '元素质量比 = 各元素（相对原子质量 × 原子个数）之比' : '某元素质量分数 = 该元素相对原子质量 × 原子个数 ÷ 相对分子质量 × 100%' }}
        </text>
        <text x="28" y="134" class="jc-title" font-size="15">{{ cur.label }}：{{ massParts.map((x) => `${x.ar}×${x.count}`).join(' + ') }} = {{ mr }}</text>
        <rect x="28" y="152" width="388" height="42" rx="8" class="jc-panel" />
        <text x="40" y="178" class="jc-txt" font-size="11">元素质量比：{{ ratioText }}</text>
        <rect x="28" y="204" width="388" height="42" rx="8" class="jc-panel-alt" />
        <text x="40" y="230" class="jc-txt" font-size="10.5">质量分数：{{ fractionText }}</text>
        <text x="28" y="274" class="jc-title" font-size="11">{{ sample }} g {{ cur.name }}中各元素质量</text>
        <text x="28" y="296" class="jc-accent" font-size="10.5">
          {{ barItems.map((b) => `${b.el} ${b.sampleMass.toFixed(1)} g`).join(' · ') }}
        </text>
      </g>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">元素质量贡献柱状图</text>
      <text x="460" y="112" class="jc-muted" font-size="9.5">样品 {{ sample }} g · 播放可动态增长</text>
      <line x1="456" y1="248" x2="636" y2="248" class="jc-line" />
      <g v-for="(b, i) in barItems" :key="b.el + i">
        <rect :x="b.x" :y="248 - b.height" width="40" :height="b.height" rx="4" :class="i % 3 === 0 ? 'jc-fill-accent' : i % 3 === 1 ? 'jc-fill-warn' : 'jc-fill-good'" />
        <text :x="b.x + 20" :y="266" text-anchor="middle" class="jc-title" font-size="10">{{ b.el }}</text>
        <text :x="b.x + 20" :y="282" text-anchor="middle" class="jc-accent" font-size="9.5">{{ b.pct.toFixed(1) }}%</text>
      </g>
      <text x="460" y="304" class="jc-muted" font-size="9.5">纯度 = 纯物质质量 ÷ 混合物质量 × 100%</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">化学式意义</text>
      <text x="28" y="368" class="jc-txt" font-size="11">宏观：表示一种物质及其元素组成；微观：表示一个分子及各原子个数比；相对分子质量与元素质量比、质量分数均以化学式为依据计算。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ cur.label }} · Mr = {{ mr }} · 质量比 {{ ratioText }} · {{ sample }} g · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>计算：</b><span>{{ cur.label }} 的相对分子质量为 {{ mr }}，元素质量比为 {{ ratioText }}，各元素质量分数为 {{ fractionText }}；{{ sample }} g 样品中各元素质量分别为 {{ barItems.map((b) => `${b.el} ${b.sampleMass.toFixed(1)} g`).join('、') }}。</span></div>
    <div class="note">相对原子质量：H-1、C-12、N-14、O-16、S-32、Ca-40、Fe-56。书写含原子团的化学式时，原子团个数大于 1 需加括号，如 Ca(OH)₂、Al₂(SO₄)₃、NH₄NO₃ 中 NH₄⁺ 与 NO₃⁻ 个数均为 1，不需括号。</div>
  </div>
</template>
