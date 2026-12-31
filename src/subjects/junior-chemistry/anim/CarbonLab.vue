<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Form = 'diamond' | 'graphite' | 'c60' | 'charcoal'
const forms: { key: Form; label: string; structure: string; property: string; use: string }[] = [
  { key: 'diamond', label: '金刚石', structure: '碳原子以正四面体向空间延伸形成致密网状结构', property: '硬度最大、熔点高、不导电', use: '切割玻璃、钻探钻头、装饰品' },
  { key: 'graphite', label: '石墨', structure: '碳原子呈层状排列，层内结合牢固、层间作用力弱', property: '质软、有滑腻感、能导电', use: '铅笔芯、电极、润滑剂' },
  { key: 'c60', label: 'C₆₀', structure: '60 个碳原子构成足球状空心笼形分子', property: '分子结构独特，具有特殊光电性质', use: '超导材料、医药与材料研究' },
  { key: 'charcoal', label: '活性炭', structure: '石墨微晶与疏松多孔的孔隙结构', property: '表面积大，吸附性强', use: '净水脱色、防毒面具、除异味' }
]

const form = ref<Form>('diamond')
const layers = ref(3)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6500
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const info = computed(() => forms.find((f) => f.key === form.value)!)
const lattice = computed(() => {
  const pts: { x: number; y: number }[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      pts.push({ x: 92 + c * 58 + (r % 2) * 20, y: 128 + r * 40 })
    }
  }
  return pts
})
const sheetNodes = computed(() =>
  Array.from({ length: 7 }, (_, i) => ({ x: 74 + i * 44, y: 0 }))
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
function setForm(f: Form) {
  form.value = f
}
function reset() {
  playing.value = false
  stopRaf()
  form.value = 'diamond'
  layers.value = 3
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
      <span class="title">碳单质的多样性与性质差异</span>
      <span class="sub">切换金刚石、石墨、C₆₀ 与活性炭模型，观察碳原子排列方式如何决定性质</span>
    </div>

    <div class="picks">
      <button v-for="f in forms" :key="f.key" type="button" :class="{ on: form === f.key }" @click="setForm(f.key)">{{ f.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>{{ form === 'graphite' ? '石墨层数' : form === 'charcoal' ? '孔隙密度 / 层' : '排列层次示意' }}</span>
        <input v-model.number="layers" type="range" min="1" max="5" step="1" />
        <span class="val">{{ layers }} 层</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="金刚石空间网状、石墨层状、C60足球状与活性炭多孔结构交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }} · 碳原子排列方式决定性质</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">排列层次：{{ layers }} · 播放对比 {{ Math.round(progress) }}%</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">{{ info.structure }}</text>

      <g v-if="form === 'diamond'">
        <line v-for="(a, i) in lattice" :key="'h' + i" :x1="a.x" :y1="a.y" :x2="a.x + 58" :y2="a.y" class="jc-line-accent" :opacity="i % 4 === 3 ? 0.2 : 0.8" />
        <line v-for="(a, i) in lattice" :key="'v' + i" :x1="a.x" :y1="a.y" :x2="a.x - 20 + (i % 4 === 0 ? 0 : 20)" :y2="a.y + 40" class="jc-line-accent" :opacity="i >= 12 ? 0.2 : 0.8" />
        <line v-for="(a, i) in lattice" :key="'d' + i" :x1="a.x" :y1="a.y" :x2="a.x + 38" :y2="a.y + 40" class="jc-line" :opacity="0.55" />
        <circle v-for="(a, i) in lattice" :key="'c' + i" :cx="a.x" :cy="a.y" r="6" :class="i % 3 === 0 ? 'jc-dot-accent' : 'jc-dot-good'" />
        <text x="222" y="304" text-anchor="middle" class="jc-title" font-size="10.5">正四面体空间网状 → 硬度最大</text>
      </g>

      <g v-else-if="form === 'graphite'">
        <g v-for="s in layers" :key="s">
          <line v-for="(n, i) in sheetNodes" :key="'l' + s + '-' + i" :x1="n.x" :y1="128 + (s - 1) * 32 + 10 * Math.sin(p * 6 + s)" :x2="n.x + 44" :y2="128 + (s - 1) * 32 + 10 * Math.sin(p * 6 + s)" class="jc-line-accent" />
          <circle v-for="(n, i) in sheetNodes" :key="'n' + s + '-' + i" :cx="n.x" :cy="128 + (s - 1) * 32 + 10 * Math.sin(p * 6 + s)" r="5" class="jc-dot-good" />
          <line v-if="s < layers" x1="60" :y1="144 + (s - 1) * 32" x2="388" :y2="144 + (s - 1) * 32" class="jc-dash" />
        </g>
        <text x="222" y="304" text-anchor="middle" class="jc-title" font-size="10.5">层间作用力弱、可滑动 → 质软滑腻、能导电</text>
      </g>

      <g v-else-if="form === 'c60'">
        <circle cx="222" cy="198" :r="66 + 4 * Math.sin(p * 8)" class="jc-fill-accent" />
        <circle cx="222" cy="198" r="66" class="jc-line-accent" />
        <circle cx="222" cy="198" r="42" class="jc-line" />
        <polygon points="222,156 258,178 258,220 222,242 186,220 186,178" class="jc-line-good" />
        <circle v-for="i in 12" :key="i" :cx="222 + 66 * Math.cos(i * Math.PI / 6 + p * 0.4)" :cy="198 + 66 * Math.sin(i * Math.PI / 6 + p * 0.4)" r="5" class="jc-dot-accent" />
        <circle v-for="i in 6" :key="'i' + i" :cx="222 + 42 * Math.cos(i * Math.PI / 3)" :cy="198 + 42 * Math.sin(i * Math.PI / 3)" r="4" class="jc-dot-warn" />
        <text x="222" y="304" text-anchor="middle" class="jc-title" font-size="10.5">60 个碳原子构成足球状分子 C₆₀</text>
      </g>

      <g v-else>
        <rect x="94" y="120" width="256" height="136" rx="12" class="jc-fill-bad" />
        <circle v-for="i in layers * 4" :key="i" :cx="116 + ((i * 47) % 212)" :cy="140 + ((i * 31) % 96)" :r="4 + (i % 3) * 2.5" :class="'jc-stage'" />
        <text x="222" y="304" text-anchor="middle" class="jc-title" font-size="10.5">疏松多孔、表面积大 → 吸附性强</text>
      </g>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">排列 → 性质 → 用途</text>
      <text x="460" y="126" class="jc-title" font-size="10.5">碳原子排列</text>
      <text x="460" y="146" class="jc-muted" font-size="9.5">{{ info.structure.slice(0, 16) }}</text>
      <text x="460" y="162" class="jc-muted" font-size="9.5">{{ info.structure.slice(16, 32) }}</text>
      <text x="460" y="192" class="jc-title" font-size="10.5">物理性质</text>
      <text x="460" y="212" class="jc-good" font-size="10">{{ info.property }}</text>
      <text x="460" y="242" class="jc-title" font-size="10.5">主要用途</text>
      <text x="460" y="262" class="jc-txt" font-size="10">{{ info.use.slice(0, 16) }}</text>
      <text x="460" y="278" class="jc-txt" font-size="10">{{ info.use.slice(16, 32) }}</text>
      <text x="460" y="302" class="jc-warn" font-size="9.5">同素异形体：同种元素组成的不同单质</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">性质比较</text>
      <text x="28" y="368" class="jc-txt" font-size="11">物理性质差异大的根本原因是碳原子排列方式不同；它们都由碳元素组成，化学性质相似（常温下稳定、可燃性、还原性）。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ layers }} 层 · {{ info.property }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>结构决定性质：</b><span>{{ info.structure }}，因此{{ info.property }}，常用于{{ info.use }}。</span></div>
    <div class="note">金刚石、石墨和 C₆₀ 都是碳元素形成的不同单质，互为同素异形体；石墨在一定条件下可转化为金刚石，属于化学变化。木炭与活性炭都具有吸附性，活性炭吸附能力更强，吸附属于物理变化。</div>
  </div>
</template>
