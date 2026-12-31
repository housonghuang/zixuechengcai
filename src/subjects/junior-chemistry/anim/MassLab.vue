<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CaseKey = 'whiteP' | 'feCuso4' | 'open' | 'closed'
const cases: {
  key: CaseKey; label: string; equation: string; sealed: boolean; before: number; after: number; atoms: string; explain: string
}[] = [
  { key: 'whiteP', label: '白磷燃烧', equation: '4P + 5O₂ --点燃--> 2P₂O₅', sealed: true, before: 62.0, after: 62.0, atoms: '反应前 P 4、O 10 → 反应后 P 4、O 10', explain: '在密闭锥形瓶中点燃白磷，气球先变大后变瘪，冷却后称量总质量不变。' },
  { key: 'feCuso4', label: '铁钉与硫酸铜', equation: 'Fe + CuSO₄ → FeSO₄ + Cu', sealed: true, before: 100.0, after: 100.0, atoms: '反应前 Fe 1、Cu 1、S 1、O 4 → 反应后数目相同', explain: '铁钉表面覆盖红色固体铜，溶液由蓝色变为浅绿色，总质量不变。' },
  { key: 'open', label: '盐酸与碳酸钠（敞口）', equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', sealed: false, before: 80.0, after: 75.6, atoms: '反应前后 Na 2、C 1、O 3、H 2、Cl 2 均不变', explain: '生成的 CO₂ 气体逸散到空气中，天平指针右偏，称量质量减小，但反应仍遵守质量守恒定律。' },
  { key: 'closed', label: '盐酸与碳酸钠（密闭）', equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', sealed: true, before: 80.0, after: 80.0, atoms: '反应前后 Na 2、C 1、O 3、H 2、Cl 2 均不变', explain: '在密闭容器中反应，CO₂ 未逸出，反应前后总质量相等。' }
]

const active = ref<CaseKey>('whiteP')
const extent = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const p = computed(() => extent.value / 100)
const info = computed(() => cases.find((c) => c.key === active.value)!)
const lost = computed(() => (info.value.sealed ? 0 : (info.value.before - info.value.after) * p.value))
const measured = computed(() => info.value.before - lost.value)
const tilt = computed(() => Math.min(16, lost.value * 4))
const conserved = computed(() => info.value.sealed || p.value === 0)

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
  extent.value = (extent.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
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
  extent.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  active.value = 'whiteP'
  extent.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">质量守恒定律：宏观与微观解释</span>
      <span class="sub">切换实验并对比敞口与密闭称量结果，观察反应前后原子重组</span>
    </div>

    <div class="picks">
      <button v-for="c in cases" :key="c.key" type="button" :class="{ on: active === c.key }" @click="setCase(c.key)">{{ c.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>反应进行程度</span>
        <input v-model.number="extent" type="range" min="0" max="100" step="1" />
        <span class="val">{{ Math.round(extent) }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="白磷燃烧、铁钉与硫酸铜、敞口与密闭碳酸钠盐酸反应的质量守恒天平及原子重组动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }} · {{ info.sealed ? '密闭体系' : '敞口体系' }}</text>
      <text x="630" y="42" text-anchor="end" :class="conserved ? 'jc-good' : 'jc-bad'" font-size="11">
        {{ conserved ? '称量质量相等 ✓' : `质量减少 ${lost.toFixed(1)} g（CO₂ 逸出）` }}
      </text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">托盘天平：反应前总质量 {{ info.before.toFixed(1) }} g → 当前 {{ measured.toFixed(1) }} g</text>

      <g :transform="`rotate(${tilt} 222 152)`">
        <line x1="86" y1="152" x2="358" y2="152" class="jc-line-accent" />
        <circle cx="222" cy="152" r="7" class="jc-fill-warn" />
        <line x1="100" y1="152" x2="100" y2="194" class="jc-line-muted" />
        <line x1="344" y1="152" x2="344" y2="194" class="jc-line-muted" />
        <rect x="62" y="194" width="76" height="10" rx="3" class="jc-chip" />
        <rect x="306" y="194" width="76" height="10" rx="3" class="jc-chip" />
      </g>
      <line x1="222" y1="160" x2="222" y2="290" class="jc-line" />
      <rect x="172" y="290" width="100" height="12" rx="4" class="jc-panel" />

      <rect x="68" y="164" width="64" height="30" rx="5" class="jc-glass" />
      <text x="100" y="183" text-anchor="middle" class="jc-muted" font-size="9">反应前</text>
      <rect x="312" :y="info.sealed ? 164 : 164" width="64" height="30" rx="5" class="jc-glass" />
      <text x="344" y="183" text-anchor="middle" class="jc-accent" font-size="9">反应后</text>

      <g v-if="info.sealed">
        <path d="M340 164 Q344 146 348 164" class="jc-line-accent" />
        <circle cx="344" cy="178" :r="3 + 4 * p" class="jc-fill-accent" :opacity="0.5 + 0.5 * p" />
      </g>
      <g v-else>
        <circle v-for="i in 5" :key="i" :cx="328 + i * 8" :cy="156 - ((p * 4 + i * 0.2) % 1) * 48" r="2.5" class="jc-dot-warn" />
        <text x="344" y="104" text-anchor="middle" class="jc-bad" font-size="9">CO₂ 逸出</text>
      </g>

      <rect x="28" y="234" width="390" height="68" rx="9" class="jc-panel-alt" />
      <text x="40" y="254" class="jc-accent" font-size="10.5">微观本质：原子种类、数目、质量均不改变</text>
      <text x="40" y="274" class="jc-txt" font-size="10">{{ info.atoms }}</text>
      <text x="40" y="292" class="jc-warn" font-size="9.5">{{ info.equation }}</text>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">宏观与微观判读</text>
      <text x="460" y="122" class="jc-title" font-size="10.5">称量前</text>
      <text x="628" y="122" text-anchor="end" class="jc-txt" font-size="12">{{ info.before.toFixed(1) }} g</text>
      <text x="460" y="148" class="jc-title" font-size="10.5">称量后</text>
      <text x="628" y="148" text-anchor="end" :class="conserved ? 'jc-good' : 'jc-bad'" font-size="12" font-weight="700">{{ measured.toFixed(1) }} g</text>
      <text x="460" y="180" class="jc-title" font-size="10.5">天平状态</text>
      <text x="460" y="200" :class="conserved ? 'jc-good' : 'jc-bad'" font-size="10.5">
        {{ conserved ? '平衡：总质量守恒' : '右偏：气体逸出，称量值减小' }}
      </text>
      <rect x="458" y="218" width="176" height="84" rx="8" class="jc-callout" />
      <text x="468" y="238" class="jc-muted" font-size="9.5">参加反应的各物质质量</text>
      <text x="468" y="254" class="jc-muted" font-size="9.5">总和 = 生成的各物质质量</text>
      <text x="468" y="270" class="jc-muted" font-size="9.5">总和（含气体！）</text>
      <text x="468" y="290" class="jc-accent" font-size="9.5">有气体参加或生成须在密闭体系中验证</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">定律内容</text>
      <text x="28" y="368" class="jc-txt" font-size="11">参加化学反应的各物质的质量总和，等于反应后生成的各物质的质量总和；微观原因是化学反应前后原子的种类、数目、质量都不变。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: extent + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ info.before.toFixed(1) }} g → {{ measured.toFixed(1) }} g · 进程 {{ Math.round(extent) }}% · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="conserved ? 'ok' : 'warn'"><b>实验分析：</b><span>{{ info.explain }}</span></div>
    <div class="note">所有化学反应都遵守质量守恒定律；敞口实验中称量结果变化，是因为气体逸出或空气中的气体进入称量体系，并非不守恒。若反应没有明显现象，需借助其他方法（如指示剂、沉淀）判断是否发生。</div>
  </div>
</template>
