<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type RxKey = 'p' | 'fe' | 'kclo3'
const reactions: {
  key: RxKey; label: string; steps: string[]; full: string; ratio: string; reactMass: number; prodMass: number; unit: string
}[] = [
  {
    key: 'p', label: 'P + O₂ → P₂O₅',
    steps: ['P + O₂ → P₂O₅', '4P + 5O₂ → 2P₂O₅', '4P + 5O₂ --点燃--> 2P₂O₅', '4P + 5O₂ =点燃= 2P₂O₅'],
    full: '4P + 5O₂ =点燃= 2P₂O₅', ratio: '124 : 160 : 284', reactMass: 124, prodMass: 284, unit: 'P'
  },
  {
    key: 'fe', label: 'Fe + O₂ → Fe₃O₄',
    steps: ['Fe + O₂ → Fe₃O₄', '3Fe + 2O₂ → Fe₃O₄', '3Fe + 2O₂ --点燃--> Fe₃O₄', '3Fe + 2O₂ =点燃= Fe₃O₄'],
    full: '3Fe + 2O₂ =点燃= Fe₃O₄', ratio: '168 : 64 : 232', reactMass: 168, prodMass: 232, unit: 'Fe'
  },
  {
    key: 'kclo3', label: 'KClO₃ → KCl + O₂',
    steps: ['KClO₃ → KCl + O₂', '2KClO₃ → 2KCl + 3O₂', '2KClO₃ --MnO₂,加热--> 2KCl + 3O₂↑', '2KClO₃ =MnO₂,加热= 2KCl + 3O₂↑'],
    full: '2KClO₃ =MnO₂,加热= 2KCl + 3O₂↑', ratio: '245 : 149 : 96', reactMass: 245, prodMass: 96, unit: 'KClO₃'
  }
]
const stepNames = ['写', '配', '注', '等']
const stepDesc = ['写：写出反应物与生成物的化学式', '配：配平化学方程式，使原子种类数目守恒', '注：注明反应条件及 ↑、↓ 符号', '等：把箭头改为等号（或 "=" 上标条件）']

const rx = ref<RxKey>('p')
const mass = ref(124)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const stepIdx = computed(() => Math.min(3, Math.floor(p.value * 4)))
const info = computed(() => reactions.find((r) => r.key === rx.value)!)
const productMass = computed(() => (mass.value * info.value.prodMass) / info.value.reactMass)
const reactBar = computed(() => 40 + Math.min(180, (mass.value / 300) * 180))
const prodBar = computed(() => 40 + Math.min(180, (productMass.value / 300) * 180) * (0.5 + 0.5 * p.value))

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
function setRx(k: RxKey) {
  rx.value = k
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  rx.value = 'p'
  mass.value = 124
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
      <span class="title">化学方程式：配平、书写与利用方程式的计算</span>
      <span class="sub">播放「写配注等」四步配平动画，拖动反应物质量联动生成物质量</span>
    </div>

    <div class="picks">
      <button v-for="r in reactions" :key="r.key" type="button" :class="{ on: rx === r.key }" @click="setRx(r.key)">{{ r.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>反应物 {{ info.unit }} 质量 / g</span>
        <input v-model.number="mass" type="range" min="10" max="300" step="2" />
        <span class="val">{{ mass }} g</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="写配注等四步配平化学方程式及反应物生成物质量比例交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">化学方程式书写四步：写 → 配 → 注 → 等</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">当前步骤：{{ stepNames[stepIdx] }}</text>

      <rect x="14" y="70" width="632" height="114" rx="12" class="jc-stage" />
      <g v-for="(name, i) in stepNames" :key="name">
        <rect :x="28 + i * 154" y="86" width="140" height="36" rx="8" :class="stepIdx === i ? 'jc-chip on' : 'jc-chip'" />
        <text :x="98 + i * 154" y="109" text-anchor="middle" :class="stepIdx === i ? 'jc-accent' : 'jc-txt'" font-size="12" font-weight="700">
          {{ i + 1 }}. {{ name }}
        </text>
        <line v-if="i < 3" :x1="168 + i * 154" y1="104" :x2="178 + i * 154" y2="104" class="jc-line-accent" />
      </g>
      <rect x="28" y="132" width="604" height="38" rx="8" class="jc-panel-alt" />
      <text x="42" y="156" class="jc-title" font-size="12">{{ info.steps[stepIdx] }}</text>

      <rect x="14" y="196" width="418" height="170" rx="12" class="jc-panel" />
      <text x="28" y="220" class="jc-accent" font-size="12">质量比例关系（正比例计算）</text>
      <text x="28" y="248" class="jc-title" font-size="11">{{ info.full }}</text>
      <text x="28" y="272" class="jc-muted" font-size="10.5">质量比 = {{ info.ratio }}（各物质化学计量数 × 相对分子质量）</text>

      <text x="28" y="306" class="jc-txt" font-size="11">反应物 {{ info.unit }}：{{ mass }} g</text>
      <rect x="28" y="314" :width="reactBar" height="14" rx="4" class="jc-fill-warn" />
      <text x="28" y="348" class="jc-txt" font-size="11">生成物质量：{{ productMass.toFixed(1) }} g</text>
      <rect x="28" y="356" :width="prodBar" height="14" rx="4" class="jc-fill-good" />

      <rect x="446" y="196" width="200" height="170" rx="12" class="jc-panel" />
      <text x="460" y="220" class="jc-accent" font-size="12">依据与步骤</text>
      <text x="460" y="246" class="jc-title" font-size="10">① 设未知量</text>
      <text x="460" y="266" class="jc-txt" font-size="10">② 写配平的化学方程式</text>
      <text x="460" y="286" class="jc-txt" font-size="10">③ 标相关物质质量比</text>
      <text x="460" y="306" class="jc-txt" font-size="10">④ 列比例、求解</text>
      <text x="460" y="326" class="jc-txt" font-size="10">⑤ 检验并作答</text>
      <rect x="458" y="338" width="176" height="22" rx="6" class="jc-callout" />
      <text x="546" y="353" text-anchor="middle" class="jc-accent" font-size="9.5">m(生成物) = {{ productMass.toFixed(1) }} g</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ stepNames[stepIdx] }} · {{ info.full }} · {{ mass }} g → {{ productMass.toFixed(1) }} g · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>配平与计算：</b><span>{{ stepDesc[stepIdx] }}。{{ info.full }} 中各物质质量比为 {{ info.ratio }}；{{ mass }} g {{ info.unit }} 完全反应可生成 {{ productMass.toFixed(1) }} g 对应生成物。</span></div>
    <div class="note">配平方法可用最小公倍数法或观察法，只能改变化学式前面的化学计量数，绝不能改动化学式右下角的原子个数。若反应物或生成物为气体且反应体系中无气体参加/生成，需标「↑」；溶液中生成沉淀标「↓」。</div>
  </div>
</template>
